#!/usr/bin/env node
/* Removal requests under the Takedown Policy (see .github/workflows/removal.yml).
 *
 * What runs by itself, and what the operator decides:
 *   - A removal issue is acknowledged at once, with the day by which the operator aims to answer (7 days).
 *   - Where the issue reports exposure of personal data, the record page (title, authors, abstract, PDF copy) is taken offline at once,
 *     before the decision, as the policy says. The record becomes a notice with the reason "under-review".
 *   - The authors are told in their submission issue, and can respond.
 *   - The decision is the operator's. The operator labels the issue "upheld" or "not-upheld".
 *     Upheld: the record is replaced by a notice that says only that the record with that id was removed.
 *     Every automatic comment about it is deleted, and the issues that name it are emptied and closed; no step locks an issue (2026-11-15).
 *     A removal request and a notice from a rights holder (tools/rights.js, since 2026-11-18) are never emptied or closed.
 *     From 2026-12-01, before an issue is emptied, its lines of consent (who, when, to what) are copied into docs/records-of-provision.md.
 *   - From 2026-12-01, an account whose two earlier requests to take material offline a person found groundless (labelled
 *     not-upheld), and which has been told so, gets no automatic hold: a person reads its request promptly instead. The count is
 *     taken from the public labels each time; no list of accounts is kept (Moderation Policy, "Automatic hiding").
 *     Not upheld: material taken offline while the request was reviewed is put back from the git history.
 *   - A request sent by email is handled the same way, by running the workflow by hand with the id.
 *   - Once a day, open requests that are close to the 7 days and that the operator has not answered get a reminder.
 *   - Once a day, too, every open removal issue that the bot has not acknowledged yet (its run was cancelled, or did not
 *     happen) is taken up as if it had just been opened (the sweep, 2026-11-15).
 *   - From SITE.autoHoldFrom, at most SITE.autoHoldsPerDay records are taken offline automatically on one day (Japan time),
 *     counted over every request from the commits of main. A request beyond that is not held automatically: it gets the label
 *     "needs a person" and a fixed comment, and the operator reads it promptly (2026-11-15).
 *
 * Modes, from the environment (MODE):
 *   intake   (the issue, from GITHUB_EVENT_PATH)                a removal issue was opened or edited
 *   decide   DECISION (and the issue, from GITHUB_EVENT_PATH)   the operator labelled it upheld or not-upheld
 * The issue is read from the event file, never from the environment, as in tools/intake.js.
 *   manual   ID, ACTION (hold | release | remove | remove-pdf)  a request that came by email
 *   remind                                                      the daily sweep and reminder
 *
 * It reads the records in data/papers and the issues of this repository, and nothing else.
 * No personal data is written anywhere: the comments name only the Sophaxis id, the kind of request and dates.
 */
'use strict';
const { request } = require('./ua.js');
const { rightsNotice } = require('./rights.js');

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { validate } = require('../build.js');
const I = require('./intake.js');

const ROOT = path.join(__dirname, '..');
const SITE = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.json'), 'utf8'));
const MARK = '<!-- sophaxis-removal -->';
const REMIND = '<!-- sophaxis-reminder -->';
const NOTICE = '<!-- sophaxis-removal-notice -->';
const ID = /^\d{4}\.\d{4}$/;
const DAYS = 7;
/* The owner's answers of 2026-11-15, announced 14 days ahead: the exception to the automatic hold, and the lines of consent kept. */
const ANSWERS_FROM = '2026-12-01';
const GROUNDLESS_LIMIT = 2;
const HOLD_NOTICE = '<!-- sophaxis-removal-hold-notice -->';
const PERSON = 'needs a person';
/* The trailer of the commit of a hold made by the automatic step, never by the operator's hand: the cap counts these. */
const AUTO_HOLD = 'Sophaxis-Hold: automatic';
/* The line of an acknowledgement that names the id it acknowledged. */
const ACKED = '<!-- sophaxis-removal-id ';
/* The sentence of an acknowledgement whose hold did not succeed: the daily sweep takes it up again. */
const HOLD_FAILED = 'Taking the material offline automatically did not succeed, so the operator does it by hand.';
const FIELDS = {
  'Sophaxis id': 'id',
  'Kind of problem': 'kind',
  'How you are concerned': 'relation',
};

/* The kinds of the form. `removes`: an upheld request removes the record; `hold` takes material offline at once.
 * The kind is never written into the record: a removed record says only that it was removed. */
const KINDS = {
  'Copyright infringement': { slug: 'copyright', removes: true, hold: false },
  'Exposure of personal data': { slug: 'personal-data', removes: true, hold: true },
  'An author did not agree to the listing': { slug: 'author-consent', removes: true, hold: false },
  'An author asks for the PDF copy to be removed': { slug: 'pdf-copy', removes: false, hold: false },
  'A request about my personal data (access, correction, restriction, objection, deletion, stopping its provision to others, a copy)': { slug: 'data-request', removes: false, hold: false },
  'An author withdraws consent to saving in the Internet Archive': { slug: 'archive-consent', removes: false, hold: false },
  'Another legal reason': { slug: 'legal', removes: true, hold: false },
};

/* ------------------------------------------------------------ pure */

function parse(body) {
  const f = I.parseIssue(body, FIELDS);
  const kind = KINDS[String(f.kind || '').trim()] || null;
  return { id: (String(f.id || '').match(/\d{4}\.\d{4}/) || [''])[0], kind, relation: String(f.relation || '').trim() };
}

