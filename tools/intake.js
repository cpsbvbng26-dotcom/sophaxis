#!/usr/bin/env node
/* Read a submission issue, look the DOI up, check who is submitting, and draft the record.
 *
 * In GitHub Actions (see .github/workflows/intake.yml):
 *   GITHUB_EVENT_PATH, GITHUB_TOKEN, GITHUB_REPOSITORY
 *   node tools/intake.js
 * The issue's number, author and text are read from the event file (GITHUB_EVENT_PATH), never from the environment:
 * GitHub Actions prints a step's environment in the run's log, and the log would keep the text after the issue is emptied
 * (Claude decided on 2026-11-13; docs/legal-audit-2026-11-12.md, 「2026-11-13：十五度目の見落とし」).
 *
 * By hand, without writing to GitHub:
 *   node tools/intake.js --dry-run --doi 10.48550/arXiv.2508.15126 --orcid 0000-0002-1825-0097 --login alice [--opened 2026-12-01]
 *
 * What it reads, and nothing else:
 *   - the public metadata of the DOI, from DataCite or Crossref, or from JaLC for Jxiv, and the day each DOI that it names
 *     as an earlier version of the work was registered;
 *   - the notices that Crossref records against the DOI (tools/notices.js);
 *   - the PDF of the latest version, where the repository lets a script fetch it, only to read its shape (tools/pdf_shape.js)
 *     and the advice of tools/pdf_advice.js (the licence printed on it, counts of contact details of others, the number of
 *     images, the repository's checksum), which shows counts and fixed words only;
 *   - the affiliations in the DOI metadata, for the same advice (a place where Sophaxis is not offered), shown as a count;
 *   - the name, the websites and the works of the public ORCID record given in the form;
 *   - from SITE.checkedFrom (the checked intake), for every person whose identity the check verifies, the countries of
 *     the public addresses and of the current employments and educations of their ORCID record, and the organisations of
 *     those affiliations (for a researcher who vouches) (tools/place.js). Since 2026-11-15, nothing from the GitHub profile.
 * Nothing from the ORCID record is written anywhere except the result of the checks: never a country or an organisation.
 *
 * The checks decide nothing. A moderator accepts or declines in the issue. Nothing here closes or locks an issue
 * (2026-11-15): a claim that fails is turned away by a label and a fixed comment, and the issue stays open for a person.
 */
'use strict';
const { request } = require('./ua.js');

const fs = require('fs');
const path = require('path');
const { validate, orcidOk, repoPrefix, repoName } = require('../build.js');
const { sourceFor, LIMITS, download, accept } = require('./fetch_pdf.js');
const { shapeOfFile, shapeNote } = require('./pdf_shape.js');
const A = require('./pdf_advice.js');
const P = require('./place.js');

const ROOT = path.join(__dirname, '..');
const SITE = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.json'), 'utf8'));
const MARK = '<!-- sophaxis-intake -->';
/* One User-Agent for every request Sophaxis makes, as the page for repositories promises: tools/ua.js sets it. */

/* ------------------------------------------------------------ the issue */

/* Pure: the key of the level chosen in the form ("drafting" for its label), or null. The labels live in site.json. */
function extentKey(label) {
  const t = String(label || '').trim();
  return Object.keys(SITE.llmExtents).find((k) => SITE.llmExtents[k] === t) || null;
}
const MODEL_NAMES = /\b(claude|chatgpt|gpt-?\d|gemini|llama|copilot|deepseek|mistral|midjourney|dall-e|stable diffusion|firefly|language model)\b/i;

const FIELDS = {
  'DOI of the deposited preprint': 'doi',
  'Your ORCID iD': 'orcid',
  'Existing Sophaxis id (only for a new version)': 'update',
  'What changed in this version (optional, only for a new version)': 'changes',
  'DOI of the published version (only if a journal has published the work)': 'published',
  'Was the published version peer-reviewed?': 'peer',
  'Category': 'category',
  'Other categories (optional)': 'others',
  'Abstract (only if the DOI metadata has none)': 'abstract',
  'Use of language models and other generative models': 'llm',
  'Extent of use of generative models': 'llm_extent',
  'Confirmations': 'confirm',
  'Consent and agreement': 'consent',
  'Saving to the Internet Archive (optional)': 'archive',
  'Where the authors live': 'residence',
  'Funding': 'funding',
  'Competing interests': 'competing_interests',
  'Human participants and research ethics': 'ethics',
  'Data and code (optional)': 'data',
  'Language of the second abstract (optional)': 'abstract_other_lang',
  'Abstract in a second language (optional)': 'abstract_other',
  'Summary in plain words (optional)': 'lay_summary',
  'Subfield (optional)': 'subfield',
  /* The Japanese form (submission-ja.yml): the same fields under Japanese labels, with the same English options. */
  '預けたプレプリントの DOI': 'doi',
  'あなたの ORCID iD': 'orcid',
  'すでにある Sophaxis の番号（新しい版のときだけ）': 'update',
  'この版で変えたこと（任意、新しい版のときだけ）': 'changes',
  '出版された版の DOI（学術誌が出版した場合だけ）': 'published',
  '出版された版は査読を受けましたか？': 'peer',
  '分野': 'category',
  'ほかの分野（任意）': 'others',
  '下位の分野（任意）': 'subfield',
  '要旨（DOI のメタデータに無いときだけ）': 'abstract',
  '二つ目の要旨の言語（任意）': 'abstract_other_lang',
  '二つ目の言語の要旨（任意）': 'abstract_other',
  '平易な要約（任意）': 'lay_summary',
  '言語モデルとその他の生成モデルの使用': 'llm',
  '生成モデルを使った程度': 'llm_extent',
  '確認': 'confirm',
  '同意': 'consent',
  'Internet Archive への保存（任意）': 'archive',
  '著者の住んでいる場所': 'residence',
  '資金': 'funding',
  '利益相反': 'competing_interests',
  '人を対象とする研究と研究倫理': 'ethics',
  'データとコード（任意）': 'data',
};
/* The longest summary in plain words, in characters. */
const LAY_MAX = 600;
/* The longest note on what changed in a new version, in characters: the same number that build.js holds a record to. */
const CHANGES_MAX = require('../build.js').VERSION_NOTE_MAX;
/* Pure: the note on what changed, as one line, when the form gives one for a new version; otherwise null. It is kept as written,
 * not passed through plain(), which would take "a<b … c>d" for markup: the record page escapes it. Control characters become spaces. */
const changesNote = (form) => (form.update && String(form.changes || '').trim() ? String(form.changes).replace(/[\u0000-\u001f\u007f\s]+/g, ' ').trim() : null);
/* Its length in characters (code points), as the form and the policy count them. */
const noteLength = (s) => [...String(s)].length;

/* The statements asked from SITE.statementsFrom (Submission Policy), each with the label of its row in the check. Data and code are optional. */
const STATEMENTS = [
  ['funding', 'A statement on funding is given'],
  ['competing_interests', 'A statement on competing interests is given'],
  ['ethics', 'A statement on human participants and research ethics is given'],
];
const STATEMENT_MIN = 4;

/* Pure: the subfield chosen in the form, as its key, when it is one of site.json and belongs to the chosen category; null if none
 * was chosen; false if one was chosen that does not fit. */
function subfieldOf(form) {
  const t = String(form.subfield || '').trim();
  if (!t) return null;
  const i = t.indexOf(': ');
  const cat = Object.keys(SITE.categories).find((k) => SITE.categories[k] === t.slice(0, i));
  const subs = (SITE.subfields || {})[cat] || {};
  const key = Object.keys(subs).find((k) => subs[k] === t.slice(i + 2));
  return cat && key && cat === form.category ? key : false;
}

/* Pure: the second abstract of the form, { lang, text }, when its language is a two- or three-letter code and its text is given. */
function otherAbstract(form) {
  const lang = String(form.abstract_other_lang || '').trim().toLowerCase();
  const text = String(form.abstract_other || '').trim();
  return /^[a-z]{2,3}$/.test(lang) && text ? { lang, text: plain(text) } : null;
}

/* GitHub renders an issue form as "### Label" followed by the answer. */
function parseIssue(body, fields = FIELDS) {
  const out = {};
  const parts = String(body || '').replace(/\r\n/g, '\n').split(/^### /m).slice(1);
  for (const part of parts) {
    const nl = part.indexOf('\n');
    const label = (nl < 0 ? part : part.slice(0, nl)).trim();
    const value = (nl < 0 ? '' : part.slice(nl + 1)).trim();
    if (fields[label]) out[fields[label]] = value === '_No response_' ? '' : value;
  }
  if (out.doi) out.doi = out.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').replace(/^doi:\s*/i, '').trim();
  if (out.published) out.published = out.published.replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').replace(/^doi:\s*/i, '').trim();
  if (out.orcid) out.orcid = (out.orcid.match(/\d{4}-\d{4}-\d{4}-\d{3}[\dX]/) || [''])[0];
  const slugOf = (label) => Object.keys(SITE.categories).find((k) => SITE.categories[k] === label.trim());
  out.category = slugOf(out.category || '') || '';
  out.others = [...new Set(String(out.others || '').split(/,\s*/).map(slugOf).filter((s) => s && s !== out.category))];
  return out;
}

/* Keywords from the metadata, without the broad classification schemes that say nothing about the work. */
function keywordsOf(list) {
  const seen = new Set();
  const out = [];
  for (const k of list) {
    const t = plain(k).replace(/^FOS:\s*/i, '').trim();
    if (!t || t.length > 80 || seen.has(t.toLowerCase())) continue;
    seen.add(t.toLowerCase());
    out.push(t);
  }
  return out.slice(0, 12);
}

/* ------------------------------------------------------------ text */

/* Metadata arrives with tags, and sometimes with tags escaped twice (Figshare).
 * Only well-formed tags are removed, so a decoded "δ < 1/φ" survives. */
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const TAG = /<\/?([a-zA-Z][a-zA-Z0-9:-]*)(\s[^<>]*)?\/?>/g;
const INLINE = /^(em|i|b|strong|sup|sub|span|a|u|mml:\w+|jats:(italic|bold|sup|sub))$/i;
const untag = (t) => t.replace(TAG, (m, name) => (INLINE.test(name) ? '' : ' '));
function plain(s) {
  let t = String(s || '');
  for (let i = 0; i < 2; i++) {
    t = untag(t).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
      if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
      return ENTITIES[e.toLowerCase()] !== undefined ? ENTITIES[e.toLowerCase()] : m;
    });
  }
  return untag(t).replace(/\s+/g, ' ').trim();
}

const orcidOf = (s) => (String(s || '').match(/\d{4}-\d{4}-\d{4}-\d{3}[\dX]/) || [null])[0];
const iso = (parts) => (parts && parts.length === 3 ? parts.map((n, i) => String(n).padStart(i ? 2 : 4, '0')).join('-') : null);