/* The day in Japan, where the operator is, and the day `days` later. */
const jstDay = (iso) => new Date(new Date(iso).getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10);
const addDays = (day, n) => new Date(Date.parse(day + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
const dueDay = (createdIso) => addDays(jstDay(createdIso), DAYS);

/* Pure: whether the automatic holds already made on `today` (Japan time) reach the cap, from SITE.autoHoldFrom. */
function overCap(count, today, site = SITE) {
  return !!site.autoHoldFrom && today >= site.autoHoldFrom && count >= site.autoHoldsPerDay;
}

/* Pure: a record put back after a hold, with today as its update. */
function restored(p, today) {
  return Object.assign({}, p, { updated: [p.updated, today].filter(Boolean).sort().pop() });
}

/* Held: the record is a notice with the reason "under-review". */
/* A request about the requester's own data, or an author's withdrawal of their own consent, concerns that person,
 * not the work, so the authors are not told of it. */
const tellsAuthors = (kind) => !kind || !['data-request', 'archive-consent'].includes(kind.slug);
const isHeld = (p) => !!p && p.status === 'removed' && p.removal_reason === 'under-review';
const pdfFiles = (p) => ((p && p.pdfs) || []).map((x) => x.file);

/* The record while a request is reviewed: it keeps its submission issue, so that the authors can be told the outcome. */
function toHeld(p, today) {
  const n = { id: p.id, status: 'removed', removal_date: today, removal_reason: 'under-review', issue: p.issue };
  return { record: n, files: pdfFiles(p), problems: validate(n, p.id + '.json') };
}

/* The record once removed: the id, the fact and the day (which OAI-PMH needs for the deleted record). Nothing else. */
function toRemoved(p, today) {
  const n = { id: p.id, status: 'removed', removal_date: today };
  return { record: n, files: pdfFiles(p), problems: validate(n, p.id + '.json') };
}

/* The record without its PDF copies, for an author who asks for them to be removed. */
function withoutPdfs(p) {
  const n = JSON.parse(JSON.stringify(p));
  delete n.pdfs;
  return { record: n, files: pdfFiles(p), problems: validate(n, p.id + '.json') };
}

/* The record without saves to the Internet Archive, for an author who withdraws consent to them. */
function withoutArchive(p) {
  const n = Object.assign({}, p, { archive: false });
  return { record: n, files: [], problems: validate(n, p.id + '.json') };
}

/* What a decision does to a record. Returns { record, files } or { skip: why }. */
function plan(action, p, today) {
  if (!p) return { skip: 'there is no such record' };
  if (action === 'hold') {
    if (p.status === 'removed') return { skip: 'the record is already ' + (isHeld(p) ? 'offline while a request is reviewed' : 'removed') };
    return toHeld(p, today);
  }
  if (action === 'remove') {
    if (p.status === 'removed' && !isHeld(p)) return { skip: 'the record is already removed' };
    return toRemoved(p, today);
  }
  if (action === 'remove-pdf') {
    if (p.status === 'removed') return { skip: 'the record is removed' };
    if (!pdfFiles(p).length) return { skip: 'the record has no PDF copy' };
    return withoutPdfs(p);
  }
  if (action === 'no-archive') {
    if (p.status === 'removed') return { skip: 'the record is removed' };
    if (p.archive === false) return { skip: 'the record is already not saved to the Internet Archive' };
    return withoutArchive(p);
  }
  return { skip: 'unknown action ' + action };
}

/* ------------------------------------------------------------ the exception to the automatic hold (pure) */

const names = (i) => (i.labels || []).map((l) => (typeof l === 'string' ? l : l.name));
/* Pure: the removal issues of one account that asked to take material offline and that a person found groundless. */
function groundlessHolds(issues) {
  /* The kind is read from the label that the bot put when it acknowledged the issue, never from the text, which anyone can edit (2026-11-15). */
  const holding = Object.values(KINDS).filter((k) => k.hold).map((k) => k.slug);
  return (issues || []).filter((i) => !i.pull_request && names(i).includes('removal') && names(i).includes('not-upheld') && names(i).some((l) => holding.includes(l)));
}
/* Pure: whether the account is past the limit and has been told so, in a comment of the bot that starts with HOLD_NOTICE in one
 * of those issues. `commentsOf` gives the comments of an issue by its number. */
function holdExcluded(issues, commentsOf, today) {
  if (String(today) < ANSWERS_FROM) return false;
  const g = groundlessHolds(issues);
  return g.length >= GROUNDLESS_LIMIT && g.some((i) => (commentsOf(i.number) || []).some((c) => c.user && c.user.type === 'Bot' && String(c.body).startsWith(HOLD_NOTICE)));
}
/* Pure: whether the decision just made (not-upheld, on a request to take material offline) reaches the limit, so that the
 * account is told. `issues` are the removal issues of the account, this one labelled not-upheld among them. */
/* From the limit on, the account is told once: when no notice has been given in any of those issues yet (2026-11-15). */
const holdNoticeDue = (issues, today, commentsOf = () => []) => String(today) >= ANSWERS_FROM && groundlessHolds(issues).length >= GROUNDLESS_LIMIT
  && !groundlessHolds(issues).some((i) => (commentsOf(i.number) || []).some((c) => c.user && c.user.type === 'Bot' && String(c.body).startsWith(HOLD_NOTICE)));
const holdNotice = (login) => HOLD_NOTICE + '\n@' + login + ': a person has now found ' + GROUNDLESS_LIMIT + ' requests of this account to take material offline groundless. As the [Moderation Policy](' + SITE.baseUrl + 'policies/moderation.html#automatic-hiding) sets out, from now on the automatic step does not take anything offline on this account\'s requests; a person reads each of them promptly instead and decides. This account can still ask, and every request is read.';

/* ------------------------------------------------------------ the lines of consent kept before an issue is emptied (pure) */

/* Pure: the lines of consent in an issue and its comments: which account consented, on which day (Japan time), and to what.
 * Only the fixed words are taken, never anything else the issue holds. Comments of bots are not read. */
function consentLines(issue, comments) {
  const out = [];
  if (issue && issue.user && issue.user.type !== 'Bot') {
    const t = new Set(I.tickedIn(issue.body));
    /* The boxes of the form now, and the box by which, until 2026-11-30, the submitter consented to the review by three language
     * models: the record of what was given before then is kept (tools/words.js). */
    const W0 = require('./words.js');
    for (const b of I.BOXES.consent.filter((x) => /consent|同意している/.test(x[0]) && /consents? to|同意/.test(x[0])).concat([W0.PAST_REVIEW_BOX])) if (t.has(b[0]) || t.has(b[1])) out.push({ day: jstDay(issue.created_at), login: issue.user.login, words: b[0], issue: issue.number });
  }
  const W = require('./words.js');
  const fixed = [W.PAST_AGREE_CHECKED, I.AGREE, W.PAST_CONSENT, W.PAST_CONSENT_JA];
  const sq = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
  for (const c of comments || []) {
    if (!c.user || c.user.type === 'Bot') continue;
    const w = fixed.find((x) => sq(c.body).includes(sq(x)));
    if (w) out.push({ day: jstDay(c.created_at), login: c.user.login, words: w, issue: issue && issue.number });
  }
  return out;
}
const PROVISION = path.join(ROOT, 'docs', 'records-of-provision.md');
const KEPT_HEAD = '## Lines of consent kept from emptied issues';
/* Pure: the file with the rows added under KEPT_HEAD, each kept until three years after the day it is copied
 * (Article 21 of the APPI Enforcement Rules). Cells carry no vertical bar. */
function withConsentLines(text, lines, today) {
  const at = text.indexOf(KEPT_HEAD);
  if (at < 0) throw new Error('docs/records-of-provision.md has no section "' + KEPT_HEAD + '"');
  const until = String(Number(today.slice(0, 4)) + 3) + today.slice(4);
  const cell = (s) => String(s).replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
  const rows = lines.map((l) => '| ' + [l.day, l.login, cell(l.words), '#' + l.issue, today, until].map(cell).join(' | ') + ' |');
  const end = text.indexOf('\n## ', at + KEPT_HEAD.length);
  const sec = end < 0 ? text.slice(at) : text.slice(at, end);
  const tableEnd = sec.lastIndexOf('|\n') + 2;
  if (tableEnd < 2) throw new Error('the section "' + KEPT_HEAD + '" has no table');
  const next = sec.slice(0, tableEnd) + rows.map((r) => r + '\n').join('') + sec.slice(tableEnd);
  return text.slice(0, at) + next + (end < 0 ? '' : text.slice(end));
}

function ack({ form, record, held, failed, capped, due, excluded }) {
  const lines = [MARK, '**Removal request received.** The operator aims to answer by ' + due + ' (Japan time), within ' + DAYS + ' days, under the [Takedown Policy](' + SITE.baseUrl + 'policies/takedown.html).', ''];
  if (!form.kind) lines.push('The kind of problem could not be read. The operator reads the request as it is.');
  else if (!ID.test(form.id) || !record) lines.push('There is no record ' + (form.id || '(no id)') + '. Edit the issue to give the Sophaxis id.');
  else if (excluded) lines.push('As the [Moderation Policy](' + SITE.baseUrl + 'policies/moderation.html#automatic-hiding) sets out, the automatic step does not take anything offline on a request of this account, which was told so earlier. A person reads this request promptly and decides; it is not turned away.');
  else if (held) lines.push('The issue reports exposure of personal data, so the record page of ' + form.id + ' (its title, authors, abstract and PDF copy) was taken offline at once, before the decision. This is not a decision on the request.');
  else if (failed) lines.push('The issue reports exposure of personal data. ' + HOLD_FAILED);
  else if (capped) lines.push('The issue reports exposure of personal data. ' + SITE.autoHoldsPerDay + ' records were already taken offline automatically today (Japan time), the most that are taken offline automatically on one day, so the record page of ' + form.id + ' stays online until the operator reads this request. The label "' + PERSON + '" marks it, and the operator reads it promptly.');
  else if (form.kind.hold && isHeld(record)) lines.push('The record page of ' + form.id + ' (its title, authors, abstract and PDF copy) is already offline while a request is reviewed.');
  else lines.push('The record ' + form.id + ' stays online while the request is reviewed.');
  if (form.kind && form.kind.slug === 'data-request') lines.push('', 'Requests cost nothing. Before data is disclosed or changed, the operator confirms who is asking, through the ORCID record or by email to the address on the operator\'s ORCID record. Do not post personal data here. A copy of personal data is sent by email, never in this issue. The answer comes within one month at the latest.');
  if (form.kind && form.kind.slug === 'archive-consent') lines.push('', 'Withdrawing consent needs no reasons and is not weighed. Once the operator confirms that the request comes from an author, the record is no longer saved to the Internet Archive, and the operator asks it to exclude the earlier copies. What was done before the withdrawal stays lawful.');
  if (record && tellsAuthors(form.kind)) lines.push('', 'The authors are told in their submission issue and can respond.');
  lines.push('', 'This comment was written automatically. It decides nothing; the operator decides.');
  /* The id acknowledged, for the decision to compare with the text as it is then (2026-11-15). */
  if (ID.test(form.id || '')) lines.push(ACKED + form.id + ' -->');
  return lines.join('\n');
}

function authorNotice({ id, kind, issue, held }) {
  return [NOTICE,
    'A removal request about ' + id + ' (' + (kind ? kind.slug : 'unstated kind') + ') is being reviewed under the [Takedown Policy](' + SITE.baseUrl + 'policies/takedown.html)' + (issue ? ' in #' + issue : ', after a request by email') + '.',
    held ? 'The record page (its title, authors, abstract and PDF copy) is offline while it is reviewed. An automatic step took it offline when the request arrived, before any decision. If the request is not upheld, it is put back.' : 'The record stays online while it is reviewed.',
    'The authors can respond ' + (issue ? 'in #' + issue : 'here') + ', or by email to the address on the operator\'s ORCID record, before the decision.',
  ].join('\n');
}

function decisionNote({ id, decision, kind, today, done, restored, emptied }) {
  /* Whether an automatic step took part (the Digital Services Act, Articles 16(6) and 17(3)(c)). */
  const auto = restored || (kind && kind.hold) ? 'An automatic step took the record page offline when the request arrived, before the decision; the operator made the decision.' : 'No automatic step took part in this decision.';
  const data = kind && kind.slug === 'data-request' ? [DATA_REMEDY] : [];
  if (decision === 'not-upheld') {
    return [MARK, '**Not upheld** (' + today + '). The operator gives the reasons in this issue, and where the request names a law, the grounds name the law relied on.', restored ? 'The record page of ' + id + ' (its title, authors, abstract and PDF copy) is put back once this note is posted.' : 'Nothing of ' + id + ' was taken offline, so nothing is put back.', auto, CHALLENGE, ...data].join('\n');
  }
  const steps = kind && kind.slug === 'pdf-copy'
    ? ['- [x] the PDF copies of ' + id + ' are taken off the site; the record links to the repository only']
    : ['- [x] the record page of ' + id + ' says only that the record was removed',
      '- [x] every automatic comment about the record is deleted',
      '- [x] the lines of consent in them are copied into the record of provision, and the issues that name it are emptied and closed' + (emptied && emptied.length ? ': ' + emptied.map((x) => '#' + x).join(', ') : ''),
      '- [x] the OAI-PMH interface marks the record as deleted',
      '- [ ] those issues are deleted, so that their edit history goes too (only the owner\'s account can delete an issue; the workflow cannot)',
      '- [ ] the Internet Archive has been asked to exclude its earlier copies (it takes such requests by email; the workflow sends no email)',
      '- [ ] GitHub has been asked to remove the material from the repository history (no automatic step can ask it)',
      '- [ ] a follow-up issue lists what is left by hand, with a draft to the Internet Archive, and ticks it as it becomes true',
      'The removal applies wherever the site is read, and it is permanent.'];
  const archive = ['- [x] the record of ' + id + ' is no longer saved to the Internet Archive', '- [ ] the Internet Archive has been asked to exclude its earlier copies (it takes such requests by email; the workflow sends no email)'];
  const changes = kind && (kind.removes || ['pdf-copy', 'archive-consent'].includes(kind.slug));
  return [MARK, '**Upheld** (' + today + '). The operator gives the grounds in this issue, and where the request names a law, the grounds name the law relied on.', auto, CHALLENGE, ...data, '', ...(done ? (kind.slug === 'archive-consent' ? archive : steps) : [changes ? 'The record could not be changed automatically. The operator does it by hand.' : 'This kind of request changes nothing automatically. The operator carries it out by hand.'])].join('\n');
}

/* Every decision says how to challenge it (Takedown Policy, the Digital Services Act, Article 20). */
const CHALLENGE = 'The decision can be challenged within six months, free of charge, by answering in this issue or by email to the address on the operator\'s ORCID record. The operator reviews it; no automatic step does. A court, or an out-of-court dispute settlement body certified under Article 21 of the Digital Services Act, can also be asked.';

/* A request about personal data also names the authorities and the courts (GDPR Article 12(4); APPI). */
const DATA_REMEDY = 'A complaint can also go to Japan\'s Personal Information Protection Commission, or to a data protection authority, and the person can go to court.';

/* What an issue that named a removed record says afterwards. */
const EMPTIED = 'Removed.';
const emptiedTitle = (title) => (String(title || '').match(/^\[[A-Za-z ]+\]/) || ['[Removed]'])[0] + ' removed';

/* Pure: the open requests that need a reminder today. `issues` carry their comments. */
function dueReminders(issues, owner, today) {
  return issues.filter((i) => {
    const labels = (i.labels || []).map((l) => (typeof l === 'string' ? l : l.name));
    const counted = labels.includes('removal') || (labels.includes('withdrawal') && labels.includes('verified'));
    if (!counted || i.state !== 'open' || i.pull_request) return false;
    const due = dueDay(i.created_at);
    if (today < addDays(due, -2)) return false;
    const comments = i.comments_list || [];
    if (comments.some((c) => c.user && c.user.login.toLowerCase() === owner.toLowerCase())) return false;
    return !comments.some((c) => (c.body || '').startsWith(REMIND));
  }).map((i) => ({ number: i.number, due: dueDay(i.created_at) }));
}

const reminder = (due) => REMIND + '\nThe operator aims to answer this request by ' + due + ' (Japan time). It has had no answer from the operator yet.';

/* ------------------------------------------------------------ the follow-up of a removal (pure) */

/* After a removal, three things are left that no automatic step can do (Takedown Policy, "What a removed record leaves"):
 * deleting the emptied issues, asking the Internet Archive to exclude its copies, and asking GitHub about the history.
 * A follow-up issue states them as facts, with the request to the Internet Archive kept as a quoted block. It gives no
 * instruction and addresses no one: the operator's rule 13 (Claude assigns no task to the owner, 2026-11-12; reworded
 * 2026-11-25, check 67). The daily step ticks the first two by itself once they are true
 * (a deleted issue answers 410 or 404; the Wayback Machine lists no capture), and closes the issue when all are ticked. */
const FOLLOW = '<!-- sophaxis-follow-up -->';
const FOLLOW_DAYS = 7;
const archived = (id) => [{ url: SITE.baseUrl.replace(/^https?:\/\//, '') + 'abs/' + id + '.html', prefix: false }, { url: SITE.baseUrl.replace(/^https?:\/\//, '') + 'pdf/' + id + 'v', prefix: true }];
const cdxUrl = (a) => 'https://web.archive.org/cdx/search/cdx?output=json&limit=1&url=' + encodeURIComponent(a.url) + (a.prefix ? '&matchType=prefix' : '');

function followUpBody({ id, issues, today, done = {} }) {
  const state = { id, issues, today, done };
  const box = (k) => (done[k] ? '[x]' : '[ ]');
  const page = SITE.baseUrl + 'abs/' + id + '.html';
  return [FOLLOW, '<!-- ' + JSON.stringify(state) + ' -->',
    'The record ' + id + ' was removed on ' + today + '. What is left by hand is listed here. The daily step ticks the first two by itself once they are true, and closes this issue when all three are ticked.',
    '',
    '- ' + box('issues') + ' The emptied issues are deleted' + (issues.length ? ': ' + issues.map((n) => '#' + n).join(', ') : ' (there are none)') + '. In a repository owned by a personal account, only that account can delete an issue, as GitHub\'s documentation ("Deleting an issue") says. The token of the workflow is not that account, so the workflow cannot delete them. A deleted issue answers 410 or 404.',
    '- ' + box('archive') + ' The Wayback Machine of the Internet Archive lists no capture of the record page or its PDF copies. The Internet Archive takes requests to exclude pages by email to info@archive.org, as its help page says, and promises no outcome. The workflow sends no email. The request prepared for it is below.',
    '- ' + box('github') + ' GitHub has been asked about the repository history, where that applies. No automatic step can see whether it has been, so this box is ticked only in this issue. GitHub\'s own procedure is to rewrite the history first and then contact GitHub Support, and GitHub Support helps only with sensitive data whose risk cannot be removed otherwise; other earlier versions stay in the history, as the Takedown Policy says.',
    '',
    '<details><summary>Request to the Internet Archive</summary>',
    '',
    '```',
    'To: info@archive.org',
    'Subject: Exclusion request: ' + page,
    '',
    'I run Sophaxis (' + SITE.baseUrl + '), and have controlled the site since ' + SITE.since + '.',
    'The record ' + id + ' was removed from Sophaxis on ' + today + ' under its Takedown Policy (' + SITE.baseUrl + 'policies/takedown.html).',
    'Please exclude these from the Wayback Machine, for all time periods:',
    '- ' + page,
    '- every address beginning with ' + SITE.baseUrl + 'pdf/' + id + 'v (the PDF copies of the record)',
    'The robots.txt of the site also asks your crawlers not to collect them again.',
    '```',
    '',
    '</details>',
  ].join('\n');
}

/* Pure: the state written into a follow-up issue, or null. */
function followUpState(body) {
  const m = /<!-- (\{[\s\S]*?\}) -->/.exec(String(body || ''));
  if (!String(body || '').startsWith(FOLLOW) || !m) return null;
  try { return JSON.parse(m[1]); } catch (e) { return null; }
}

/* Pure: a box ticked by hand in the issue counts as done too. */
function tickedByHand(body) {
  const b = String(body || '');
  return { issues: /- \[x\] The emptied issues are deleted/i.test(b), archive: /- \[x\] The Wayback Machine/i.test(b), github: /- \[x\] GitHub has been asked/i.test(b) };
}

const followUpReminder = () => FOLLOW + '\nSome of the follow-up of this removal is still open. The list above shows what.';

/* ------------------------------------------------------------ files and git */

const paperFile = (id) => path.join(ROOT, 'data', 'papers', id + '.json');
const readRecord = (id) => (ID.test(id || '') && fs.existsSync(paperFile(id)) ? JSON.parse(fs.readFileSync(paperFile(id), 'utf8')) : null);
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' });
/* The environment of the build and of the checks, which read the PDF copies: no token (2026-11-15). */
const CLEAN_ENV = { PATH: process.env.PATH || '/usr/bin:/bin', HOME: process.env.HOME || '/tmp', LANG: 'C.UTF-8' };
/* The checkout keeps no token (removal.yml, persist-credentials: false): a push carries it in its own command only. */
function authed(...args) {
  const basic = Buffer.from('x-access-token:' + (process.env.GITHUB_TOKEN || '')).toString('base64');
  return execFileSync('git', ['-c', 'http.https://github.com/.extraheader=AUTHORIZATION: basic ' + basic, ...args], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'ignore', 'ignore'] });
}

/* Start from main as it is now, not as it was when the event came: a run that waited for another one builds on its push. */
function syncMain() {
  git('fetch', '-q', 'origin', 'main');
  git('checkout', '-q', '-B', 'main', 'origin/main');
}

/* Pure: the start of a day in Japan time, as git takes it. */
const dayStart = (day) => day + 'T00:00:00+09:00';
/* The automatic holds of main made on `day` (Japan time), counted from the commits that changed the records. */
function holdsOn(day, run = git) {
  return run('log', 'origin/main', '--since=' + dayStart(day), '--format=%H', '--grep=^' + AUTO_HOLD + '$', '--', 'data/papers').split('\n').filter(Boolean).length;
}

/* The head of main before the first push of this run, for the IndexNow job of removal.yml. */
let before = null;

function write(change) {
  fs.writeFileSync(paperFile(change.record.id), JSON.stringify(change.record, null, 2) + '\n');
  change.files.forEach((f) => fs.rmSync(path.join(ROOT, 'data', 'pdf', f), { force: true }));
}

/* Put back what a hold took offline: the record and its PDF copies as they were just before the hold commit. */
function restore(id, today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10)) {
  /* The commit of the hold that changed the record itself, not the one that rebuilt the site. */
  const sha = git('log', '-1', '--format=%H', '--grep=^Sophaxis-Action: hold ' + id.replace('.', '\\.') + '$', '--', 'data/papers/' + id + '.json').trim();
  if (!sha) return false;
  /* The record comes back with today as its update, so that OAI-PMH harvesters that ask for changes since a day pick it up again. */
  fs.writeFileSync(paperFile(id), JSON.stringify(restored(JSON.parse(git('show', sha + '^:data/papers/' + id + '.json')), today), null, 2) + '\n');
  git('ls-tree', '--name-only', sha + '^', 'data/pdf/').split('\n').filter((f) => path.basename(f).startsWith(id + 'v'))
    .forEach((f) => fs.writeFileSync(path.join(ROOT, f), execFileSync('git', ['show', sha + '^:' + f], { cwd: ROOT })));
  /* Its share card too, with its entry in cards.json, as they were before the hold (2026-11-23). */
  const card = 'assets/cards/' + id + '.png';
  if (git('ls-tree', '--name-only', sha + '^', card).trim()) {
    fs.writeFileSync(path.join(ROOT, card), execFileSync('git', ['show', sha + '^:' + card], { cwd: ROOT }));
    const was = JSON.parse(git('show', sha + '^:assets/cards/cards.json')), now = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/cards/cards.json'), 'utf8'));
    if (was[id]) { now[id] = was[id]; fs.writeFileSync(path.join(ROOT, 'assets/cards/cards.json'), JSON.stringify(Object.fromEntries(Object.keys(now).sort().map((k) => [k, now[k]])), null, 2) + '\n'); }
  }
  return true;
}

/* Build, check, and commit the data and the generated site separately, then push to main. Throws on any failure. */
function commit(action, id, summary, extra = []) {
  /* The share card of a record no longer shown goes with it (2026-11-23); a card put back by restore() stays. */
  require('./cards.js').pruneCards();
  execFileSync('node', ['build.js'], { cwd: ROOT, stdio: 'inherit', env: CLEAN_ENV });
  execFileSync('node', ['verification/check.js'], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'], env: CLEAN_ENV });
  git('config', 'user.name', 'github-actions[bot]');
  git('config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com');
  /* Commits made by the workflow carry only the action: no model wrote them, so they name no model as co-author. */
  const trailer = ['-m', ['Sophaxis-Action: ' + action + ' ' + id].concat(extra).join('\n')];
  git('add', '-A', 'data', 'assets/cards');
  git('commit', '-q', '-m', summary, ...trailer);
  git('add', '-A', 'site');
  if (git('diff', '--cached', '--name-only').trim()) git('commit', '-q', '-m', 'サイトを生成し直す（生成物、' + id + '）', ...trailer);
  if (before === null) {
    before = git('rev-parse', 'origin/main').trim();
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'before=' + before + '\n');
  }
  authed('push', 'origin', 'HEAD:main');
  git('fetch', '-q', 'origin', 'main');
}

/* A change that could not be pushed (main moved, say) is made again on the latest main, built and checked again, up to 3 times. */
const TRIES = 3;
const hardSync = () => { git('fetch', '-q', 'origin', 'main'); git('reset', '-q', '--hard', 'origin/main'); };
function withRetry(make, tries = TRIES, sync = hardSync) {
  let last = null;
  for (let k = 0; k < tries; k++) {
    try { if (k) sync(); return make(); } catch (e) { last = e; }
  }
  throw last;
}

const SUMMARY = {
  hold: (id) => id + ' の記録の頁を、削除依頼の審査中は下げる',
  release: (id) => id + ' を戻す（削除依頼は認められなかった）',
  remove: (id) => id + ' を削除の告知に替える',
  'remove-pdf': (id) => id + ' の PDF の写しを外す（著者の依頼）',
  'no-archive': (id) => id + ' を Internet Archive に保存しない（著者が同意を撤回）',
};

/* ------------------------------------------------------------ GitHub */

/* Every comment of an issue, every page (2026-11-15). */
async function comments(n) { return I.allPages(I.github, '/issues/' + n + '/comments'); }

async function upsert(n, mark, body) {
  const mine = (await comments(n)).find((c) => c.user.type === 'Bot' && c.body.startsWith(mark));
  if (mine) await I.github('PATCH', '/issues/comments/' + mine.id, { body });
  else await I.github('POST', '/issues/' + n + '/comments', { body });
}

/* Pure: the issues that name a record, but no removal request, no notice from a rights holder and no pull request. `any` keeps
 * those the search found by the id. A notice from a rights holder (tools/rights.js: the label "rights", or a heading of its form in
 * either language) is never emptied or closed, like a removal request, so that it and the decision on it stay (2026-11-18). */
function namingIssues(list, id, any = false) {
  return (list || []).filter((i) => !i.pull_request && (any || (i.body || '').includes(id)) && !(i.labels || []).some((l) => (typeof l === 'string' ? l : l.name) === 'removal') && !rightsNotice(i));
}

/* Leave no trace of a removed record in the issues: its submission issue, and every other issue that names its id
 * (withdrawal, published version, correction), except the removal requests. Every comment of the bot there is deleted,
 * and each issue is emptied and closed; it is not locked (2026-11-15). Returns the issues, for the operator to delete. */
async function erase(record) {
  const issues = new Set([record.issue]);
  /* Every page of the issues, without a cap (2026-11-15), and the search for the id, which also finds an issue whose id was edited away. */
  for (const i of namingIssues(await I.allPages(I.github, '/issues?state=all'), record.id)) issues.add(i.number);
  const sr = await request('https://api.github.com/search/issues?per_page=100&q=' + encodeURIComponent('repo:' + process.env.GITHUB_REPOSITORY + ' is:issue "' + record.id + '"'), { headers: { Authorization: 'Bearer ' + process.env.GITHUB_TOKEN, Accept: 'application/vnd.github+json' } });
  const found = sr.ok ? await sr.json() : null;
  if (!found || !Array.isArray(found.items)) throw new Error('the search for the id could not be read');
  for (const i of namingIssues(found.items, record.id, true)) issues.add(i.number);
  /* From ANSWERS_FROM, the lines of consent are copied into the record of provision and pushed before any issue is emptied;
   * if that fails, nothing is emptied (Article 29 of Japan's APPI). */
  if (today() >= ANSWERS_FROM) {
    const lines = [];
    for (const n of issues) {
      const issue = await I.github('GET', '/issues/' + n);
      if (issue) lines.push(...consentLines(issue, await comments(n)));
    }
    if (lines.length) {
      fs.writeFileSync(PROVISION, withConsentLines(fs.readFileSync(PROVISION, 'utf8'), lines, today()));
      git('add', 'docs/records-of-provision.md');
      git('commit', '-q', '-m', '提供の記録：空にする issue の同意の行を写す（' + record.id + '）', '-m', 'Sophaxis-Action: consent-lines ' + record.id);
      authed('push', 'origin', 'HEAD:main');
      git('fetch', '-q', 'origin', 'main');
    }
  }
  for (const n of issues) {
    for (const c of await comments(n)) if (c.user.type === 'Bot') await I.github('DELETE', '/issues/comments/' + c.id);
    const issue = await I.github('GET', '/issues/' + n);
    if (!issue) continue;
    await I.github('PATCH', '/issues/' + n, { title: emptiedTitle(issue.title), body: EMPTIED, state: 'closed', state_reason: 'not_planned' });
  }
  return [...issues].sort((a, b) => a - b);
}

async function label(n, add, remove) {
  for (const l of remove || []) await I.github('DELETE', '/issues/' + n + '/labels/' + encodeURIComponent(l));
  if (add && add.length) await I.github('POST', '/issues/' + n + '/labels', { labels: add });
}

/* ------------------------------------------------------------ modes */

const today = () => jstDay(new Date().toISOString());

async function intake() {
  const { number: n, body: text } = I.issueEvent();
  syncMain();
  await intakeIssue(n, text);
}

/* One removal issue, from the event or from the daily sweep. */
async function intakeIssue(n, text) {
  const form = parse(text);
  const record = readRecord(form.id);
  const issue = await I.github('GET', '/issues/' + n);
  const acked = (await comments(n)).find((c) => c.user.type === 'Bot' && c.body.startsWith(MARK));
  let held = false, failed = false, excluded = false, capped = false;
  /* From ANSWERS_FROM: an account past the limit, and told so, gets no automatic hold; a person reads the request promptly. */
  if (form.kind && form.kind.hold && issue && issue.user && today() >= ANSWERS_FROM) {
    const mine = await I.allPages(I.github, '/issues?state=all&labels=removal&creator=' + encodeURIComponent(issue.user.login));
    const seen = {};
    for (const i of groundlessHolds(mine)) seen[i.number] = await comments(i.number);
    excluded = holdExcluded(mine, (k) => seen[k], today());
  }
  /* One hold per issue: an edit that names another id is left to the operator. A hold whose acknowledgement says it failed is tried again. */
  if (!excluded && form.kind && form.kind.hold && record && record.status !== 'removed' && (!acked || String(acked.body).includes(HOLD_FAILED))) {
    if (overCap(holdsOn(today()), today())) capped = true;
    else {
      try {
        withRetry(() => {
          const change = plan('hold', readRecord(form.id), today());
          if (change.skip || change.problems.length) throw new Error(change.skip || change.problems.join('; '));
          write(change);
          commit('hold', form.id, SUMMARY.hold(form.id) + '（#' + n + '）', [AUTO_HOLD]);
        });
        held = true;
      } catch (e) { console.error('hold: ' + e.message); failed = true; }
    }
  }
  await upsert(n, MARK, ack({ form, record, held, failed, capped, excluded, due: dueDay(issue.created_at) }));
  await label(n, [form.kind ? form.kind.slug : 'unread'].concat(held ? ['held'] : [], capped || excluded ? [PERSON] : []));
  if (record && !acked && tellsAuthors(form.kind)) await I.github('POST', '/issues/' + record.issue + '/comments', { body: authorNotice({ id: form.id, kind: form.kind, issue: n, held: held || isHeld(record) }) });
  console.log(held ? 'held' : capped ? 'not held: the cap of the day is reached' : 'acknowledged');
}

/* Pure: the id that the acknowledgement of the bot names, or null. */
function ackedId(comments) {
  const a = (comments || []).find((c) => c.user && c.user.type === 'Bot' && String(c.body || '').startsWith(MARK) && String(c.body).includes(ACKED));
  return a ? (new RegExp(ACKED + '(\\d{4}\\.\\d{4}) -->').exec(a.body) || [])[1] || null : null;
}
/* Pure: whether the decision on the id may go ahead: the id now in the issue is the one acknowledged (an older acknowledgement
 * without the line is taken as it is). */
const sameAsAcked = (comments, id) => { const a = ackedId(comments); return a === null || a === id; };
const CHANGED = 'Not carried out: the id in this issue is not the one acknowledged. The operator reads the request again; nothing was changed.';
/* Pure: whether a decision note of the bot is already in the issue, so that a label added again does not post it twice. */
const noted = (comments, decision) => (comments || []).some((c) => c.user && c.user.type === 'Bot' && String(c.body || '').startsWith(MARK + '\n**' + (decision === 'upheld' ? 'Upheld' : 'Not upheld') + '**'));
/* Pure: what an upheld removal still has to do, from the record and its follow-up: { remove, erase, followUp }. */
function removalLeft(record, followUpOpen) {
  const removed = !!record && record.status === 'removed' && !isHeld(record);
  return { remove: !removed, erase: true, followUp: !followUpOpen };
}

/* Pure: the open removal issues that the bot has not acknowledged yet. `issues` carry their comments. */
function unacknowledged(issues) {
  return issues.filter((i) => !i.pull_request && i.state === 'open' && (i.labels || []).some((l) => (typeof l === 'string' ? l : l.name) === 'removal')
    && !(i.comments_list || []).some((c) => c.user && c.user.type === 'Bot' && String(c.body || '').startsWith(MARK) && !String(c.body).includes(HOLD_FAILED)));
}

/* The daily sweep: a removal issue whose run was cancelled, or never started, is taken up as if it had just been opened. */
async function sweep() {
  const open = [];
  for (let page = 1; page <= 10; page++) {
    const list = (await I.github('GET', '/issues?state=open&labels=removal&per_page=100&page=' + page)) || [];
    open.push(...list);
    if (list.length < 100) break;
  }
  for (const i of open) i.comments_list = await comments(i.number);
  for (const i of unacknowledged(open)) {
    console.log('taken up by the daily sweep: #' + i.number);
    await intakeIssue(String(i.number), i.body || '');
  }
}

/* An author's request in a withdrawal issue to remove the record (Withdrawal Policy). Only a verified request
 * that asks for removal is carried out; withdrawal itself is done by a pull request, as before. */
async function decideWithdrawal(n, labels, decision, text) {
  const W = require('./withdraw.js');
  const form = W.parse(text);
  const say = (body) => I.github('POST', '/issues/' + n + '/comments', { body: MARK + '\n' + body });
  if (decision !== 'upheld') return say('The operator does not remove the record. The operator gives the reasons in this issue.');
  if (form.mode !== 'remove') return say('This issue asks for withdrawal, not removal. The operator withdraws the record by a pull request.');
  if (!labels.includes('verified')) return say('The request is not verified, so nothing is removed.');
  const record = readRecord(form.id);
  /* The verification runs again on the text as it is now, just before anything is removed (2026-11-15). */
  const issue = (await I.github('GET', '/issues/' + n)) || {};
  if (!(await W.verify(form, (issue.user && issue.user.login) || '', record)).ok) return say('Not carried out: the verification of this request, run again on its text as it is now, does not pass. Nothing was removed.');
  const change = plan('remove', record, today());
  if (change.skip || change.problems.length) return say('The record could not be removed automatically (' + (change.skip || change.problems.join('; ')) + '). The operator does it by hand.');
  write(change);
  commit('remove', form.id, SUMMARY.remove(form.id) + '（#' + n + '、著者の求め）');
  const emptied = await erase(record);
  await openFollowUp(form.id, emptied, today());
  console.log('emptied: ' + emptied.map((x) => '#' + x).join(', '));
}

async function decide() {
  const { number: n, body: text } = I.issueEvent();
  syncMain();
  const decision = process.env.DECISION;
  const labels = (((await I.github('GET', '/issues/' + n)) || {}).labels || []).map((l) => l.name);
  if (labels.includes('withdrawal')) return decideWithdrawal(n, labels, decision, text);
  const current = (await I.github('GET', '/issues/' + n)) || {};
  /* The text as it is now (2026-11-15); the decision goes ahead only on the id that was acknowledged. */
  const form = parse(typeof current.body === 'string' ? current.body : text);
  const record = readRecord(form.id);
  const day = today();
  const said = await comments(n);
  if (!sameAsAcked(said, form.id)) { await I.github('POST', '/issues/' + n + '/comments', { body: MARK + '\n' + CHANGED }); return; }
  if (decision === 'not-upheld') {
    /* The person who asked is told before the material goes back (GDPR Article 18(3)). The note is posted once, even if the label is added again. */
    const willRestore = isHeld(record);
    if (!noted(said, decision)) await I.github('POST', '/issues/' + n + '/comments', { body: decisionNote({ id: form.id, decision, kind: form.kind, today: day, restored: willRestore }) });
    let restored = false;
    if (willRestore && restore(form.id)) { commit('release', form.id, SUMMARY.release(form.id) + '（#' + n + '）'); restored = true; }
    else if (willRestore) await I.github('POST', '/issues/' + n + '/comments', { body: MARK + '\nPutting the record page back automatically did not succeed. The operator does it by hand.' });
    await label(n, [], ['held']);
    if (record && tellsAuthors(form.kind)) await I.github('POST', '/issues/' + record.issue + '/comments', { body: NOTICE + '\nThe removal request in #' + n + ' was not upheld.' + (restored ? ' The record page is back.' : '') });
    /* The second request to take material offline found groundless: the account is told, before the exception applies to it. */
    const asked = (await I.github('GET', '/issues/' + n)) || {};
    if (form.kind && form.kind.hold && asked.user) {
      const mine = await I.allPages(I.github, '/issues?state=all&labels=removal&creator=' + encodeURIComponent(asked.user.login));
      const seen = {};
      for (const i of groundlessHolds(mine)) seen[i.number] = await comments(i.number);
      if (holdNoticeDue(mine, day, (k) => seen[k])) await I.github('POST', '/issues/' + n + '/comments', { body: holdNotice(asked.user.login) });
    }
    return;
  }
  if (decision !== 'upheld') throw new Error('unknown decision ' + decision);
  let done = false, emptied = [];
  if (form.kind && (form.kind.removes || ['pdf-copy', 'archive-consent'].includes(form.kind.slug))) {
    const action = { 'pdf-copy': 'remove-pdf', 'archive-consent': 'no-archive' }[form.kind.slug] || 'remove';
    try {
      /* Resumable (2026-11-15): what is done already is read from the record and the follow-up issues, and only the rest is done. */
      const left = action === 'remove' ? removalLeft(record, await followUpOpen(form.id)) : { remove: true };
      const before = action === 'remove' && !left.remove ? recordBefore(form.id) : record;
      if (left.remove) {
        const change = plan(action, record, day);
        if (change.skip || change.problems.length) throw new Error(change.skip || change.problems.join('; '));
        write(change);
        commit(action, form.id, SUMMARY[action](form.id) + '（#' + n + '、削除依頼を認めた）');
      }
      if (action === 'remove') {
        if (!before) throw new Error('the record before its removal is not in the history');
        emptied = await erase(before);
        if (left.followUp) await openFollowUp(form.id, emptied, day);
      }
      done = true;
    } catch (e) { console.error(action + ': ' + e.message); }
  }
  /* The note is posted only once the steps have succeeded, and only once; a step that failed says so, and the label added again resumes. */
  if (!done || !noted(said, decision)) await I.github('POST', '/issues/' + n + '/comments', { body: decisionNote({ id: form.id, decision, kind: form.kind, today: day, done, emptied }) });
  await label(n, [], ['held']);
}

/* A decision on a request sent by email has no removal issue. Its grounds go to the authors in their submission issue,
 * before that issue is emptied, so that GitHub sends them to the authors who follow it (DSA Article 17(4)). */
const CHALLENGE_EMAIL = 'The decision can be challenged within six months, free of charge, by email to the address on the operator\'s ORCID record. The operator reviews it; no automatic step does. A court, or an out-of-court dispute settlement body certified under Article 21 of the Digital Services Act, can also be asked.';
function emailDecision({ id, action, grounds, today }) {
  const what = { remove: 'The record ' + id + ' is removed, as the Takedown Policy sets out, and this issue is emptied afterwards.', 'remove-pdf': 'The PDF copies of ' + id + ' are taken off the site; the record links to the repository only.', 'no-archive': 'The record ' + id + ' is no longer saved to the Internet Archive.' }[action];
  return [NOTICE, '**Upheld** (' + today + '). A request about ' + id + ' sent by email was upheld.', what, 'Grounds: ' + grounds, 'No automatic step took part in this decision.', CHALLENGE_EMAIL].join('\n');
}

async function manual() {
  const id = process.env.ID, action = process.env.ACTION;
  if (!ID.test(id || '')) throw new Error('the id must look like 2026.0001');
  syncMain();
  const grounds = String(process.env.GROUNDS || '').trim();
  if (['remove', 'remove-pdf', 'no-archive'].includes(action) && !grounds) throw new Error('give the grounds of the decision, without personal data');
  const record = readRecord(id);
  /* A removal already made by a commit that names it (Sophaxis-Action: remove <id>), such as a pull request of the operator's, is
   * resumed as decide() resumes one (2026-11-23): the grounds go to the submission issue of the record as it was, the issues that
   * name it are emptied and closed, and the follow-up is opened, if it is not open yet. Nothing is written to the records again. */
  if (action === 'remove' && record && record.status === 'removed' && !isHeld(record)) {
    const left = removalLeft(record, await followUpOpen(id));
    const before = recordBefore(id);
    if (!before) throw new Error(id + ' is removed, but the record before its removal is not in the history');
    if (before.issue) await I.github('POST', '/issues/' + before.issue + '/comments', { body: emailDecision({ id, action, grounds, today: today() }) });
    const emptied = await erase(before);
    if (left.followUp) await openFollowUp(id, emptied, today());
    console.log('emptied: ' + emptied.map((x) => '#' + x).join(', '));
    return;
  }
  if (action === 'release') {
    if (!isHeld(record) || !restore(id)) throw new Error(id + ' is not offline under review');
    commit('release', id, SUMMARY.release(id));
    await I.github('POST', '/issues/' + record.issue + '/comments', { body: NOTICE + '\nThe removal request about ' + id + ' was not upheld. The record page is back.' });
    return;
  }
  const change = plan(action, record, today());
  if (change.skip || change.problems.length) throw new Error(change.skip || change.problems.join('; '));
  if (action !== 'hold' && record.issue) await I.github('POST', '/issues/' + record.issue + '/comments', { body: emailDecision({ id, action, grounds, today: today() }) });
  write(change);
  commit(action, id, SUMMARY[action](id) + '（運営者の手で）');
  if (action === 'hold') await I.github('POST', '/issues/' + record.issue + '/comments', { body: authorNotice({ id, kind: null, issue: null, held: true }) });
  if (action === 'remove') {
    const emptied = await erase(record);
    await openFollowUp(id, emptied, today());
    console.log('emptied: ' + emptied.map((x) => '#' + x).join(', '));
  }
}

/* Whether a follow-up issue of the removal of the id is open already. */
async function followUpOpen(id) {
  return (await I.allPages(I.github, '/issues?state=open&labels=follow-up')).some((i) => !i.pull_request && (followUpState(i.body) || {}).id === id);
}

/* The record as it was just before its removal, from the commit of the removal. */
function recordBefore(id) {
  const sha = git('log', '-1', '--format=%H', '--grep=^Sophaxis-Action: remove ' + id.replace('.', '\\.') + '$', '--', 'data/papers/' + id + '.json').trim();
  return sha ? JSON.parse(git('show', sha + '^:data/papers/' + id + '.json')) : null;
}

async function openFollowUp(id, issues, day) {
  const issue = await I.github('POST', '/issues', { title: '[Follow-up] ' + id + ' removed', body: followUpBody({ id, issues, today: day }), labels: ['follow-up'] });
  console.log('follow-up: #' + issue.number);
  return issue.number;
}

/* The daily step: tick what has become true, close what is done, and remind once a week of what is not. */
async function followUps() {
  const open = (await I.github('GET', '/issues?state=open&per_page=100&labels=follow-up')) || [];
  for (const i of open.filter((x) => !x.pull_request)) {
    const st = followUpState(i.body);
    if (!st) continue;
    const done = Object.assign({}, st.done, Object.fromEntries(Object.entries(tickedByHand(i.body)).filter(([, v]) => v)));
    if (!done.issues) {
      let gone = 0;
      for (const n of st.issues) {
        const r = await request('https://api.github.com/repos/' + process.env.GITHUB_REPOSITORY + '/issues/' + n, { headers: { Authorization: 'Bearer ' + process.env.GITHUB_TOKEN, Accept: 'application/vnd.github+json' } });
        if (r.status === 410 || r.status === 404) gone++;
      }
      done.issues = gone === st.issues.length;
    }
    if (!done.archive) {
      let none = 0;
      for (const a of archived(st.id)) {
        try {
          const r = await request(cdxUrl(a));
          const rows = r.ok ? JSON.parse((await r.text()) || '[]') : null;
          if (Array.isArray(rows) && rows.length <= 1) none++;
        } catch (e) { /* asked again tomorrow */ }
      }
      done.archive = none === archived(st.id).length;
    }
    const body = followUpBody({ id: st.id, issues: st.issues, today: st.today, done });
    if (body !== i.body) await I.github('PATCH', '/issues/' + i.number, { body });
    if (done.issues && done.archive && done.github) {
      await I.github('POST', '/issues/' + i.number + '/comments', { body: FOLLOW + '\nEverything left by hand is done. Closing.' });
      await I.github('PATCH', '/issues/' + i.number, { state: 'closed', state_reason: 'completed' });
      continue;
    }
    const last = (await comments(i.number)).filter((c) => c.body.startsWith(FOLLOW)).map((c) => c.created_at).concat([i.created_at]).sort().pop();
    if (Date.now() - Date.parse(last) >= FOLLOW_DAYS * 86400000) await I.github('POST', '/issues/' + i.number + '/comments', { body: followUpReminder() });
  }
}

async function remind() {
  syncMain();
  await sweep();
  const owner = SITE.operator.github;
  const day = today();
  const open = [];
  for (const l of ['removal', 'withdrawal']) open.push(...((await I.github('GET', '/issues?state=open&per_page=100&labels=' + l)) || []));
  for (const i of open) i.comments_list = await comments(i.number);
  for (const r of dueReminders(open, owner, day)) await I.github('POST', '/issues/' + r.number + '/comments', { body: reminder(r.due) });
  await followUps();
}

module.exports = { ackedId, sameAsAcked, CHANGED, noted, removalLeft, withRetry, TRIES, HOLD_FAILED, ACKED, namingIssues, overCap, holdsOn, unacknowledged, dayStart, AUTO_HOLD, PERSON, CLEAN_ENV, write, restore, restored, commit, parse, plan, ack, authorNotice, decisionNote, emptiedTitle, EMPTIED, CHALLENGE, CHALLENGE_EMAIL, emailDecision, DATA_REMEDY, withoutArchive, followUpBody, followUpState, followUpReminder, tickedByHand, archived, cdxUrl, FOLLOW, FOLLOW_DAYS, toHeld, toRemoved, dueReminders, reminder, dueDay, jstDay, addDays, isHeld, tellsAuthors, KINDS, MARK, REMIND, NOTICE, FIELDS, DAYS, groundlessHolds, holdExcluded, holdNoticeDue, holdNotice, HOLD_NOTICE, GROUNDLESS_LIMIT, ANSWERS_FROM, consentLines, withConsentLines, KEPT_HEAD };

if (require.main === module) {
  const run = { intake, decide, manual, remind }[process.env.MODE];
  if (!run) { console.error('MODE must be intake, decide, manual or remind'); process.exit(1); }
  run().catch((e) => { console.error(e.message); process.exit(1); });
}