/* Map a licence URL or SPDX id to an accepted licence, or null. */
function licenceOf(s) {
  const t = String(s || '').toLowerCase();
  if (/^cc-by-4\.0$/.test(t) || /creativecommons\.org\/licenses\/by\/4\.0/.test(t)) return 'CC-BY-4.0';
  if (/^cc-by-sa-4\.0$/.test(t) || /creativecommons\.org\/licenses\/by-sa\/4\.0/.test(t)) return 'CC-BY-SA-4.0';
  if (/^cc0-1\.0$/.test(t) || /creativecommons\.org\/publicdomain\/zero\/1\.0/.test(t)) return 'CC0-1.0';
  return null;
}

/* The language of a work as ISO 639-3, from the two-letter code (or a tag such as en-US) that DOI metadata gives.
 * Only the codes below are mapped; any other is left out, for the moderator to add. */
const ISO3 = { en: 'eng', ja: 'jpn', de: 'deu', fr: 'fra', es: 'spa', it: 'ita', pt: 'por', zh: 'zho', ru: 'rus', ko: 'kor', nl: 'nld', la: 'lat', el: 'ell', pl: 'pol', sv: 'swe' };
function iso3(s) {
  const t = String(s || '').trim().toLowerCase().split(/[-_]/)[0];
  if (/^[a-z]{3}$/.test(t) && Object.values(ISO3).includes(t)) return t;
  return ISO3[t] || null;
}

/* ------------------------------------------------------------ metadata */

function fromDataCite(json) {
  const a = json.data.attributes;
  const abstracts = (a.descriptions || []).filter((d) => d.descriptionType === 'Abstract');
  const abs = abstracts.find((d) => !d.lang || /^en/i.test(d.lang)) || abstracts[0];
  const dated = (type) => (a.dates || []).find((d) => d.dateType === type && /^\d{4}-\d{2}-\d{2}/.test(d.date));
  const date = (dated('Issued') || dated('Available') || dated('Submitted') || dated('Created') || {}).date;
  return {
    agency: 'DataCite',
    doi: a.doi,
    title: plain(((a.titles || []).find((t) => !t.titleType) || {}).title),
    authors: (a.creators || []).map((c) => ({
      name: plain(c.givenName && c.familyName ? c.givenName + ' ' + c.familyName : c.name),
      given: c.givenName || '',
      family: c.familyName || '',
      orcid: orcidOf(((c.nameIdentifiers || []).find((n) => /orcid/i.test(n.nameIdentifierScheme || '')) || {}).nameIdentifier),
    })),
    licences: (a.rightsList || []).map((r) => licenceOf(r.rightsIdentifier) || licenceOf(r.rightsUri)).filter(Boolean),
    abstract: abs ? plain(abs.description) : '',
    date: date ? date.slice(0, 10) : null,
    keywords: keywordsOf((a.subjects || []).filter((s) => !/fields of science|anzsrc|oecd/i.test(s.subjectScheme || '') && !/^FOS:/i.test(s.subject || '')).map((s) => s.subject)),
    language: iso3(a.language),
  };
}

function fromCrossref(json) {
  const m = json.message;
  const full = (k) => (m[k] && m[k]['date-parts'] ? iso(m[k]['date-parts'][0]) : null);
  return {
    agency: 'Crossref',
    type: m.type || '',
    doi: m.DOI,
    title: plain((m.title || [])[0]),
    authors: (m.author || []).map((c) => ({
      name: plain([c.given, c.family].filter(Boolean).join(' ') || c.name),
      given: c.given || '',
      family: c.family || '',
      orcid: orcidOf(c.ORCID),
    })),
    licences: (m.license || []).map((l) => licenceOf(l.URL)).filter(Boolean),
    abstract: plain(m.abstract),
    date: full('posted') || full('published') || full('issued') || full('created'),
    keywords: keywordsOf(m.subject || []),
    language: iso3(m.language),
  };
}

/* JaLC registers the DOIs of Jxiv. Its records carry titles, names and abstracts in Japanese and English;
 * the English one is taken where there is one, since the site is in English. */
function fromJaLC(json) {
  const d = json.data;
  const en = (list) => (list || []).find((x) => x.lang === 'en') || (list || [])[0] || {};
  const t = en(d.title_list);
  const pd = d.publication_date || {};
  const date = pd.publication_year && pd.publication_month && pd.publication_day
    ? [pd.publication_year, pd.publication_month, pd.publication_day].map((x, i) => String(x).padStart(i ? 2 : 4, '0')).join('-') : null;
  /* The first English subject is the field of the server's own classification, not a keyword of the work. */
  const subjects = (d.subject_list || []).filter((x) => x.lang === 'en').map((x) => x.subject).slice(1);
  return {
    agency: 'JaLC',
    type: d.resource_type || '',
    doi: d.doi,
    title: plain([t.title, t.subtitle].filter(Boolean).join(': ')),
    authors: (d.creator_list || []).filter((c) => c.type === 'person').map((c) => {
      const n = en(c.names);
      return {
        name: plain([n.first_name, n.last_name].filter(Boolean).join(' ')),
        given: n.first_name || '',
        family: n.last_name || '',
        orcid: orcidOf(((c.researcher_id_list || []).find((r) => r.type === 'ORCID') || {}).id_code),
      };
    }),
    licences: (d.rights_list || []).map((r) => licenceOf(r.uri) || licenceOf(r.rights)).filter(Boolean),
    abstract: plain(en((d.description_list || []).filter((x) => x.type === 'Abstract')).description),
    date,
    keywords: keywordsOf(subjects),
  };
}

/* ------------------------------------------------------------ the age of the DOI (Submission Policy) */

/* From SITE.doiAgeFrom, a new work is listed only if SITE.doiAgeMonths months have passed, on the day its submission issue is
 * opened, since the first DOI of the work was registered. The policies give their dates in Japan time. */
const DOI_AGE_LABEL = 'Six months have passed since the first DOI of the work was registered';
const JST = 9 * 3600 * 1000;
function jstDay(t) {
  const ms = Date.parse(t);
  return Number.isNaN(ms) ? null : new Date(ms + JST).toISOString().slice(0, 10);
}

/* Pure: the day n months after a day, on the same day of the month, or on the last day of a shorter month. */
function addMonths(day, n) {
  const [y, m, d] = String(day).split('-').map(Number);
  const first = new Date(Date.UTC(y, m - 1 + n, 1));
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  first.setUTCDate(Math.min(d, last));
  return first.toISOString().slice(0, 10);
}

/* Pure: the day the agency first registered the DOI, in Japan time, or null. DataCite records it as "registered",
 * Crossref as "created". JaLC gives no such day in what Sophaxis reads, so a Jxiv DOI is checked by hand. */
function registeredOf(raw) {
  if (raw && raw.data && raw.data.attributes) return raw.data.attributes.registered ? jstDay(raw.data.attributes.registered) : null;
  if (raw && raw.message) return raw.message.created && raw.message.created['date-time'] ? jstDay(raw.message.created['date-time']) : null;
  return null;
}

/* Pure: the DOIs that the metadata names as the DOI of all versions of the work, or as an earlier version of it. */
const EARLIER_DATACITE = new Set(['IsVersionOf', 'IsNewVersionOf']);
const EARLIER_CROSSREF = ['is-version-of', 'replaces'];
const bareDoi = (d) => String(d).trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').toLowerCase();
function earlierDois(raw) {
  if (raw && raw.data && raw.data.attributes) {
    return (raw.data.attributes.relatedIdentifiers || [])
      .filter((r) => EARLIER_DATACITE.has(r.relationType) && /^doi$/i.test(r.relatedIdentifierType || '')).map((r) => bareDoi(r.relatedIdentifier));
  }
  if (raw && raw.message && raw.message.relation) {
    return EARLIER_CROSSREF.flatMap((k) => raw.message.relation[k] || []).filter((r) => r['id-type'] === 'doi').map((r) => bareDoi(r.id));
  }
  return [];
}

/* The first DOI of the work: the one registered earliest among the DOI given and the DOIs that the metadata names as
 * earlier, followed through at most ten DOIs. Figshare numbers its versions, so its first version is always looked at.
 * The age is counted only for a new work, and from SITE.entrance.from a new work from Figshare is not accepted; the Figshare
 * step stays for an issue opened before that day, which is judged under the rules it was opened under (Submission Policy),
 * until the last such issue reaches the end of its SITE.checkedDays days. Null when no registration day can be read. */
async function firstDoi(doi, raw, look = lookUp) {
  const days = new Map();
  const queue = [[bareDoi(doi), raw]];
  const fig = /^(10\.6084\/m9\.figshare\.\d+)(\.v\d+)?$/i.exec(bareDoi(doi));
  if (fig) queue.push([fig[1] + '.v1', null]);
  while (queue.length && days.size < 10) {
    const [d, given] = queue.shift();
    if (days.has(d)) continue;
    const r = given || (await look(d)).raw || null;
    days.set(d, registeredOf(r));
    for (const e of earlierDois(r)) if (!days.has(e)) queue.push([e, null]);
  }
  return earliestOf(days);
}

/* Pure: the DOI with the earliest registration day, as { doi, day }, or null. */
function earliestOf(days) {
  let best = null;
  for (const [doi, day] of days) if (day && (!best || day < best.day)) best = { doi, day };
  return best;
}

/* Pure: the row of the check. The day the issue was opened must be on or after the day the months end. */
function doiAgeCheck(first, opened, months = SITE.doiAgeMonths, label = DOI_AGE_LABEL) {
  if (!first) return [label, false, 'no registration day could be read from the DOI metadata; the operator checks it by hand'];
  const due = addMonths(first.day, months);
  return [label, opened >= due, first.doi + ' was registered on ' + first.day + '; a submission can be opened from ' + due
    + (opened >= due ? '' : ', as a new issue')];
}

/* ------------------------------------------------------------ the higher barriers (Submission Policy) */

/* Sophaxis is run by one individual, so its barriers to participation are deliberately set extremely high (the owner decided
 * this on 2026-11-19). From SITE.barriers.from, for a new work whose issue is opened on or after that day, and never for a new
 * version of a listed work: twelve months since the first DOI; an abstract of at least SITE.barriers.abstractChars characters in
 * the DOI metadata; no author with a new work listed in the SITE.barriers.gapDays days before the issue was opened, or since; and
 * two researchers who vouch, each with at least SITE.barriers.voucherWorks journal articles, book chapters or books, even for an
 * author of a listed work. Each is checked against public records that the intake already reads (the DOI metadata, the public
 * ORCID records and the records of Sophaxis); none asks for more personal data, and the operator's own submissions meet them too.
 * The earlier rules stay as they were for an issue opened before that day. */
const HB = SITE.barriers;
const highFrom = (opened) => !!opened && String(opened).slice(0, 10) >= HB.from;
const DOI_AGE_LABEL_HIGH = HB.doiAgeMonths + ' months have passed since the first DOI of the work was registered';
const ABSTRACT_LABEL = 'The DOI metadata has an abstract of at least ' + HB.abstractChars + ' characters';
const GAP_LABEL = 'No author of the work has had a new work listed in the ' + HB.gapDays + ' days before this issue was opened, or since';

/* Pure: the row of the abstract. Only the abstract of the DOI metadata counts; one written in the form does not. Characters are
 * counted as Unicode code points, so that a text in any script is counted alike. */
function abstractCheck(abstract, min = HB.abstractChars) {
  const n = [...String(abstract || '')].length;
  return [ABSTRACT_LABEL, n >= min, n ? n + ' characters in the DOI metadata' : 'the DOI metadata has no abstract; an abstract in the form does not count'];
}

/* Pure: the row of the time between works. The authors are those whom the DOI metadata names by ORCID iD, and the submitter.
 * A record counts when one of them is among its authors and it was listed on or after the day `days` days before the issue was
 * opened; a withdrawn record counts too, since it was listed. The detail names the records and the first day a new issue can be opened. */
const dayShift = (day, n) => new Date(Date.parse(day + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
function gapCheck(authors, submitter, records, opened, days = HB.gapDays) {
  const ids = new Set((authors || []).map((a) => a.orcid).filter(Boolean).concat(submitter ? [submitter] : []));
  const since = dayShift(opened, -days);
  const recent = (records || []).filter((p) => p.listed && p.listed >= since && (p.authors || []).some((a) => a.orcid && ids.has(a.orcid)));
  if (!recent.length) return [GAP_LABEL, true, 'none listed since ' + since];
  const last = recent.map((p) => p.listed).sort().pop();
  return [GAP_LABEL, false, 'an author of ' + recent.map((p) => p.id).sort().join(', ') + ', listed on or after ' + since + '; a new issue can be opened from ' + dayShift(last, days + 1)];
}

/* ------------------------------------------------------------ ORCID */

/* The public name and links of an ORCID record, read from the two sections that hold them, so that the email addresses and
 * the country in the full person section are never received. Null if either cannot be read. */
async function orcidPersonJson(orcid) {
  const d = await getJson('https://pub.orcid.org/v3.0/' + orcid + '/personal-details');
  const u = await getJson('https://pub.orcid.org/v3.0/' + orcid + '/researcher-urls');
  return d && u ? { name: d.name, 'researcher-urls': u } : null;
}

function orcidPerson(json) {
  const n = json.name || {};
  const v = (x) => (x && x.value) || '';
  return {
    given: v(n['given-names']),
    family: v(n['family-name']),
    urls: ((json['researcher-urls'] || {})['researcher-url'] || []).map((u) => v(u.url)),
  };
}

function orcidDois(json) {
  const out = new Set();
  (json.group || []).forEach((g) => ((g['external-ids'] || {})['external-id'] || []).forEach((x) => {
    if (x['external-id-type'] === 'doi') out.add(String(x['external-id-value']).toLowerCase());
  }));
  return out;
}

/* The ORCID record must link exactly https://github.com/<login>. */
function linksGithub(urls, login) {
  return urls.some((u) => {
    let url;
    try { url = new URL(u); } catch { return false; }
    if (!/^https?:$/.test(url.protocol) || !/^(www\.)?github\.com$/i.test(url.hostname)) return false;
    const seg = url.pathname.split('/').filter(Boolean);
    return seg.length === 1 && seg[0].toLowerCase() === String(login).toLowerCase();
  });
}

const tokens = (s) => new Set(String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z0-9\u3040-\u30ff\u4e00-\u9fff]+/).filter(Boolean));
function sameName(person, author) {
  if (!person.family || !person.given) return false;
  const have = tokens(author.name + ' ' + author.given + ' ' + author.family);
  const fam = [...tokens(person.family)];
  const giv = [...tokens(person.given)];
  return fam.length > 0 && giv.length > 0 && fam.every((t) => have.has(t)) && have.has(giv[0]);
}

/* ------------------------------------------------------------ the checks */

/* Pure: everything fetched is passed in. Returns { ok, checks: [[label, pass, detail]] }. */
/* The record that already lists a DOI, if any. A concept DOI matches its versions (Figshare .v1, .v2 …). */
function listedAs(doi, listed) {
  const d = String(doi || '').toLowerCase();
  for (const [known, id] of listed || []) if (known === d || known.startsWith(d + '.v') || d.startsWith(known + '.v')) return id;
  return null;
}

function listedDois(paperDir) {
  const out = new Map();
  if (!fs.existsSync(paperDir)) return out;
  fs.readdirSync(paperDir).filter((f) => f.endsWith('.json')).forEach((f) => {
    const p = JSON.parse(fs.readFileSync(path.join(paperDir, f), 'utf8'));
    (p.versions || []).forEach((v) => out.set(String(v.doi).toLowerCase(), p.id));
  });
  return out;
}

/* Every box that the submission forms require, group by group, in the order of the forms, in English and in Japanese,
 * read from the forms themselves (.github/ISSUE_TEMPLATE/submission.yml and submission-ja.yml), so that a box added to a
 * form is enforced at once. The Submission Policy lists the same boxes under "What the submitter confirms", and
 * verification/check.js holds the three together. A submission is refused unless every box of a group is ticked: the
 * confirmations always, the consent and agreement from SITE.consentFrom, and where the authors live from SITE.residenceFrom,
 * or as soon as any box of that group is ticked. The box on the Internet Archive is optional and is not read here. */
const FORMS = ['submission.yml', 'submission-ja.yml'];
/* Pure: the labels of every checkbox group of a form, { id: [label, ...] }, as the form gives them. */
function formBoxes(text) {
  const out = {};
  for (const part of String(text || '').replace(/\r\n/g, '\n').split(/^  - type: /m).slice(1)) {
    if (!part.startsWith('checkboxes\n')) continue;
    const id = (/^    id: (\w+)$/m.exec(part) || [])[1];
    if (id) out[id] = [...part.matchAll(/^        - label: (?:"((?:[^"\\]|\\.)*)"|(.+))$/gm)].map((m) => (m[1] !== undefined ? m[1].replace(/\\(.)/g, '$1') : m[2].trim()));
  }
  return out;
}
/* The day from which each group is required; the confirmations are required by the form itself, from the start. */
const BOXES_FROM = { confirm: null, consent: 'consentFrom', residence: 'residenceFrom' };
/* Each required box as [English, Japanese]: the two forms have the same boxes in the same order. */
const BOXES = (() => {
  const [en, ja] = FORMS.map((f) => formBoxes(fs.readFileSync(path.join(ROOT, '.github', 'ISSUE_TEMPLATE', f), 'utf8')));
  return Object.fromEntries(Object.keys(BOXES_FROM).map((g) => [g, (en[g] || []).map((l, i) => [l, (ja[g] || [])[i]])]));
})();
/* The number of boxes in the "Consent and agreement" part of the submission form. */
const CONSENTS = BOXES.consent.length;
/* Pure: the labels ticked in one group of a form, as GitHub writes them: "- [X] label". */
const tickedIn = (text) => [...String(text || '').replace(/\r\n/g, '\n').matchAll(/^- \[[xX]\] (.+)$/gm)].map((m) => m[1].trim());
/* Pure: the boxes of a group that are not ticked, by their number in the group (from 1); a box counts in either language. */
const unticked = (group, text) => { const t = new Set(tickedIn(text)); return BOXES[group].map((b, i) => (t.has(b[0]) || t.has(b[1]) ? 0 : i + 1)).filter(Boolean); };
/* Pure: a group with every box ticked, as GitHub writes it, in English (0) or Japanese (1). */
const allTicked = (group, lang = 0) => BOXES[group].map((b) => '- [X] ' + b[lang]).join('\n');
/* The label of the check row of each group. */
const BOX_LABELS = {
  confirm: 'Every confirmation is ticked',
  consent: 'Consent, agreement to the policies and age are confirmed',
  residence: 'No author lives in a place where Sophaxis is not offered',
};

/* The entrance (Submission Policy, "The entrance from 2026-12-07"). From SITE.entrance.from, counted on the day the issue was opened
 * in Japan time, a new work is accepted only from SITE.entrance.repositories, and a new version of a listed work only from the
 * repository where that work is listed (the repository of any of its listed versions). An issue opened before that day is judged
 * under every repository of SITE.repositories, as before. The owner asked on 2026-11-23; Claude decided the details. */
const REPOSITORY_LABEL = 'The DOI is in an accepted repository';
const ENTRANCE = SITE.entrance;
const or = (xs) => (xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' or ' + xs[xs.length - 1]);
/* Pure: the row of the check. `listed` maps each listed DOI to its Sophaxis id (listedDois). */
function repositoryCheck(doi, opened, update, listed) {
  const pre = repoPrefix(doi || '');
  const name = pre ? SITE.repositories[pre] : null;
  const after = !!opened && String(opened).slice(0, 10) >= ENTRANCE.from;
  if (!name) return [REPOSITORY_LABEL, false, 'accepted: ' + (after ? or(ENTRANCE.repositories) + ' for a new work' : [...new Set(Object.values(SITE.repositories))].join(', '))];
  if (!after) return [REPOSITORY_LABEL, true, name];
  if (update) {
    const home = [...new Set([...(listed || new Map())].filter(([, id]) => id === update).map(([d]) => repoName(d)).filter(Boolean))];
    return home.includes(name) ? [REPOSITORY_LABEL, true, name + ', where the listed work is']
      : [REPOSITORY_LABEL, false, name + '; from ' + ENTRANCE.from + ', a new version comes from the repository where the work is listed' + (home.length ? ' (' + home.join(', ') + ')' : '')];
  }
  return ENTRANCE.repositories.includes(name) ? [REPOSITORY_LABEL, true, name]
    : [REPOSITORY_LABEL, false, name + '; from ' + ENTRANCE.from + ', a new work is accepted only from ' + or(ENTRANCE.repositories) + '; deposit it there too, and give the DOI from there'];
}

function check({ form, login, meta, person, works, listed, pub, today, age, notices, checked = false, records = null }) {
  const checks = [];
  const add = (label, pass, detail) => checks.push([label, !!pass, detail || '']);
  /* The day the issue was opened, in Japan time; without one, today in Japan time. */
  const opened = (age && age.opened) || String(today || new Date(Date.now() + JST).toISOString()).slice(0, 10);
  checks.push(repositoryCheck(form.doi, opened, form.update, listed));
  add('The ORCID iD is valid', form.orcid && orcidOk(form.orcid));
  add('A category is chosen', form.category);
  if (String(form.subfield || '').trim()) add('The subfield belongs to the chosen category', subfieldOf(form), form.subfield);
  if (changesNote(form) !== null) add('The note on what changed has at most ' + CHANGES_MAX + ' characters', noteLength(changesNote(form)) <= CHANGES_MAX, noteLength(changesNote(form)) + ' characters');
  if (String(form.lay_summary || '').trim()) add('The summary in plain words has at most ' + LAY_MAX + ' characters', plain(form.lay_summary).length <= LAY_MAX, plain(form.lay_summary).length + ' characters');
  const already = listedAs(form.doi, listed);
  if (form.update) add('The record to update exists and lists this work', already === form.update || (already === null && listed && [...listed.values()].includes(form.update)), form.update);
  else add('The work is not listed yet', !already, already ? 'already listed as ' + already + '; give that id to add a new version' : '');
  if (form.published && pub === undefined) add('The published version is given as a DOI', /^10\.\d{4,9}\/\S+$/.test(form.published), form.published);
  add('The statement on generative models is given', (form.llm || '').trim().length >= 20);
  /* The extent, one of four levels, is asked from SITE.llmExtentFrom. "None" cannot stand beside a statement that names a model. */
  {
    const key = extentKey(form.llm_extent);
    if (key || String(today || new Date().toISOString()).slice(0, 10) >= SITE.llmExtentFrom) add('The extent of use of generative models is chosen', !!key, key || '');
    if (key === 'none') add('The extent "None" agrees with the statement', !MODEL_NAMES.test(form.llm || ''));
  }
  /* Every required box of the form, group by group (BOXES): the confirmations always; the consent to publication and to the
   * services outside Japan, the agreement to each policy and the age from SITE.consentFrom; where the authors live from
   * SITE.residenceFrom (SITE.notOffered). A group is also checked as soon as any of its boxes is ticked. */
  for (const group of Object.keys(BOXES)) {
    const from = BOXES_FROM[group] && SITE[BOXES_FROM[group]];
    const missing = unticked(group, form[group]);
    if (!from || tickedIn(form[group]).length || String(today || new Date().toISOString()).slice(0, 10) >= from) {
      add(BOX_LABELS[group], missing.length === 0 && BOXES[group].length > 0, missing.length ? (BOXES[group].length - missing.length) + ' of ' + BOXES[group].length + '; not ticked: ' + missing.join(', ') : BOXES[group].length + ' of ' + BOXES[group].length);
    }
  }
  /* From SITE.statementsFrom, counted on the day the issue was opened: funding, competing interests, and human participants and research ethics. */
  {
    const opened = (age && age.opened) || String(today || new Date().toISOString()).slice(0, 10);
    for (const [k, label] of STATEMENTS) {
      const given = String(form[k] || '').trim();
      if (given || opened >= SITE.statementsFrom) add(label, given.length >= STATEMENT_MIN, given ? '' : 'the field is empty');
    }
  }
  if (!meta) { add('The DOI metadata could be read', false); return { ok: false, checks }; }
  add('The DOI metadata could be read', true, meta.agency);
  /* A published version given at submission gets the same checks as one reported later (tools/published.js). */
  if (form.published && pub !== undefined) {
    checks.push(...require('./published.js').checkPublished({ versions: [{ doi: meta.doi || form.doi }], authors: meta.authors }, form.published, pub));
  }
  add('The DOI is for a work, not for a review of one', meta.type !== 'peer-review', meta.type || '');
  /* From SITE.doiAgeFrom, counted on the day the issue was opened. A new version of a listed work is not counted again. */
  /* From SITE.barriers.from, twelve months in place of six (the higher barriers). */
  const high = !form.update && !!age && highFrom(age.opened);
  if (!form.update && age && age.opened >= SITE.doiAgeFrom) checks.push(high ? doiAgeCheck(age.first, age.opened, HB.doiAgeMonths, DOI_AGE_LABEL_HIGH) : doiAgeCheck(age.first, age.opened));
  /* From SITE.noticesFrom: no retraction, withdrawal or removal, and no expression of concern without the operator (tools/notices.js). */
  if (age && age.opened >= SITE.noticesFrom) checks.push(require('./notices.js').noticeCheck(notices));
  /* Every licence entry must be the same accepted licence: Crossref may give one per version (vor, am, tdm), and a CC BY entry
   * beside a non-free one does not allow a copy. Mixed entries go to the operator. */
  const kinds = [...new Set(meta.licences)];
  const lic = kinds.length === 1 && SITE.licenses[kinds[0]] ? kinds[0] : null;
  add('The work carries an accepted licence', lic, lic ? SITE.licenses[lic] : kinds.length > 1 ? 'more than one licence in the metadata (' + kinds.join(', ') + '); the operator decides' : 'none of CC BY 4.0, CC BY-SA 4.0 or CC0 1.0 in the metadata');
  add('The DOI metadata has a title and a date', meta.title && meta.date);
  add('There is an abstract', meta.abstract || (form.abstract || '').trim(), meta.abstract ? 'from the DOI metadata' : 'from the form');
  /* From SITE.barriers.from: the abstract of the DOI metadata, of at least the length set, and the time between works. */
  if (high) checks.push(abstractCheck(meta.abstract));
  if (high) checks.push(gapCheck(meta.authors, form.orcid, records || [], age.opened));
  if (!person) { add('The ORCID record could be read', false); return { ok: false, checks }; }
  add('The ORCID record links this GitHub account', linksGithub(person.urls, login), 'https://github.com/' + login);
  const m = authorOf(meta, form.doi, form.orcid, person, works, checked);
  add('The ORCID iD belongs to an author of the work', m.author,
    m.how === 'id' ? 'the DOI metadata lists this ORCID iD' : m.how === 'name' ? 'the ORCID record lists this DOI and its name matches an author'
      : checked ? 'the DOI metadata does not list this ORCID iD for an author; from ' + SITE.checkedFrom + ', only the DOI metadata connects them' : 'neither the DOI metadata nor the ORCID record connects them');
  return { ok: checks.every((c) => c[1]), checks, author: m.author, licence: lic };
}

/* Pure: the author of the work that an ORCID record is, if any. Either the DOI metadata lists the ORCID iD,
 * or the ORCID record lists the DOI and its name matches an author. With byIdOnly (the checked intake, from
 * SITE.checkedFrom), only the first: the DOI metadata is a source that the claimant does not write at the moment of
 * claiming, while an ORCID record can list any DOI on the spot. */
function authorOf(meta, doi0, orcid, person, works, byIdOnly = false) {
  const byId = meta.authors.find((a) => a.orcid && a.orcid === orcid);
  if (byId) return { author: byId, how: 'id' };
  if (byIdOnly) return { author: null, how: null };
  const doi = String(meta.doi || doi0).toLowerCase();
  const claimed = works && [...works].some((w) => w === doi || w.startsWith(doi + '.v'));
  const byName = claimed && person && meta.authors.find((a) => sameName(person, a));
  return byName ? { author: byName, how: 'name' } : { author: null, how: null };
}

/* ------------------------------------------------------------ the other authors (Submission Policy) */

/* From this day, a work with more than one author is listed only after every other author confirms their own agreement. */
const COAUTHORS_FROM = '2026-11-21';
const AGREE = 'I agree to the listing of this work on Sophaxis.';
/* Until 2026-11-30, the Submission Policy said that from SITE.checkedFrom (2026-12-01) a co-author would confirm with longer words
 * that also carried a consent to the review by three language models. Since 2026-11-30 nothing written by others is given to a
 * language model (tools/words.js), so AGREE stays the words; a comment with the longer words, PAST_AGREE_CHECKED, still counts as
 * the confirmation, and the consent in it is not used. The owner asked on 2026-11-30; Claude decided this. */
const { PAST_AGREE_CHECKED } = require('./words.js');
const BY_EMAIL = 'Confirmed by email through the ORCID record:';
const COAUTHOR_LABEL = 'Every other author has confirmed their own agreement';
const squash = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();

/* Pure: the confirmations in the comments of an issue. A co-author writes AGREE with their ORCID iD, from their own account;
 * the operator writes BY_EMAIL with the ORCID iD of an author who confirmed by email. Comments by bots are ignored. */
function confirmationsIn(comments, owner, checked = false) {
  const out = [];
  for (const c of comments || []) {
    if (!c.user || c.user.type === 'Bot') continue;
    const body = squash(c.body);
    const orcid = orcidOf(c.body);
    if (!orcid) continue;
    /* From SITE.checkedFrom, the operator's record of an email is not a check that the intake can make, and does not count. */
    const byOperator = !checked && !!owner && c.user.login.toLowerCase() === owner.toLowerCase() && body.includes(squash(BY_EMAIL));
    if (byOperator || [AGREE, PAST_AGREE_CHECKED].some((w) => body.includes(squash(w)))) out.push({ login: c.user.login, orcid, byOperator });
  }
  return out;
}

/* Pure: whether a confirmation holds. `person` and `works` come from the ORCID record it names.
 * A comment counts only from a GitHub account that the ORCID record links; the operator's record of an email counts as it is. */
function confirmedAuthor(meta, doi, conf, person, works, checked = false) {
  if (!person) return null;
  if (!conf.byOperator && !linksGithub(person.urls, conf.login)) return null;
  return authorOf(meta, doi, conf.orcid, person, works, checked).author;
}

/* Pure: the check row, or null before COAUTHORS_FROM. `confirmed` are authors of the work, as confirmedAuthor gives them. */
function coauthorCheck(authors, submitter, confirmed, today, checked = false) {
  if (String(today).slice(0, 10) < COAUTHORS_FROM) return null;
  if (authors.length <= 1) return [COAUTHOR_LABEL, true, 'the work has one author'];
  const missing = authors.filter((a) => a !== submitter && !confirmed.includes(a));
  const n = authors.length - missing.length;
  /* From SITE.checkedFrom, an author without an ORCID iD in the DOI metadata cannot confirm: the work waits until the metadata names one. */
  const noId = checked ? missing.filter((a) => !a.orcid) : [];
  return [COAUTHOR_LABEL, missing.length === 0, n + ' of ' + authors.length + ' authors' + (missing.length ? '; waiting for ' + missing.map((a) => a.name).join(', ') : '')
    + (noId.length ? '; the DOI metadata gives no ORCID iD for ' + noId.map((a) => a.name).join(', ') : '')];
}

/* From SITE.checkedFrom: the place rule (tools/place.js) for every person whose identity the check verifies. */
const PLACE_LABEL = 'The public records of every verified author place them where Sophaxis is offered';
/* Pure: the row of the check. `placed` holds one boolean per verified author. Only counts are written. */
function placeCheck(placed) {
  const n = placed.filter(Boolean).length;
  return [PLACE_LABEL, placed.length > 0 && n === placed.length, n + ' of ' + placed.length + ' verified authors'];
}

/* From SITE.checkedFrom, a submission that has not passed every check SITE.checkedDays days after its issue was opened
 * gets, from the daily run (intake.yml), the label NOT_LISTED and this fixed comment. The issue is not closed or locked
 * (2026-11-15): it stays open for a person. Once labelled, the intake does not check it again. */
const NOT_LISTED = 'not listed';
const PERSON = 'needs a person';
const DEADLINE_NOTE = MARK + `-deadline
**The checked intake: the time to pass the checks has ended.** This submission did not pass every automatic check within ${SITE.checkedDays} days of the day its issue was opened, as the [Submission Policy](${SITE.baseUrl}policies/submission.html) sets out, so it is not accepted, and nothing is listed. The issue is not closed; a person reads it. A new issue can be opened once every check can pass.
**突き合わせの受付：確かめの期限が過ぎました。** この投稿は、issue を開いた日から ${SITE.checkedDays} 日のうちに、自動の確かめのすべてを通りませんでした。投稿の規程のとおり、この投稿は受け付けず、何も載せません。issue は閉じず、人が読みます。すべての確かめを通れるようになったら、新しい issue を開けます。
`;
/* Pure: whether the daily run labels an open issue NOT_LISTED: a submission, not verified, opened on or after
 * SITE.checkedFrom, at least SITE.checkedDays days ago (days in Japan time), not labelled already, and not labelled as
 * needing a person. A request (removal, withdrawal) is never labelled. */
function pastDeadline(issue, today) {
  const names = (issue.labels || []).map((l) => (typeof l === 'string' ? l : l.name));
  /* Only a submission that a check has labelled unverified: one that no check has labelled yet is checked first (unchecked, 2026-11-15). */
  if (issue.pull_request || issue.state !== 'open' || !names.includes('submission') || names.includes('verified') || !names.includes('unverified')) return false;
  if (names.some((n) => ['removal', 'withdrawal', 'published', 'correction', NOT_LISTED, PERSON].includes(n))) return false;
  const opened = jstDay(issue.created_at);
  if (!opened || opened < SITE.checkedFrom) return false;
  return Date.parse(today + 'T00:00:00Z') - Date.parse(opened + 'T00:00:00Z') >= SITE.checkedDays * 24 * 3600 * 1000;
}
/* Pure: whether an open submission has never been labelled by a check (verified or unverified): its run was cancelled, or never
 * started. The daily run checks it as if its issue had just been edited (2026-11-15). Requests and issues labelled for a person,
 * or not listed, are left alone. */
function unchecked(issue) {
  const names = (issue.labels || []).map((l) => (typeof l === 'string' ? l : l.name));
  if (issue.pull_request || issue.state !== 'open' || !names.includes('submission')) return false;
  return !names.some((n) => ['verified', 'unverified', 'removal', 'withdrawal', 'published', 'correction', NOT_LISTED, PERSON].includes(n));
}
/* Pure: whether the title, the text or any comment of a person (not a bot) reads as a request that the law requires the
 * operator to receive or consider, by the words of the checked intake (.github/checked-intake/verify.js). Such an issue is
 * left to a person: the daily run neither labels nor comments on it. The words are a signal only; nothing closes in any case. */
function readsAsRequest(issue, comments) {
  const { legalRequest } = require('../.github/checked-intake/verify.js');
  return legalRequest(issue.title) || legalRequest(issue.body) || (comments || []).some((c) => c.user && c.user.type !== 'Bot' && legalRequest(c.body));
}

/* From SITE.checkedFrom: the note while other authors are awaited. No route by email: only a check counts. */
function coauthorNoteChecked() {
  return `
Identity and licence are verified for the account that opened this issue. The other authors have not all confirmed their own agreement yet, as the [Submission Policy](${SITE.baseUrl}policies/submission.html) asks.
Each of them comments in this issue, from a GitHub account that their ORCID record links, with these words and their own ORCID iD, which the DOI metadata must list for them:

~~~~
${AGREE} ORCID: 0000-0000-0000-0000
~~~~

Before writing them, read what Article 28(2) of Japan's Act on the Protection of Personal Information asks to be given for the provision that the agreement covers: the country (the United States), the information on its system, and what each recipient says of its measures, in the [Privacy Policy](${SITE.baseUrl}policies/privacy.html#services-outside-japan). Nothing written in this issue is given to a language model.
An author for whom the DOI metadata gives no ORCID iD cannot confirm yet: the work waits until the metadata at the repository names one. The check then reads that author's public records under the place rule, as it reads the submitter's.
If every check has not passed ${SITE.checkedDays} days after this issue was opened, the submission is not accepted (the issue is not closed), and a new one can be opened later.
The agreement also covers the provision of the author's personal data that the [Privacy Policy](${SITE.baseUrl}policies/privacy.html) sets out, including to services in the United States.
Saving to the Internet Archive is a separate consent, given in the form above or not at all.
Any author can withdraw a consent at any time, by the removal form or by email; no automatic step closes an issue.
Anyone can object, at any time, to the use of their personal data on Sophaxis, on grounds of their own situation.
`;
}

function coauthorNote() {
  return `
Identity and licence are verified for the account that opened this issue. The other authors have not all confirmed their own agreement yet, as the [Submission Policy](${SITE.baseUrl}policies/submission.html) asks.
Each of them comments in this issue, from a GitHub account that their ORCID record links, with these words and their own ORCID iD:

~~~~
${AGREE} ORCID: 0000-0000-0000-0000
~~~~

An author who cannot comment here writes by email to the address on the operator's ORCID record (https://orcid.org/${SITE.operator.orcid}) instead.
The agreement also covers the provision of the author's personal data that the [Privacy Policy](${SITE.baseUrl}policies/privacy.html) sets out, including to services in the United States.
Saving to the Internet Archive is a separate consent, given in the form above or not at all.
Any author can withdraw a consent at any time, by the removal form or by email.
Anyone can object, at any time, to the use of their personal data on Sophaxis, on grounds of their own situation.
From ${SITE.residenceFrom}, Sophaxis does not list work by an author who lives in any of these places, or who stays in one between the submission and the listing, even briefly: ${(SITE.notOffered || []).map((p) => p.place + (p.from && p.from > SITE.residenceFrom ? ' (from ' + p.from + ')' : '')).join(', ')}.
Nor does it list work by an author under 18 who lives or stays in India.
`;
}

/* ------------------------------------------------------------ a researcher who vouches for a first submission (Submission Policy) */

/* From SITE.vouchFrom, a submitter who is not yet an author of a work listed on Sophaxis needs one researcher to vouch for it:
 * a comment from a researcher whose ORCID record links the GitHub account that comments, and lists a journal article,
 * a book chapter or a book with a DOI. The authors of the work and the operator cannot vouch. */
const VOUCH = 'I vouch for this submission to Sophaxis. I am not an author of this work, and I do not live in, or stay in, a place where Sophaxis is not offered.';
const VOUCH_LABEL = 'A researcher with a journal article, a book chapter or a book vouches for a first submission';
/* From SITE.checkedFrom, the researcher attests what they know of the submitter, and has no conflict of interest. It is a
 * statement of facts that the researcher knows, not a guarantee of the submitter's conduct (docs/legal-audit-2026-11-12.md,
 * 「2026-11-14：突き合わせの受付」, on Articles 446 and 465-2 of the Civil Code). The English words are canonical. */
const VOUCH_CHECKED = 'I vouch for this submission to Sophaxis. To my own knowledge, the submitter is an author of this work, holds the right to submit it under its licence, and does not live in, or stay in, a place where Sophaxis is not offered. I am not an author of this work, I am not from the same project as its authors, and I have no conflict of interest with them. I do not live in, or stay in, a place where Sophaxis is not offered. This states what I know; it is not a guarantee.';
const PEER_TYPES = new Set(['journal-article', 'book-chapter', 'book']);
/* From SITE.barriers.from, two researchers for every new work, each with at least SITE.barriers.voucherWorks such works. */
const VOUCH_LABEL_HIGH = 'Two researchers, each with at least ' + HB.voucherWorks + ' journal articles, book chapters or books, vouch for the work';

/* Pure: the comments that vouch, with the ORCID iD each gives. */
function vouchesIn(comments, words = VOUCH) {
  const out = [];
  for (const c of comments || []) {
    if (!c.user || c.user.type === 'Bot') continue;
    const orcid = orcidOf(c.body);
    if (orcid && squash(c.body).includes(squash(words))) out.push({ login: c.user.login, orcid });
  }
  return out;
}

/* Pure: the DOIs of the journal articles, book chapters and books in the works of an ORCID record. */
function peerWorks(json) {
  const out = new Set();
  for (const g of (json && json.group) || []) {
    if (!(g['work-summary'] || []).some((w) => PEER_TYPES.has(w.type))) continue;
    for (const x of ((g['external-ids'] || {})['external-id'] || [])) {
      if (x['external-id-type'] === 'doi' && x['external-id-relationship'] !== 'part-of') out.add(String(x['external-id-value']).toLowerCase());
    }
  }
  return out;
}

/* Pure: why a vouching comment does not count, or null when it does. */
/* From SITE.checkedFrom (`checked`), also: the place rule; and no current organisation shared with the submitter in ORCID
 * (`placed`, `shares`). No list of researchers is kept: since 2026-11-15, a vouching found untrue is no longer relied on and
 * the listing is reviewed after the researcher is heard, and no researcher is barred or named. */
function vouchProblem({ e, person, peer, meta, submitter, checked = false, placed = null, shares = null, minWorks = 1 }) {
  if (SITE.operator.github && e.login.toLowerCase() === SITE.operator.github.toLowerCase()) return 'the operator cannot vouch';
  if (e.orcid === SITE.operator.orcid) return 'the operator cannot vouch';
  if (submitter && e.orcid === submitter) return 'the submitter cannot vouch';
  if (!person) return 'the ORCID record could not be read';
  if (!linksGithub(person.urls, e.login)) return 'the ORCID record does not link this GitHub account';
  if (meta.authors.some((a) => (a.orcid && a.orcid === e.orcid) || sameName(person, a))) return 'an author of the work cannot vouch';
  if (!peer || !peer.size) return 'the ORCID record lists no journal article, book chapter or book with a DOI';
  if (peer.size < minWorks) return 'the ORCID record lists ' + peer.size + ' journal articles, book chapters or books with a DOI, fewer than ' + minWorks;
  if (checked && placed !== true) return 'the public records of the researcher do not place them where Sophaxis is offered';
  if (checked && shares !== false) return shares === null ? 'the ORCID records could not be compared for a conflict of interest' : 'the ORCID records show a conflict of interest with the submitter';
  return null;
}

/* The records in data/papers. */
function loadRecords(dir = path.join(ROOT, 'data', 'papers')) {
  return fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
}

/* Pure: whether the submitter is already an author of a work that Sophaxis lists, by ORCID iD. */
function listedAuthor(orcid, records) {
  return !!orcid && records.some((p) => p.status === 'listed' && (p.authors || []).some((a) => a.orcid === orcid));
}

/* Pure: the row of the check. results holds { e, problem } for each vouching comment. With `need` above one (the higher barriers),
 * that many researchers must count, each a different person by ORCID iD and by GitHub account, and `apart(a, b)` must hold for
 * each two of them: their ORCID records show no current organisation in common. */
function vouchCheck(results, exempt, need = 1, apart = null) {
  if (exempt) return [VOUCH_LABEL, true, 'the submitter is already an author of a listed work'];
  const good = results.filter((r) => !r.problem);
  if (need <= 1) {
    if (good.length) return [VOUCH_LABEL, true, 'vouched for by ORCID ' + good.map((r) => r.e.orcid).join(', ')];
    return [VOUCH_LABEL, false, results.length ? results.map((r) => 'ORCID ' + r.e.orcid + ': ' + r.problem).join('; ') : 'waiting for a researcher to vouch for it'];
  }
  const fits = (a, b) => a.e.orcid !== b.e.orcid && a.e.login.toLowerCase() !== b.e.login.toLowerCase() && (!apart || apart(a, b) === true);
  const pick = (from, chosen) => {
    if (chosen.length === need) return chosen;
    for (let i = from; i < good.length; i++) {
      if (!chosen.every((c) => fits(c, good[i]))) continue;
      const found = pick(i + 1, chosen.concat([good[i]]));
      if (found) return found;
    }
    return null;
  };
  const set = pick(0, []);
  if (set) return [VOUCH_LABEL_HIGH, true, 'vouched for by ORCID ' + set.map((r) => r.e.orcid).join(', ')];
  const why = results.filter((r) => r.problem).map((r) => 'ORCID ' + r.e.orcid + ': ' + r.problem);
  const counted = good.length >= need ? 'the researchers who count are not ' + need + ' different people with no current organisation in common' : good.length + ' of ' + need + ' researchers counted';
  return [VOUCH_LABEL_HIGH, false, why.concat([counted]).join('; ')];
}

function vouchNoteChecked() {
  return `
This is a first submission, and it needs one researcher to vouch for it, as the [Submission Policy](${SITE.baseUrl}policies/submission.html#a-researcher-who-vouches-for-a-first-submission) asks.
A researcher whose public ORCID record lists a journal article, a book chapter or a book with a DOI, and links their GitHub account, comments in this issue with these words and their own ORCID iD:

~~~~
${VOUCH_CHECKED} ORCID: 0000-0000-0000-0000
~~~~

The authors of the work and the operator cannot vouch. Vouching states facts that the researcher knows; it is not a guarantee, and Sophaxis claims no money from the researcher. If it turns out to be untrue, Sophaxis no longer relies on it and the listing is reviewed; before that is decided, the researcher is told and can answer. No researcher is named anywhere as having vouched untruly. It is not a review, and the moderator still decides.
The check reads the researcher's public ORCID record (the name, the websites, the works, and the countries and organisations of the place rule and of the conflict check), keeps and writes none of the countries or organisations, and compares the current organisations with the submitter's. It reads nothing from their GitHub profile. The GitHub username, ORCID iD and comment of the researcher are public, as the [Privacy Policy](${SITE.baseUrl}policies/privacy.html) sets out.
`;
}

/* From SITE.barriers.from: two researchers for every new work. */
function vouchNoteHigh() {
  return `
This new work needs two researchers to vouch for it, as the [Submission Policy](${SITE.baseUrl}policies/submission.html#higher-barriers) asks from ${HB.from}, even when the submitter is already an author of a listed work.
Each researcher's public ORCID record lists at least ${HB.voucherWorks} journal articles, book chapters or books with a DOI, and links their GitHub account. The two are different people, and their ORCID records show no current organisation in common with each other or with the submitter. Each comments in this issue with these words and their own ORCID iD:

~~~~
${VOUCH_CHECKED} ORCID: 0000-0000-0000-0000
~~~~

The authors of the work and the operator cannot vouch. Vouching states facts that the researcher knows; it is not a guarantee, and Sophaxis claims no money from the researcher. If it turns out to be untrue, Sophaxis no longer relies on it and the listing is reviewed; before that is decided, the researcher is told and can answer. No researcher is named anywhere as having vouched untruly. It is not a review, and the moderator still decides.
The check reads each researcher's public ORCID record (the name, the websites, the works, and the countries and organisations of the place rule and of the conflict check), keeps and writes none of the countries or organisations, and compares the current organisations of the two researchers and of the submitter. It reads nothing from their GitHub profile. The GitHub username, ORCID iD and comment of each researcher are public, as the [Privacy Policy](${SITE.baseUrl}policies/privacy.html) sets out.
`;
}

function vouchNote() {
  return `
This is a first submission, and it needs one researcher to vouch for it, as the [Submission Policy](${SITE.baseUrl}policies/submission.html) asks.
A researcher whose public ORCID record lists a journal article, a book chapter or a book with a DOI, and links their GitHub account, comments in this issue with these words and their own ORCID iD:

~~~~
${VOUCH} ORCID: 0000-0000-0000-0000
~~~~

The authors of the work and the operator cannot vouch. Vouching says that the work is in scope and in the ordinary form of a scholarly paper; it is not a review, and the moderator still decides.
The GitHub username, ORCID iD and comment of the researcher are public, and the check reads the name, the websites and the works of their public ORCID record, as the [Privacy Policy](${SITE.baseUrl}policies/privacy.html) sets out.
`;
}

/* ------------------------------------------------------------ the draft */

function nextId(paperDir, year) {
  const seq = fs.existsSync(paperDir) ? fs.readdirSync(paperDir)
    .map((f) => f.match(/^(\d{4})\.(\d{4})\.json$/)).filter((m) => m && m[1] === String(year)).map((m) => Number(m[2])) : [];
  return year + '.' + String((seq.length ? Math.max(...seq) : 0) + 1).padStart(4, '0');
}

function draft({ form, login, issue, meta, versions, result, paperDir, today, pub, opened }) {
  const dir = paperDir || path.join(ROOT, 'data', 'papers');
  if (form.update) {
    const file = path.join(dir, form.update + '.json');
    if (!fs.existsSync(file)) return { problems: ['no record ' + form.update] };
    const p = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (p.status !== 'listed') return { problems: ['the record ' + form.update + ' is ' + p.status + ' and takes no new versions'] };
    const known = new Set(p.versions.map((v) => v.doi.toLowerCase() + ' ' + v.date));
    const fresh = versions.filter((v) => !known.has(v.doi.toLowerCase() + ' ' + v.date));
    /* The authors' note on what changed goes with the version whose DOI the form gives, or, where that DOI names every version
     * (as arXiv's does), with the newest of the versions added; only when it is within the limit. */
    const note = changesNote(form), given = String(form.doi || '').trim().toLowerCase();
    const at = fresh.some((v) => v.doi.toLowerCase() === given) ? fresh.map((v) => v.doi.toLowerCase()).lastIndexOf(given) : fresh.length - 1;
    fresh.forEach((v, i) => p.versions.push(Object.assign({ version: p.versions.length + 1, doi: v.doi, date: v.date }, note && noteLength(note) <= CHANGES_MAX && i === at ? { note } : {})));
    return { record: p, problems: validate(p, form.update + '.json') };
  }
  const id = nextId(dir, (today || new Date().toISOString()).slice(0, 4));
  const p = {
    id,
    title: meta.title,
    authors: meta.authors.map((a) => Object.assign({ name: a.name }, a.orcid ? { orcid: a.orcid } : {}, a.family ? { given: a.given, family: a.family } : {})),
    abstract: meta.abstract || plain(form.abstract),
    /* Where the DOI metadata has no abstract, the authors give it in the issue, and the record page says so. */
    ...(meta.abstract ? {} : { abstract_source: 'authors' }),
    category: form.category,
    ...(form.others && form.others.length ? { categories: form.others } : {}),
    ...(meta.keywords && meta.keywords.length ? { keywords: meta.keywords } : {}),
    license: result.licence,
    ...(meta.language ? { language: meta.language } : {}),
    versions: versions.map((v, i) => ({ version: i + 1, doi: v.doi, date: v.date })),
    llm_disclosure: form.llm.trim(),
    /* The saves to the Internet Archive are a separate, optional consent. A form that asks it and has it unticked keeps the record out of them. */
    ...('archive' in form && !/^- \[[xX]\] /m.test(String(form.archive || '')) ? { archive: false } : {}),
    ...(extentKey(form.llm_extent) ? { llm_extent: extentKey(form.llm_extent) } : {}),
    /* The statements of the Submission Policy, as the authors give them, when given. */
    ...Object.fromEntries(['funding', 'competing_interests', 'ethics', 'data'].filter((k) => String(form[k] || '').trim()).map((k) => [k, plain(form[k])])),
    /* An abstract in a second language, as the authors give it, when both the language code and the text are given. */
    ...(otherAbstract(form) ? { abstract_other: otherAbstract(form) } : {}),
    /* The authors' summary in plain words, and the subfield, when given and valid. */
    ...(String(form.lay_summary || '').trim() && plain(form.lay_summary).length <= LAY_MAX ? { lay_summary: plain(form.lay_summary) } : {}),
    ...(subfieldOf(form) ? { subfield: subfieldOf(form) } : {}),
    issue: Number(issue),
    /* The day of the draft. The moderator sets it to the day the record is merged. */
    listed: (today || new Date().toISOString()).slice(0, 10),
    status: 'listed',
  };
  /* The operator's own submission keeps the day its issue was opened: it is listed SITE.ownWaitDays days later at the earliest (Moderation Policy). */
  if (SITE.operator.github && login.toLowerCase() === SITE.operator.github.toLowerCase()) Object.assign(p, { operator_own: true, submitted: opened || p.listed });
  if (form.published && pub) {
    const P = require('./published.js');
    p.published = P.toPublished(p, pub, { peer: P.PEER[String(form.peer || '').trim()], today: (today || new Date().toISOString()).slice(0, 10), issue });
  }
  return { record: p, problems: validate(p, id + '.json') };
}

/* Pure: what to tell the authors about the PDF copy, given the DOI of a version. Where the repository
 * does not let a script fetch the file, the copy can only come from an attachment to the issue. */
function pdfNote(doi) {
  if (sourceFor(doi, 1)) return '';
  return `
The repository of this work does not let Sophaxis fetch the PDF. To have an unmodified copy kept on Sophaxis, so that search engines can index the full text, attach the deposited PDF to this issue (drag it into a comment). The file must be the one in the repository, at most ${LIMITS.file / 1024 / 1024} MB. Without it, the record links to the repository only.
`;
}

/* Pure: text from outside (DOI metadata, a deposit-check finding) made harmless in an issue and in a log: no mention (@ becomes
 * a full-width ＠), no command of the runner (a line that starts with ::), no code, table or tag mark (2026-11-15). */
const neutral = (s) => String(s).replace(/[`|<>]/g, '').replace(/@/g, '＠').replace(/^\s*::/gm, ': :');

/* ------------------------------------------------------------ advice on the metadata */

/* deposit-check (https://github.com/cpsbvbng26-dotcom/deposit-check) reads the DOI metadata against its rules. Its errors and
 * warnings are given to the authors as advice: fixing the metadata at the repository helps indexes and readers.
 * The advice does not decide the listing, and does not change the checks above. Rules about the ORCID record are left out:
 * they concern the author's other works, not this submission. */
const ADVICE_SKIP = new Set(['not-on-orcid', 'unresolved', 'same-title']);
function adviceFrom(report) {
  return ((report && report.findings) || []).filter((f) => (f.severity === 'error' || f.severity === 'warning') && !ADVICE_SKIP.has(f.rule));
}

function adviceNote(advice) {
  if (!advice || !advice.length) return '';
  const safe = neutral;
  return `
**Advice on the metadata at the repository.** This does not decide the listing. [deposit-check](https://github.com/cpsbvbng26-dotcom/deposit-check) found in the DOI metadata:

${advice.map((f) => '- ' + safe(f.title || f.rule) + ' (`' + f.rule + '`): ' + safe(f.detail)).join('\n')}

Indexes such as Google Scholar and OpenAlex read this metadata, not the PDF. Most repositories let you correct it without making a new version.
`;
}

/* Run deposit-check on one DOI, if it is checked out beside the site (intake.yml does so). Any failure gives no advice. */
function metadataAdvice(doi, dir = path.join(ROOT, 'deposit-check')) {
  const bin = path.join(dir, 'bin', 'deposit-check.js');
  if (!fs.existsSync(bin) || !/^10\.\d{4,9}\/\S+$/.test(String(doi || ''))) return [];
  try {
    /* deposit-check reads public APIs only: it gets no token (2026-11-15). */
    const out = require('child_process').execFileSync('node', [bin, '--doi', doi, '--format', 'json', '--fail-on', 'never'], { encoding: 'utf8', timeout: 120000, stdio: ['ignore', 'pipe', 'ignore'], env: { PATH: process.env.PATH || '/usr/bin:/bin', HOME: process.env.HOME || '/tmp', LANG: 'C.UTF-8' } });
    const rules = require(path.join(dir, 'src', 'rules.js'));
    return adviceFrom(JSON.parse(out)).map((f) => Object.assign({ title: (rules.byId(f.rule) || {}).title }, f));
  } catch (e) {
    console.error('deposit-check: ' + e.message);
    return [];
  }
}

function comment(result, d, advice = [], shape = null, readings = null, checked = false) {
  const safe = neutral;
  const rows = result.checks.map(([label, pass, detail]) => `| ${pass ? 'pass' : '**fail**'} | ${label} | ${safe(detail)} |`).join('\n');
  let out = `${MARK}
**Automatic checks** (run again whenever this issue is edited, or an author confirms in a comment)

| | check | detail |
| --- | --- | --- |
${rows}
`;
  if (result.ok && d && d.record && !d.problems.length) {
    out += `
Identity and licence are verified. The submission is now provisionally registered: it is not on the site until a moderator accepts it. This is not acceptance: a moderator still reads the work against the policy, and makes the decision.

Draft record \`data/papers/${d.record.id}.json\`. The id is provisional: if another record takes it first, the record is listed under the next free id. An id is never given to a second work.

~~~~json
${JSON.stringify(d.record, null, 2).replace(/~~~~/g, '~ ~ ~ ~')}
~~~~
` + pdfNote(d.record.versions[d.record.versions.length - 1].doi) + adviceNote(advice);
  } else if (d && d.problems && d.problems.length) {
    out += '\nThe draft record does not validate: ' + safe(d.problems.join('; ')) + '\n';
  } else if (result.checks.some((c) => [COAUTHOR_LABEL, VOUCH_LABEL, VOUCH_LABEL_HIGH].includes(c[0])) && result.checks.every((c) => c[1] || [COAUTHOR_LABEL, VOUCH_LABEL, VOUCH_LABEL_HIGH].includes(c[0]))) {
    if (result.checks.some((c) => c[0] === COAUTHOR_LABEL && !c[1])) out += checked ? coauthorNoteChecked() : coauthorNote();
    if (result.checks.some((c) => c[0] === VOUCH_LABEL && !c[1])) out += checked ? vouchNoteChecked() : vouchNote();
    if (result.checks.some((c) => c[0] === VOUCH_LABEL_HIGH && !c[1])) out += vouchNoteHigh();
  } else if (result.checks.some((c) => c[0] === PLACE_LABEL && !c[1]) && result.checks.every((c) => c[1] || [PLACE_LABEL, COAUTHOR_LABEL, VOUCH_LABEL, VOUCH_LABEL_HIGH].includes(c[0]))) {
    out += P.PLACE_NOTE;
  } else {
    out += `
Not verified. Fix what failed, then edit this issue to run the checks again.
To link your GitHub account, add \`https://github.com/<your username>\` under "Websites & social links" in your ORCID record.
`;
  }
  out += shapeNote(shape) + A.adviceNote(readings);
  return out;
}

/* ------------------------------------------------------------ the shape of the PDF (Moderation Policy) */

/* Where the repository lets Sophaxis fetch the PDF of the latest version, its shape is read for the moderator: pages,
 * readable text, the title, an abstract and references (tools/pdf_shape.js). It decides nothing. The file is kept only
 * for the reading, in the runner's temporary folder, and deleted after. Null where the repository does not allow it. */
async function pdfShape(versions, title, o = null) {
  const last = versions[versions.length - 1];
  const src = last && sourceFor(last.doi, versions.length);
  if (!src) return null;
  const file = path.join(require('os').tmpdir(), 'sophaxis-shape-' + process.pid + '.pdf');
  try {
    const { bytes, md5 } = await download(src);
    const problems = accept(bytes, md5);
    if (problems.length) return { error: 'the PDF in the repository is ' + problems.join(', ') };
    fs.writeFileSync(file, bytes);
    const shape = shapeOfFile(file, title);
    /* The advice of 2026-11-14, from the same file while it is here (tools/pdf_advice.js): counts and fixed words only. */
    if (o) shape.advice = A.adviceOfFile(file, Object.assign({ bytes, md5 }, o));
    return shape;
  } catch (e) {
    console.error(e.message);
    return { error: 'the PDF could not be fetched from the repository' };
  } finally {
    fs.rmSync(file, { force: true });
  }
}

/* ------------------------------------------------------------ network */

async function getJson(url, accept) {
  /* An answer that does not come within a minute is an error, never a wait until the job's time runs out (2026-11-15). */
  const r = await request(url, { headers: { Accept: accept || 'application/json' }, signal: AbortSignal.timeout(60000) });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(url.split('?')[0] + ': HTTP ' + r.status);
  return r.json();
}

async function lookUp(doi) {
  const enc = encodeURIComponent(doi);
  const dc = await getJson('https://api.datacite.org/dois/' + enc);
  if (dc) return { meta: fromDataCite(dc), raw: dc };
  const cr = await getJson('https://api.crossref.org/works/' + enc);
  if (cr) return { meta: fromCrossref(cr), raw: cr };
  const ja = await getJson('https://api.japanlinkcenter.org/dois/' + enc);
  return ja && ja.status === 'OK' && ja.data ? { meta: fromJaLC(ja), raw: ja } : { meta: null };
}

/* The versions behind a DOI: Figshare numbers them .v1, .v2, …; arXiv keeps one DOI. */
async function versionsOf(doi, meta, raw) {
  if (/^10\.6084\/m9\.figshare\.\d+$/i.test(doi)) {
    const out = [];
    for (let n = 1; n <= 30; n++) {
      const v = await lookUp(doi + '.v' + n);
      if (!v.meta) break;
      out.push({ doi: v.meta.doi, date: v.meta.date });
    }
    if (out.length) return out;
  }
  if (/^10\.48550\/arxiv\./i.test(doi) && raw && raw.data) {
    const sub = (raw.data.attributes.dates || []).filter((d) => d.dateType === 'Submitted' && /^v\d+$/.test(d.dateInformation || ''))
      .sort((a, b) => Number(a.dateInformation.slice(1)) - Number(b.dateInformation.slice(1)));
    if (sub.length) return sub.map((d) => ({ doi: meta.doi, date: d.date.slice(0, 10) }));
  }
  return [{ doi: meta.doi, date: meta.date }];
}

/* A service that cannot be reached fails its check; it does not stop the others. */
async function run(form, login, opened = jstDay(new Date().toISOString())) {
  let meta = null, raw = null, person = null, works = null, versions = [];
  const age = { opened, first: null };
  try {
    if (repoPrefix(form.doi || '')) ({ meta, raw } = await lookUp(form.doi));
    if (meta) versions = await versionsOf(form.doi, meta, raw);
  } catch (e) { console.error(e.message); meta = null; }
  try {
    if (meta && !form.update && opened >= SITE.doiAgeFrom) age.first = await firstDoi(form.doi, raw);
  } catch (e) { console.error(e.message); age.first = null; }
  let notices;
  try {
    if (meta && opened >= SITE.noticesFrom) notices = await require('./notices.js').lookUpNotices(form.doi);
  } catch (e) { console.error(e.message); notices = undefined; }
  try {
    if (form.orcid && orcidOk(form.orcid)) {
      const p = await orcidPersonJson(form.orcid);
      const w = await getJson('https://pub.orcid.org/v3.0/' + form.orcid + '/works');
      person = p && orcidPerson(p);
      works = w ? orcidDois(w) : new Set();
    }
  } catch (e) { console.error(e.message); person = null; }
  let pub;
  if (form.published) {
    pub = null;
    try { if (/^10\.\d{4,9}\/\S+$/.test(form.published)) pub = await require('./published.js').lookUpPublished(form.published); } catch (e) { console.error(e.message); }
  }
  return { result: check({ form, login, meta, person, works, listed: listedDois(path.join(ROOT, 'data', 'papers')), pub, age, notices, checked: opened >= SITE.checkedFrom, records: loadRecords() }), meta, raw, versions, pub };
}

/* From SITE.checkedFrom: what the place rule and the conflict check read for one person, and nothing else: the address,
 * employments and educations sections of the public ORCID record. Since 2026-11-15, nothing from the GitHub profile.
 * Nothing of it is printed, kept or written. Null when a section cannot be read, so that the person is not placed. */
async function placeRecords(orcid) {
  try { return await readPlaceRecords(orcid); } catch { console.error('the place records could not be read'); return null; }
}
async function readPlaceRecords(orcid) {
  const at = (s) => getJson('https://pub.orcid.org/v3.0/' + orcid + '/' + s);
  const [address, employments, educations] = [await at('address'), await at('employments'), await at('educations')];
  if (!address || !employments || !educations) return null;
  return { address, employments, educations };
}
/* Pure: whether the records place a person, on the day the issue was opened. */
const placedBy = (rec, opened) => !!rec && P.placeOf({ signals: P.strongSignals(rec), opened }).placed;

/* The issue that started the run, from the event file that GitHub Actions writes for it (GITHUB_EVENT_PATH).
 * The same file serves an issue event and a comment on an issue. Nothing read here is printed. */
function issueEvent(file = process.env.GITHUB_EVENT_PATH) {
  const event = JSON.parse(fs.readFileSync(file, 'utf8'));
  const issue = event.issue || {};
  if (!Number.isInteger(issue.number) || issue.number < 1) throw new Error('the event names no issue');
  return { number: String(issue.number), author: (issue.user && issue.user.login) || '', body: issue.body || '', title: issue.title || '' };
}

/* Every page of a list on GitHub, to the end; an answer that is not a list stops the run, never read as an empty list (2026-11-15). */
async function allPages(gh, p) {
  const out = [];
  for (let page = 1; ; page++) {
    const list = await gh('GET', p + (p.includes('?') ? '&' : '?') + 'per_page=100&page=' + page);
    if (!Array.isArray(list)) throw new Error('GET ' + p.split('?')[0] + ': not a list');
    out.push(...list);
    if (list.length < 100) return out;
  }
}

async function github(method, url, body) {
  const r = await request('https://api.github.com/repos/' + process.env.GITHUB_REPOSITORY + url, {
    method,
    headers: { Authorization: 'Bearer ' + process.env.GITHUB_TOKEN, Accept: 'application/vnd.github+json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!r.ok && r.status !== 404) throw new Error(method + ' ' + url + ': HTTP ' + r.status);
  return r.status === 204 || r.status === 404 ? null : r.json();
}

/* The daily run of the checked intake (--deadline). `gh` is the call on GitHub, passed in so that verification/check.js runs it
 * on issues it makes. It reads the open submissions and their comments, and writes only a comment and a label: it never
 * closes or locks an issue (2026-11-15). */
async function deadlineRun(gh, today, recheck = null) {
  /* First, every submission that no check has labelled is checked; only then is any submission labelled not listed. */
  if (recheck) {
    for (let page = 1; page <= 10; page++) {
      const list = (await gh('GET', '/issues?state=open&labels=submission&per_page=100&page=' + page)) || [];
      for (const i of list.filter(unchecked)) {
        console.log('checked by the daily run: #' + i.number);
        await recheck(i);
      }
      if (list.length < 100) break;
    }
  }
  for (let page = 1; page <= 10; page++) {
    const list = (await gh('GET', '/issues?state=open&labels=submission&per_page=100&page=' + page)) || [];
    for (const i of list.filter((x) => pastDeadline(x, today))) {
      const comments = await allPages(gh, '/issues/' + i.number + '/comments');
      if (readsAsRequest(i, comments)) { console.log('left for a person: #' + i.number); continue; }
      /* The label first: a run that stops between the two leaves a labelled issue, which is not labelled or commented on twice (2026-11-15). */
      await gh('POST', '/issues/' + i.number + '/labels', { labels: [NOT_LISTED] });
      await gh('POST', '/issues/' + i.number + '/comments', { body: DEADLINE_NOTE });
      console.log('not listed at the end of its time: #' + i.number);
    }
    if (list.length < 100) break;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const arg = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : ''; };
  if (args.includes('--deadline')) return deadlineRun(github, jstDay(new Date().toISOString()), (i) => checkSubmission(String(i.number), (i.user && i.user.login) || '', i.body || ''));
  if (args.includes('--dry-run')) {
    const form = { doi: arg('--doi'), orcid: arg('--orcid'), category: arg('--category') || 'mathematics', llm: 'Dry run: no statement is given here.' };
    const { result, meta, versions } = await run(form, arg('--login'), arg('--opened') || undefined);
    const d = meta && result.ok ? draft({ form, login: arg('--login'), issue: 0, meta, versions, result }) : null;
    console.log(comment(result, d, meta ? metadataAdvice(form.doi) : []));
    if (meta) console.log('versions: ' + JSON.stringify(versions));
    return;
  }
  const { number: n, author: login, body: text } = issueEvent();
  return checkSubmission(n, login, text);
}

/* One submission: from the event, or from the daily run for one that no check has labelled. */
async function checkSubmission(n, login, text) {
  /* The age of the DOI is counted on the day the issue was opened, not the day it was last edited. */
  const issue = await github('GET', '/issues/' + n);
  /* The issue as it is now, so that a check that runs after a cancelled one reads the latest text (2026-11-15); the event's text if it cannot be read. */
  const form = parseIssue(issue && typeof issue.body === 'string' ? issue.body : text);
  /* A submission whose time has ended (NOT_LISTED) is not checked again; a person reads it. */
  if (((issue && issue.labels) || []).some((l) => (typeof l === 'string' ? l : l.name) === NOT_LISTED)) { console.log('past its time: not checked again'); return; }
  const opened = jstDay(issue && issue.created_at ? issue.created_at : new Date().toISOString());
  const { result, meta, raw, versions, pub } = await run(form, login, opened);
  /* Every comment, beyond the first 100 (2026-11-15). */
  const all = await allPages(github, '/issues/' + n + '/comments');
  const checked = opened >= SITE.checkedFrom;
  /* The people whose identity the check verifies, for the place rule: the submitter, then each confirming author. */
  const people = meta && result.author ? [{ orcid: form.orcid, login }] : [];
  if (meta && result.author) {
    const confirmed = [];
    for (const c of confirmationsIn(all, SITE.operator.github, checked)) {
      try {
        const p = await orcidPersonJson(c.orcid);
        const w = await getJson('https://pub.orcid.org/v3.0/' + c.orcid + '/works');
        const a = confirmedAuthor(meta, form.doi, c, p && orcidPerson(p), w ? orcidDois(w) : new Set(), checked);
        if (a && !confirmed.includes(a)) { confirmed.push(a); people.push({ orcid: c.orcid, login: c.login }); }
      } catch (e) { console.error(e.message); }
    }
    /* The policies give their dates in Japan time. */
    const row = coauthorCheck(meta.authors, result.author, confirmed, new Date(Date.now() + 9 * 3600 * 1000).toISOString(), checked);
    if (row) { result.checks.push(row); result.ok = result.ok && row[1]; }
  }
  let submitterRecords = null;
  if (checked && people.length) {
    const placed = [];
    for (const v of people) {
      let rec = null;
      rec = await placeRecords(v.orcid);
      if (v === people[0]) submitterRecords = rec;
      placed.push(placedBy(rec, opened));
    }
    const row = placeCheck(placed);
    result.checks.push(row);
    result.ok = result.ok && row[1];
  }
  if (meta && result.author && !form.update && opened >= SITE.vouchFrom) {
    /* From SITE.barriers.from, no submitter is exempt, two researchers must count, and each needs SITE.barriers.voucherWorks works. */
    const high = highFrom(opened);
    const exempt = !high && listedAuthor(form.orcid, loadRecords());
    const results = [];
    if (!exempt) {
      for (const e of vouchesIn(all, checked ? VOUCH_CHECKED : VOUCH)) {
        let person = null, peer = null, placed = null, shares = null, rec = null;
        try {
          const p = await orcidPersonJson(e.orcid);
          const w = await getJson('https://pub.orcid.org/v3.0/' + e.orcid + '/works');
          person = p && orcidPerson(p);
          peer = w ? peerWorks(w) : new Set();
          if (checked) {
            rec = await placeRecords(e.orcid);
            placed = placedBy(rec, opened);
            shares = rec && submitterRecords ? P.sharesOrganisation(rec, submitterRecords) : null;
          }
        } catch (err) { console.error(err.message); }
        /* The place records are kept in memory only for the comparison of the researchers with each other, never written. */
        results.push({ e, rec, problem: vouchProblem({ e, person, peer, meta, submitter: form.orcid, checked, placed, shares, minWorks: high ? HB.voucherWorks : 1 }) });
      }
    }
    const row = high ? vouchCheck(results, false, HB.vouchers, (a, b) => (a.rec && b.rec ? !P.sharesOrganisation(a.rec, b.rec) : null)) : vouchCheck(results, exempt);
    result.checks.push(row);
    result.ok = result.ok && row[1];
  }
  const d = meta && result.ok ? draft({ form, login, issue: n, meta, versions, result, pub, opened }) : null;
  const about = meta ? { licences: meta.licences, authors: meta.authors, raw } : null;
  const shape = meta && !form.update ? await pdfShape(versions, meta.title, about) : null;
  /* Without a PDF that the repository lets Sophaxis fetch, the advice reads the DOI metadata only. */
  const readings = shape && shape.advice ? shape.advice : about ? A.adviceOf(about) : null;
  const body = comment(result, d, d && d.record ? metadataAdvice(form.doi) : [], shape, readings, checked);
  const mine = all.find((c) => c.user.type === 'Bot' && c.body.startsWith(MARK));
  if (mine) await github('PATCH', '/issues/comments/' + mine.id, { body });
  else await github('POST', '/issues/' + n + '/comments', { body });
  const verified = result.ok && d && !d.problems.length;
  await github('DELETE', '/issues/' + n + '/labels/' + (verified ? 'unverified' : 'verified'));
  await github('POST', '/issues/' + n + '/labels', { labels: [verified ? 'verified' : 'unverified'] });
  console.log(verified ? 'verified' : 'not verified');
}

module.exports = { REPOSITORY_LABEL, repositoryCheck, CHANGES_MAX, changesNote, noteLength, HB, highFrom, DOI_AGE_LABEL_HIGH, ABSTRACT_LABEL, GAP_LABEL, abstractCheck, gapCheck, dayShift, VOUCH_LABEL_HIGH, vouchNoteHigh, loadRecords, neutral, allPages, unchecked, checkSubmission, VOUCH_CHECKED, vouchNoteChecked, coauthorNoteChecked, PLACE_LABEL, placeCheck, DEADLINE_NOTE, NOT_LISTED, readsAsRequest, deadlineRun, pastDeadline, placedBy, issueEvent, LAY_MAX, subfieldOf, otherAbstract, STATEMENTS, STATEMENT_MIN, VOUCH, VOUCH_LABEL, PEER_TYPES, vouchesIn, peerWorks, vouchProblem, listedAuthor, vouchCheck, vouchNote, pdfShape, DOI_AGE_LABEL, jstDay, addMonths, registeredOf, earlierDois, firstDoi, earliestOf, doiAgeCheck, CONSENTS, FORMS, formBoxes, BOXES, BOXES_FROM, BOX_LABELS, tickedIn, unticked, allTicked, extentKey, MODEL_NAMES, authorOf, confirmationsIn, confirmedAuthor, coauthorCheck, coauthorNote, COAUTHORS_FROM, AGREE, BY_EMAIL, COAUTHOR_LABEL, iso3, lookUp, versionsOf, getJson, github, listedAs, listedDois, parseIssue, plain, licenceOf, fromDataCite, fromCrossref, fromJaLC, orcidPerson, orcidPersonJson, orcidDois, linksGithub, sameName, check, nextId, draft, comment, pdfNote, adviceFrom, adviceNote, metadataAdvice, ADVICE_SKIP, MARK };

if (require.main === module) main().catch((e) => { console.error(e.message); process.exit(1); });
