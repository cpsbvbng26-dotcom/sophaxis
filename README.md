# Sophaxis

Type: Project · Status: Running

**Preprints in Philosophy and Mathematics**

Sophaxis is an overlay preprint server for philosophy, mathematics, logic, the philosophy of mathematics and the philosophy of science.
Authors deposit their preprint in SSRN, arXiv or Jxiv (until 2026-12-06, also in Zenodo, Figshare, OSF Preprints, SocArXiv, MetaArXiv, Preprints.org, Research Square, SciELO Preprints, Qeios, ScienceOpen Preprints, Advance or KC Works); Sophaxis moderates the submission and gives it a stable record page.

- **Acceptance is moderation, not peer review.** The quality of listed work is not guaranteed.
- **No fees.** Sophaxis charges nothing, to authors or to readers.
- **Listed in** [ROAR](https://roar.eprints.org/27422/), [FAIRsharing](https://fairsharing.org/9430) (a public record, DOI awaiting issue), [OpenAlex](https://openalex.org/S7407162645) and the [Open Access Directory](https://oad.simmons.edu/oadwiki/Disciplinary_repositories); harvested by [CORE](https://core.ac.uk/data-providers/27777) as a data provider; registered with OpenAIRE as a data source, not yet harvested; an item in [Wikidata](https://www.wikidata.org/wiki/Q142887686) (Q142887686). None of these is a review. The details are in [Sophaxis itself: DOI, listings and registrations under review](#sophaxis-itself-doi-listings-and-registrations-under-review).
- **Not offered in 43 places**, among them the European Union, the European Economic Area, the United Kingdom, China, Thailand and Russia; the Submission Policy lists them all, with the law of each. From 2026-11-22 Sophaxis does not list work by an author who lives there, or who stays there between the submission and the listing, even briefly; for 15 of the places, among them Korea, Mexico and Saudi Arabia, this applies from 2026-11-26. This does not depend on nationality, race or ethnic origin, and nationality is never read; from 2026-12-01 it also depends on the author's public ORCID record (the checked intake below). The reason is laws that require, or are reported to require, a local representative, the storage of personal data there, or registration there (among them GDPR and UK GDPR Article 27, EU Digital Services Act Article 13, China's Personal Information Protection Law Article 53 and Thailand's Personal Data Protection Act section 37(5)), and Sophaxis has none of these. From 2026-12-10, a record is also removed under the Takedown Policy, after the authors are heard for 7 days, once the operator learns that an author lives or stays there after the listing; before that day, such a record stays listed unless the author asks for it to be withdrawn or removed.
- **Language models and other generative models are allowed when disclosed.** No generative model can be an author.
- Sophaxis assigns no DOIs. The DOI comes from the repository.
- It keeps an unmodified copy of the PDF where the repository allows it, so that search engines can index the full text.
- Search, field pages, author pages (by ORCID iD), an Atom feed (`feed.xml`), the records as JSON (`papers.json`), and citations in APA, Chicago and BibTeX, with BibTeX, RIS and CSL-JSON files (`cite/`).
- On each record page: related records (a shared ORCID iD or keyword), a link to report an error, and the saved copies at the Internet Archive.

Site: https://sophaxis.vercel.app/. Sophaxis has no domain of its own, and the operator decided on 2026-12-23 not to take one for now; see [Operator and contact](#operator-and-contact).
Read the [policies](policy.md) before submitting: [Terms of Use](policies/terms.md), [Submission](policies/submission.md), [Moderation](policies/moderation.md), [Copyright](policies/copyright.md), [Licences](policies/licences.md), [Privacy](policies/privacy.md) and [Takedown](policies/takedown.md).

## Statement of Purpose

Sophaxis has a Statement of Purpose. Its first two articles, on its purpose and on what the statement is, are given here in full.
Where they say "at present", it means as of the date the statement's page was last updated.

### Purpose

Sophaxis is a place that lists preprints in philosophy and mathematics, and in the fields around them (logic, the philosophy of mathematics and the philosophy of science).
If the works it lists are likened to a bookshelf, Sophaxis is a bookshelf from which anyone can take a work without paying.
At present, the operator runs this bookshelf free of charge.
By doing so, the operator aims to widen the opportunities to reach scholarly work, and to have a better influence on society.

### What this statement is

1. This statement sets out the thinking behind how Sophaxis is run.
2. This statement is not a term of the [Terms of Use](./policies/terms.md) or of the other [policies](./policy.md). By itself, it creates no rights or obligations, for the operator, or for authors, readers or any other users.
3. Where this statement and the Terms of Use or another policy differ, the Terms of Use or that policy applies.
4. A "better influence" is what the operator aims at. The operator neither promises nor guarantees that it will come about.
5. This statement is not legal advice.

The full statement is on the site, [Statement of Purpose](https://sophaxis.vercel.app/mission.html), and in this repository, [mission.md](mission.md). The Japanese translation is [mission.ja.md](mission.ja.md).

## Sophaxis itself: DOI, listings and registrations under review

The [OSF project page](https://osf.io/mq7za/) describes Sophaxis and gives it a DOI: [10.17605/OSF.IO/MQ7ZA](https://doi.org/10.17605/OSF.IO/MQ7ZA).
The DOI names Sophaxis as a project, not a listed work. Cite it to refer to Sophaxis itself.

The code and the records are archived at Zenodo with each release. Version 1.0.0: [10.5281/zenodo.24033372](https://doi.org/10.5281/zenodo.24033372). Every version: [10.5281/zenodo.24033371](https://doi.org/10.5281/zenodo.24033371), which resolves to the latest. Cite these for the software; `CITATION.cff` gives the citation. From the next version, the archive also names the DOI of every version of each work listed then as a source it is derived from (`isDerivedFrom` in `.zenodo.json`), because the records and the PDF copies come from those works; the operator makes each release at Zenodo.

Sophaxis has a permanent identifier at w3id.org: <https://w3id.org/sophaxis/>. It was asked for by a pull request from the operator's GitHub account to the w3id.org repository (perma-id/w3id.org #7626), which was merged on 2026-12-22 (Japan time). On 2026-12-22 Claude read the address through a search service and got the top page of Sophaxis; the address it redirects to could not be seen from here. On 2027-01-02 Claude read <https://w3id.org/sophaxis/2026.0002> the same way and got the record page of Sophaxis:2026.0002, so an address of the form w3id.org/sophaxis/ followed by a Sophaxis id reaches that record's page. The identifier is a redirect, not a listing and not a review.

Sophaxis keeps a community at Zenodo, opened on 2026-11-07: <https://zenodo.org/communities/sophaxis>. It gathers the Zenodo records of works listed on Sophaxis. A record is added only when the same version is listed on Sophaxis, and every addition is reviewed. From 2026-12-07, a new work deposited only at Zenodo is not accepted on Sophaxis, so a request to add its record is declined; the records of works already listed, and of their new versions at Zenodo, can still be added. A request to add the record of a work by an author who lives in a place where Sophaxis is not offered, as the Submission Policy lists them, is declined from the date the Submission Policy gives for each place (2026-11-22, or 2026-11-26 for 15 of them), because such a work is not listed on Sophaxis; the request itself stays with Zenodo, under CERN's own terms. Any Zenodo user can open a community; it is not an affiliation with Zenodo, and Zenodo does not endorse Sophaxis.

On 2026-11-26 Claude read the community through Zenodo's API, <https://zenodo.org/api/communities/sophaxis/records>. Besides the records of the versions that records 2026.0003 and 2026.0004 list, it still held the record of the version that record 2026.0005 listed until Sophaxis removed that record on 2026-11-23. The community's set in Zenodo's OAI-PMH interface, `user-sophaxis`, also gave earlier versions of the same works, which Sophaxis has never listed. At Zenodo and at DataCite, the metadata of that version, and of the DOI that stands for every version of its work, still give the page of record 2026.0005, <https://sophaxis.vercel.app/abs/2026.0005.html>, as identical (`IsIdenticalTo`); the page is now the notice of the removal. Zenodo gives 13:12 (UTC) on 2026-11-23 as the last change of that version's record, before the commit of the removal at 14:06 (UTC) the same day. The community and the metadata of that record can be changed only from the operator's account at Zenodo, which Claude cannot reach.

Sophaxis has been listed in ROAR, the Registry of Open Access Repositories at the University of Southampton, since 2026-11-06 (Japan time): <https://roar.eprints.org/27422/>.
Sophaxis has had a public record in FAIRsharing, a registry of data and metadata standards, databases and repositories, since 2026-12-19 (Japan time): [record 9430](https://fairsharing.org/9430). On 2026-12-23 (Japan time) the record said it was awaiting review by FAIRsharing curators, and its DOI was awaiting issue. On 2026-12-25 (Japan time) that notice was gone, a FAIRsharing curator had edited the record earlier that day, and its DOI was still awaiting issue. The page draws its status with a script, so Claude could not read it; both times it was read in a browser on the operator's side.
Sophaxis is registered in OpenAlex as a source: [S7407162645](https://openalex.org/S7407162645).
On 2026-12-21 (Japan time) Claude read OpenAlex's public API. OpenAlex gives the pages of records 2026.0002, 2026.0003 and 2026.0004 among the locations of their works. The same day, the source's own page did not yet show them. Being listed as a location in OpenAlex is not a review.
Wikidata has an item for Sophaxis, [Q142887686](https://www.wikidata.org/wiki/Q142887686), as a preprint server (Q45787211), with its website, its start on 2026-10-30, its founder (the operator's item, [Q139590485](https://www.wikidata.org/wiki/Q139590485)) and its country, Japan. Claude read it on 2026-12-29 (Japan time); it was last changed on 2026-12-23. An item is not a review.
On 2026-11-23 the operator changed the description of the ROAR record, and Claude read it on the record page the same day (Last Modified: 23 Nov 2026 07:40): "Sophaxis is an overlay preprint server for philosophy and mathematics, run by one individual. Each record points to a deposit with a DOI and is listed after moderation, not peer review. From 2026-12-07, new works are accepted only from SSRN, arXiv or Jxiv; works listed before then stay listed. It charges nothing to authors or readers. The records are exposed through OAI-PMH 2.0 (oai_dc and oai_openaire)." The earlier description named three repositories, Figshare among them, and said that every record had a PDF copy.

Sophaxis is registered with CORE, the aggregator of open access research at the Open University, as a data provider: provider 27777, whose record CORE created on 2026-11-10. CORE's API gives the record at <https://api.core.ac.uk/v3/data-providers/27777>. On 2026-11-26 `sources.yml` fetched it and kept its SHA-256 and the parts quoted here: “"id":27777,"openDoarId":0,"name":"Sophaxis"”, “"metadataFormat":"oai_dc","createdDate":"2026-11-10T00:00:00+00:00"” and “"type":"REPOSITORY"”.
On 2026-11-26 at 20:24 (Japan time) the operator checked CORE's page for the provider, <https://core.ac.uk/data-providers/27777>, in a browser, and found Sophaxis's records taken in: the page showed 8 research outputs. Of the 8, the operator saw 5 titles: those of the listed records 2026.0002, 2026.0003 and 2026.0004, and of the removed records 2026.0001 and 2026.0005. Sophaxis has given 8 ids, 2026.0001 to 2026.0008, and 5 of them are removed. The OAI-PMH interface reports a removed record as deleted, and declares that it keeps deleted records (`persistent`). Whether and when CORE drops a removed record is CORE's decision. CORE's page of contacts, <https://core.ac.uk/about>, says “Please submit your request on the article update page” for a request to update or remove an article, and of the email address it gives for other questions, “Such requests will not be answered through this route.” On 2027-01-01 (Japan time) the operator checked the page again: it showed 3 research outputs, 3 full texts and 3 metadata records, so the removed records are no longer counted. This is as the operator reported; CORE's pages refuse Claude's requests, and Claude could not read them.

On 2026-12-29 (Japan time) the operator registered Sophaxis with OpenAIRE, the European open science graph, as a data source: `openaire____::bb09a19859f2861df79b5b1348e626d2`. OpenAIRE's validator gave the OAI-PMH interface, under its guidelines for institutional and thematic repositories (4.0), a score of 100 for content and 100 for usage, with no errors and 19 warnings, all on optional or recommended fields. OpenAIRE had not yet harvested Sophaxis that day. These are as the operator reported; the pages need a sign-in, and Claude could not read them. A registration is not a review. At the operator's request, from 2026-12-29 the line of listings at the top, here and on the top pages of the site, names OpenAIRE as a registration not yet harvested. It has no link: on 2026-12-29 OpenAIRE's Graph API, read without signing in, found no data source named Sophaxis (`numFound` 0), and gave 404 for the id, so OpenAIRE Explore has no page for Sophaxis yet. The link is added when it does.

Since 2026-11-09 (Japan time), Sophaxis has been listed under Philosophy and under Mathematics on the [Disciplinary repositories](https://oad.simmons.edu/oadwiki/Disciplinary_repositories) page of the Open Access Directory. The directory is hosted by the School of Library and Information Science at Simmons University and supervised by an independent editorial board, and only accounts approved by its editor can edit it. The operator's account, requested on 2026-11-03, was approved, and the operator added the entry. The directory's guide for contributors describes no review of each entry before it appears, so the listing is not a review of Sophaxis. On 2026-11-17 the operator checked the history of the page, and the entry had not been removed. The page now begins “We have retired this list and stopped updating it.”, as Claude read in a copy of 2026-12-15; the entry for Sophaxis is still there.
On 2026-11-23 the operator reported changing the entry in both sections to this line: `* [https://sophaxis.vercel.app/ Sophaxis]. An overlay preprint server for philosophy and mathematics, run by one individual. From 2026-12-07, new works are accepted only from SSRN, arXiv or Jxiv; works listed before then stay listed. Free to authors and readers.` Claude could not read the page from here (HTTP 403), so this is the operator's report, not something Claude confirmed.

Sophaxis has also applied to the registries below. None of them has listed it yet, and each decides for itself. The dates are Japan time; the state is as of 2026-11-17, or as of the day a row gives.

| Registry | What it is | Applied | State |
| --- | --- | --- | --- |
| DOAPR (COAR) | Directory of Open Access Preprint Repositories | 2026-11-01 | Under review |
| OpenDOAR (Jisc) | Directory of Open Access Repositories | 2026-11-08 | Asked; likely eligible, but new submissions are paused until an update in January 2027; the criteria ask for at least 5 full texts, which the listing of 2026-12-07 fell short of |
| ASAPbio | Directory of preprint servers and their policies | 2026-11-10 | Requested by email; not listed as of 2026-11-16 |

PhilPapers, asked on 2026-11-03, did not add Sophaxis to its Open Access Gateway; its answer is recorded under "Operator and contact" below.

Each application is described under [Operator and contact](#operator-and-contact).
Points raised by outside assessments, such as one by a language model on 2026-11-12, and what was done about each, are in [docs/outside-assessments.md](docs/outside-assessments.md). An assessment is an outside evaluation, not an endorsement.

## Submitting

1. Add `https://github.com/<your username>` under "Websites & social links" in your ORCID record.
2. Open a [submission issue](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=submission.yml) and give the DOI, your ORCID iD, the category and the statement on generative models. The issue is public.

The title, the authors, the abstract, the licence and the versions are taken from the DOI metadata.
An automatic check (`tools/intake.js`, run by `.github/workflows/intake.yml`) confirms that the GitHub account belongs to an author of the work,
and posts the result and a draft record in the issue. Only verified submissions are listed.
From 2026-12-01, for an issue opened on or after that day, the checked intake (`tools/place.js`, `.github/checked-intake/verify.js`) accepts a claim only when it can be checked against a source that the claimant does not write at the moment of claiming, and turns away the rest: the DOI metadata must list the ORCID iD; every other author must have an ORCID iD in the DOI metadata and confirm in a comment; the public ORCID records of every verified author, and of a researcher who vouches, must place them where Sophaxis is offered by an entry kept for 30 days (the check keeps and writes no country); a submission not verified 30 days after its issue was opened is labelled `not listed`; and a report of an error in a record is labelled `not verified` if its quoted words are not on the record page. It proves only that earlier public records agree, not where a person lives. Since 2026-11-15 it never closes or locks an issue, and reads nothing from the GitHub profile; a person reads every issue. The [Submission Policy](https://sophaxis.vercel.app/policies/submission.html#the-checked-intake) sets it out.
Sophaxis is run by one individual, so its barriers to participation are deliberately set extremely high. From 2026-12-10, for a new work whose issue is opened on or after that day, the intake also checks the higher barriers of the [Submission Policy](policies/submission.md#higher-barriers): 12 months since the first DOI, an abstract of at least 400 characters in the DOI metadata, 180 days since a work of any of its authors was listed (read from `data/papers`), and two researchers who vouch, each with at least 5 journal articles, book chapters or books, with no current organisation in common.
From 2026-12-07, for a new work whose issue is opened on or after that day, the intake accepts a DOI only from SSRN, arXiv or Jxiv (`entrance` in `site.json`), and a new version of a listed work only from the repository where the work is listed; an issue opened before that day is judged under the 15 repositories of `site.json`, as [The entrance from 2026-12-07](policies/submission.md#the-entrance-from-2026-12-07) sets out.
The operator defines Elsevier, Cornell University and JST (the Japan Science and Technology Agency) as trusted institutions and publishers, and Sophaxis accepts SSRN, arXiv and Jxiv, the repositories that the operator connects with them; this is the operator's own definition, which rates no other repository, and none of the three organisations endorses Sophaxis or is affiliated with it. Of the three connections, only arXiv's is read in a recorded source: arXiv's help pages (`arXiv/arxiv-docs` on GitHub, commit `a536f556`, read on 2026-11-23) say that on July 1, 2026 arXiv became an independent nonprofit, and that "arXiv, Inc. was legally established by two founding Members: the Simons Foundation and Cornell University". The SSRN help pages that Sophaxis keeps are served from Elsevier's support site, which shows where they are served, not who runs SSRN; no recorded source says who runs SSRN or Jxiv, so those two connections are the operator's, not facts that Sophaxis has checked.
For a verified submission the comment also gives advice on the DOI metadata from [deposit-check](https://github.com/cpsbvbng26-dotcom/deposit-check), checked out at a pinned commit: its errors and warnings, such as a missing abstract or licence. The advice does not decide the listing.
Where the repository does not let Sophaxis fetch the PDF (every repository except Zenodo, and so SSRN, arXiv and Jxiv, from which a new work is accepted from 2026-12-07), the comment asks the authors to attach the deposited PDF to the issue.

Once a week (`tools/watch.js`, run by `.github/workflows/watch.yml`), Sophaxis checks that every DOI still resolves and keeps its licence,
notes new versions at arXiv that a record does not list yet, and asks the Internet Archive to save the pages and the PDF copies of works whose every author consents.
It also looks in Crossref and DataCite for a published version linked to a listed preprint, and for retraction or correction notices on a recorded one; it records nothing by itself.
For information, it reads how OpenAlex holds each work shown: whether OpenAlex has the work and its abstract, and whether a Sophaxis record page is among its locations. It writes this to the summary of the run, and to the weekly issue when there is one; it does not open an issue by itself.

When a push to main changes the sitemap (`tools/indexnow.js`, run by `.github/workflows/indexnow.yml`), Sophaxis waits until the new pages are live,
then tells the search engines that take IndexNow (Bing, Yandex, Naver, Seznam and others) which record pages and PDF copies are new, changed or gone.
A gone address is one that left the sitemap, such as a removed record, so that the engines visit it again and drop what they held.
The new and changed pages are saved to the Internet Archive at once, where every author of the work consents to it; a gone one never is. The weekly check saves those pages again.
A push made by the removal workflow starts no other workflow, so that workflow does the same itself after it pushes.
Only those addresses and the home page are sent. Author pages, whose address carries an ORCID iD, are not.
Google does not take IndexNow. It reads the sitemap, which `robots.txt` names and which is registered in Google Search Console.

For language models and the search services built on them, the site serves `llms.txt` (https://sophaxis.vercel.app/llms.txt) and `llms-full.txt`, in the form of the llms.txt proposal.
`llms.txt` gives the facts taken from `site.json` and the records, and links every policy and page; `llms-full.txt` holds every policy and page word for word, from the same Markdown.
Both are built by `build.js`, say that the policies apply where they differ, and give no email address.

## How the site is made

```
node build.js                # writes site/ from site.json, policy.md, policies/*.md and data/papers/*.json
node verification/check.js   # checks the records, the site and the policies
node verification/check_keyboard.js   # Tab through every page and measure the layout (needs playwright and Chromium)
```

No dependencies. The site loads nothing from other servers. The only script is `assets/search.js`, on the search page, which reads `papers.json` from the site itself.
The design is drawn by `design.js` from one set of numbers: the logo's measurements, the field glyphs, the band over each page and the shelf. The field codes and their colours are in `site.json` (`fields`). No font is loaded. A shelf mark is a label, not an identifier: a record is cited by its Sophaxis id and the DOI.
`site/` is generated; edit `site.json`, `policy.md`, `policies/` or `data/papers/` and run `node build.js`.
`site/vercel.json` is generated with the rest of `site/`, because the Vercel project's root directory is `site/`. It gives the short addresses that arXiv also has: `/abs/<id>` leads to the record page, `/pdf/<id>` to its latest PDF copy, and `/pdf/<id>v<n>` to the copy of version n.
When a policy changes, change its "Last updated" date too.

What the build and the checks need: Node.js 22, the version the checks run on in continuous integration, and a clone with its whole history, because the checks read it with git. The checks of the PDF copies run `pdfinfo` and `pdftotext` from poppler-utils. Only the keyboard check needs more: playwright 1.56.1 and its Chromium, installed as the step "Install playwright and Chromium" of `.github/workflows/check.yml` installs them. Nothing is installed from a package registry for the rest. `package.json` has no dependencies; `npm run build` and `npm test` run `node build.js` and `node verification/check.js`.

To try it without touching `site/`, build into another directory, or build the made-up records that the checks use:

```
node build.js /tmp/sophaxis-site
node -e "const r = require('./build.js').build('/tmp/sophaxis-fixtures', 'verification/fixtures/papers'); console.log(r.problems.length + ' problems, ' + r.papers.length + ' records')"
```

A record is one JSON file in `data/papers/`; `verification/fixtures/papers/` holds made-up ones, a withdrawn and a removed record among them. `node verification/check.js` prints each check with OK or FAIL and exits with a non-zero status if any fails. The checks run in continuous integration on every push and pull request, and once a week (`.github/workflows/check.yml`).

### Moderating

When a verified submission passes moderation, add the draft record from the issue as `data/papers/<id>.json`, set `listed` to the day it is merged,
run `node build.js` and `node verification/check.js`, and open a pull request that closes the issue.
When a record changes later (a new version, a note, a published version), set `updated` to that day. OAI-PMH harvesters read the later of the two as the day the record changed.
After it is merged, run the `pdf` workflow with the record id. It copies the PDFs onto a branch `claude/pdf-<id>`; open a pull request from it.
Where the repository does not let a script fetch the file (every repository except Zenodo), ask the authors to attach the PDF to their submission issue,
and run the workflow with `from` set to that attachment and `version` to the version it is.
Ids run `2026.0001`, `2026.0002`, … in order of listing.
The id in a draft is provisional. If `data/papers/<id>.json` already exists when the record is added, give the record the next free id instead.
`verification/check.js` reads the whole git history and fails if an id that was ever given to one work now holds another, or has disappeared.

### DOIs of Sophaxis's own

Sophaxis does not register DOIs today. If it becomes a DataCite member, set `"doi": { "prefix": "10.xxxxx", "suffix": "sophaxis.{id}" }` in `site.json`.
The build then gives every record the DOI `<prefix>/sophaxis.<id>`, shows it on the record page and writes its DataCite metadata to `site/datacite/<id>.json`.
`node tools/register_doi.js --dry-run`, then `--test`, then without a flag, registers them. The pages that say that Sophaxis assigns no DOIs must change in the same pull request; the check fails until they do.

### ISSN

The top page shows the day the records last changed and how often they are updated, as the ISSN Japan Centre asks of a database.
If an ISSN is assigned, set `"issn": "NNNN-NNNC"` in `site.json`; the top page then shows it. The build refuses a number whose check digit does not match. No ISSN is set until one is assigned.

### Pausing submissions

When the operator cannot work on Sophaxis at all for more than 30 days, set `"submissionsPaused": true` in `site.json`, rebuild and open a pull request.
The top page and the submit page then say that new submissions are paused. Set it back to `false` to reopen.

### Announcing a change to the policies

A change that takes away or narrows a right of authors or readers, or adds a duty, is announced at least 14 days before it takes effect.
Set `"termsNotice": { "text": "What changes, in one or two sentences.", "from": "YYYY-MM-DD" }` in `site.json`, rebuild and open a pull request; the top page shows it.
Merge the change itself on or after that date, then set `termsNotice` back to `null`.
Every change to a policy, narrowing or not, also gets an entry in `data/policy-changes.json` on the day it is published or announced; the build turns it into the Atom feed `policies/changes.xml`, which carries the changes to the policies and nothing else. The check fails if a policy's "Last updated" date has no entry.

### Withdrawing a record

Follow the [Withdrawal Policy](policies/withdrawal.md). A withdrawal issue runs `tools/withdraw.js`, which checks that the account asking belongs to an author.
The author chooses withdrawal or removal. For withdrawal, the check posts the record as it is after withdrawal: replace the record with it, delete its files in `data/pdf/`, rebuild and open a pull request that closes the issue.
For removal, label the verified issue `upheld`: `tools/removal.js` removes the record as for an upheld removal request, and empties, closes and locks the withdrawal issue too.

### Recording a published version

Follow "When the work is published" in the [Submission Policy](policies/submission.md). A published-version issue runs `tools/published.js`, which checks that the account reporting belongs to an author
and that the DOI is a journal article, a conference paper, a book chapter or a book that shares an author with the record, and posts the record with its `published` object.
Replace the record with it, rebuild and open a pull request that closes the issue. The preprint stays listed.
When the weekly check reports a new retraction or correction notice on a published version, add it to `published.updates` with its type, DOI and date.

### What runs by itself

Every automatic step is listed, with when it runs, what it reads and writes and what it leaves to the operator, on the page [What runs by itself](https://sophaxis.vercel.app/automation.html) (`automation.md`).
In short: the checks of each submission, withdrawal and reported published version; the acknowledgement of removal requests, the authors' notice, and taking exposed personal data offline at once while GitHub Actions runs; the operator's decision carried out on the label `upheld` or `not-upheld`; a daily reminder of requests near 7 days; the checks on every push; IndexNow and the Internet Archive on every change; the weekly watch; and a label and one fixed comment on an issue opened with an empty body, which closes, locks and deletes nothing.
No automatic step decides on a request, uses a language model or holds a key other than the run's own GitHub token.
Every one of them runs as GitHub Actions. GitHub's terms let it restrict the use of GitHub Actions; while Actions does not run, the operator takes the steps by hand, and none of them happens at once.

### Removing a record

Follow the [Takedown Policy](policies/takedown.md). A removal issue runs `tools/removal.js` (`.github/workflows/removal.yml`).
It acknowledges the request with the day the answer is due, tells the authors in their submission issue, and, where the issue reports exposure of personal data,
takes the record page (title, authors, abstract and PDF copy) offline at once by making the record a notice under review, while GitHub Actions runs.
To decide, label the issue `upheld` or `not-upheld`; only the repository owner's label acts.
Upheld, the record becomes a notice that says only that it was removed, every automatic comment about it is deleted, and the issues that name it are emptied and closed (no automatic step locks them; from 2026-12-01 their lines of consent are first copied into the record of provision), and only the owner's account can delete them; not upheld, what was taken offline is put back from the git history.
Every change is built and checked before it is pushed to `main`. A request sent by email is handled by running the workflow by hand with the id.
Once a day, removal requests and verified withdrawals that the operator has not answered get a reminder two days before the 7 days run out.

A removed record keeps only `{ "id", "status": "removed", "removal_date" }`, with no reason, and its files in `data/pdf/` are deleted.
While a request is reviewed, the record is `{ "id", "status": "removed", "removal_date", "removal_reason": "under-review", "issue" }`.
The page keeps its address with a notice; the record leaves every list, the feed, the JSON and the sitemap.
The record stays in the git history; where the law requires it, ask GitHub to remove it from there too.

## Operator and contact

Sophaxis is operated by Takuya Nemoto. How to reach the operator is on the [Operator and contact](https://sophaxis.vercel.app/contact.html) page.
A rights holder who thinks that the name Sophaxis, or something on the site itself, infringes a right can tell the operator by [the rights holder's form](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=rights.yml), or the same form [in Japanese](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=rights-ja.yml), or in private by email to the address on the operator's ORCID record. What happens then is under "For rights holders" in the [Takedown Policy](https://sophaxis.vercel.app/policies/takedown.html#for-rights-holders).
The operator, who is at present also the only moderator, runs Sophaxis as an unpaid volunteer. It is served only within the free services of GitHub and Vercel; the operator pays personally for Claude Code, with which it is written. Sophaxis began because the operator looked for one place that lists open preprints in philosophy and in mathematics side by side, and did not find one; it is kept for the operator's own reading and for anyone who works on the same questions. Sophaxis is a continuing non-profit activity beyond a hobby; it is not a business run for income and not a for-profit organisation. Only the authors of a work can submit it, and the operator does not list a work by someone else because the operator has read it; see the [Disclaimer](https://sophaxis.vercel.app/disclaimer.html).
Sophaxis has a project page on OSF: <https://osf.io/mq7za/>, DOI [10.17605/OSF.IO/MQ7ZA](https://doi.org/10.17605/OSF.IO/MQ7ZA).
On 2026-11-01 the operator applied for Sophaxis to be listed in DOAPR, the Directory of Open Access Preprint Repositories run by COAR. Whether it is listed is DOAPR's decision. On 2026-11-17 (Japan time) Claude read DOAPR's list of repositories, <https://doapr.coar-repositories.org/repositories/>, and Sophaxis was not on it; the application is still under review. On 2026-12-03 the operator emailed DOAPR again, at the address its FAQ gives; the mailing list rejected the message, because only its subscribers can post to it, so nothing was sent.
On 2026-11-03 (Japan time) the OAI-PMH base URL, <https://sophaxis.vercel.app/oai>, passed the initial tests of the validator of the Open Archives Initiative. The Initiative stopped registering data providers on 2025-07-18, so this is a validation, not a listing.
On the same day the operator asked PhilPapers to add Sophaxis to its Open Access Gateway, the list of archives whose papers PhilPapers indexes. Each archive is vetted before it is added. PhilPapers answered that, as the works listed so far appear to be by the operator, it recommends depositing them in PhilArchive rather than adding Sophaxis to the Gateway. Sophaxis is not in the Open Access Gateway.
On the same day the operator submitted a record of Sophaxis to ROAR, the Registry of Open Access Repositories at the University of Southampton. Sophaxis has been listed there since 2026-11-06 (Japan time): <https://roar.eprints.org/27422/>.
On 2026-11-08 (Japan time) the operator asked OpenDOAR, the Directory of Open Access Repositories run by Jisc, whether Sophaxis meets its inclusion criteria. Jisc answered that a preprint server that holds the PDFs on its own server would likely meet them, and that new submissions are paused while OpenDOAR is under review, with an update promised for January 2027. Sophaxis will apply after that update; whether it is listed is OpenDOAR's decision. The application is drafted in [docs/opendoar.md](docs/opendoar.md). On 2026-12-07 (Japan time) Claude read OpenDOAR's inclusion criteria: a repository must hold at least five scholarly materials in full. On that day Sophaxis listed 3 works, each with a PDF copy on its own server, so it did not yet meet that minimum.
On 2026-11-10 (Japan time) the operator asked ASAPbio, by email, to add Sophaxis to its directory of preprint servers. Whether it is added is ASAPbio's decision. A copy of the directory, <https://asapbio.org/preprint-servers>, that Claude read on 2026-11-16 at 07:40 (Japan time) did not include Sophaxis. Later reads were stopped by the site's Cloudflare check, which Claude did not bypass.
On the same day the operator asked CORE, the aggregator of open access research at the Open University, to harvest Sophaxis through its OAI-PMH base URL. CORE answered that it reviews the request first, and once it is approved indexes the content and tells the contact; this can take up to three weeks. Whether and when it indexes Sophaxis is CORE's decision. On 2026-11-16 at 21:16 (Japan time) the operator searched CORE's data providers for "Sophaxis" in a browser, and found no match. On 2026-11-26 (Japan time) CORE's API gave a record of Sophaxis as a data provider, provider 27777, created on 2026-11-10. On the same day the operator checked CORE in a browser and found Sophaxis's records taken in, 8 research outputs, as described above the table.
Submission of the Sophaxis code to the Journal of Open Source Software (JOSS) is planned. JOSS asks for a repository that has been public for more than six months. The first commit here is from 2026-10-30, so the earliest possible submission is 2027-05-01. Nothing has been submitted yet. Whether a preprint server is within the scope of JOSS is for JOSS to decide. The code of [errata-check](https://github.com/cpsbvbng26-dotcom/errata-check), the operator's checker of errata, is to be submitted to JOSS together with it, in May 2027 or later. What JOSS asks, and what is still missing, is in [docs/joss.md](docs/joss.md).
From 2026-12-04, Sophaxis is an international NGO (an unincorporated association) run by one person. It has no legal personality and no consultative status with the United Nations. It does not ask for or accept money or donations. From 2026-12-04, the operator invites members, who pay nothing and are paid nothing ([Members: a call](https://sophaxis.vercel.app/members.html)); until one joins, Sophaxis stays run by one person. What the law says, and why, is recorded in [docs/organisation-form.md](docs/organisation-form.md) (in Japanese). On 2026-12-23 the operator decided that, for now, Sophaxis will not take a domain of its own, even as the number of listed works grows. It stays at <https://sophaxis.vercel.app/>, and its permanent identifier is at w3id.org (<https://w3id.org/sophaxis/>). The logo may change if Sophaxis grows; this is a possibility, not a plan or a promise. Any such step would be taken only within the law and announced on the top page before it takes effect.
Short answers to common questions are in the [FAQ](https://sophaxis.vercel.app/faq.html); where they differ from a policy, the policy applies.
What Sophaxis does not promise is in the [Disclaimer](https://sophaxis.vercel.app/disclaimer.html). Repositories and DOI registration agencies can read what Sophaxis takes from them on [a page of their own](https://sophaxis.vercel.app/repositories.html).

## Reusing the records

Every shown record is in `papers.json`, newest first. The fields:

| Field | Content |
| --- | --- |
| `id` | The Sophaxis id, such as `2026.0001`. It never changes and is never reused. |
| `url` | The record page. |
| `title` | The title, from the DOI metadata. |
| `authors` | Each author's `name`, and `orcid` where the metadata gives one. |
| `abstract` | The abstract. It is part of the work and stays under the work's licence. |
| `abstract_source` | `"authors"` when the DOI metadata has no abstract and the authors gave it in the submission issue; absent when the abstract comes from the DOI metadata. |
| `keywords` | The keywords from the DOI metadata, possibly empty. |
| `categories` | The fields of `site.json` the record is listed in, the main one first. |
| `license` | The SPDX id of the work's licence: `CC-BY-4.0`, `CC-BY-SA-4.0` or `CC0-1.0`. |
| `language` | Where known, the language of the work as ISO 639-3, such as `eng`. The draft from the intake takes it from the DOI metadata. |
| `versions` | Each `version` with its `doi` and `date` (YYYY-MM-DD), oldest first. |
| `listed` | The day the record was added to Sophaxis (YYYY-MM-DD). |
| `updated` | Only when the record changed later: the day of its last change on Sophaxis. |
| `pdfs` | The `version` and `url` of each PDF copy kept on Sophaxis, possibly empty. |
| `published` | Only when a later version has been published: its `doi`, `title`, `venue` (journal, proceedings or book), `date` (YYYY, YYYY-MM or YYYY-MM-DD) and `type` (journal article, conference paper, book chapter or book); `peer_reviewed` as the authors state it (true, false, or null for not stated); `evidence`, "publisher" when the publisher's metadata links the preprint and "authors" when only an author reported it; the date it was `reported`, the `issue` that reported it, and any `updates` (retraction, correction and other notices) with their type, DOI and date. |
| `collections` | Only when the moderator has put the record in one or more collections by topic: the slug of each, as in `site.json`. |
| `status` | `listed` or `withdrawn`. Removed records are left out. |
| `llm_disclosure` | The authors' statement on the use of generative models. |
| `llm_extent` | Only where the authors state it: the extent of that use, `none`, `editing`, `assistance` or `drafting`. |

The records can also be harvested with OAI-PMH 2.0, at the base URL `https://sophaxis.vercel.app/oai` (for example https://sophaxis.vercel.app/oai?verb=Identify).
- Metadata: Dublin Core (`oai_dc`). The record page, the DOI and the PDF copy are among its identifiers.
- Metadata: `oai_openaire`, the application profile of the OpenAIRE Guidelines for Literature Repositories v4. Each record is an open access preprint (COAR `c_abf2`, `c_816b`); its identifier is the record page; it is `IsIdenticalTo` the DOI of the deposited work, whose repository is the publisher; the PDF copy is its full-text file; the ORCID iD of each author is given. Every listed record validates against the guidelines' schema 4.0 (checked with `xmllint` on 2026-11-08).
- Sets: the fields, and `openaire` with every record shown, as the OpenAIRE guidelines for literature repositories (v3) ask; v4 asks for no set. The language is given as ISO 639-3 where the record has one. On 2026-12-29 (Japan time) the operator registered Sophaxis with OpenAIRE as a data source, as described above.
- Identifiers: `oai:sophaxis.vercel.app:<id>`.
- Datestamp: the later of `listed`, `updated` and the last change of the record, in days. A removed record stays, marked deleted.
- Lists are answered whole, with no resumption token.
- `tools/oai.js` makes the answers; the build writes it with the records to `site/api/oai.js`, which Vercel runs as a function.

Identify gives an `adminEmail`, set in `site.json`, because the protocol requires one. It is the same address as the one on the operator's ORCID record, where requests also go, as the [contact page](https://sophaxis.vercel.app/contact.html) says.

`feed.xml` is an Atom feed of the same records, and `cite/<id>.bib`, `cite/<id>.ris` and `cite/<id>.json` (CSL-JSON) hold the citation of each one.

## Contributing

Where each kind of contribution goes, and how to build and check a change, is in [CONTRIBUTING.md](CONTRIBUTING.md). The changes so far are in [CHANGELOG.md](CHANGELOG.md).

## Licence

Text: CC BY 4.0. Code: MIT ([LICENSE](LICENSE)). Each listed work, with its PDF copy and its abstract, keeps its own licence. The licence field of `.zenodo.json` (MIT) covers the code only. Texts by others that this repository quotes, or keeps to verify its quotations, are not licensed under CC BY 4.0 and remain their owners'.

## Use of language models

This repository was built with Claude Code (Anthropic) at the operator's request.
The operator, Takuya Nemoto, is responsible for it. Claude is not an author.

| Tool | Used for | Checked by |
| --- | --- | --- |
| Claude Code (Anthropic) | Writing the code, the pages, the policies and the checks, at the operator's request | The operator, who reads every change before merging it, and `verification/check.js`, which runs on every change |
| Claude (Anthropic), ChatGPT (OpenAI) and Grok (xAI) | Until 2026-11-29 only: pointing out problems in the public parts of a submission while it was reviewed, given by hand, as the Moderation Policy then said | The operator, who checked what a model pointed out before giving it as a reason, and took every decision |

Since 2026-11-30, nothing written by anyone other than the operator is given to a language model: no submission, comment or notice, even with consent. The operator reads every one in person, and the automatic steps are ordinary code. The language model that remains is Claude Code, with which the operator writes the code, the pages, the policies and the checks.

---

## 日本語

種類：プロジェクト　状態：運営中

Sophaxis（ソファクシス）は、哲学・数学・論理学・数理哲学・科学哲学のための、重ね合わせ型（オーバーレイ型）のプレプリントサーバーです。
著者が SSRN・arXiv・Jxiv のどれか（2026-12-06 までは Zenodo・Figshare・OSF Preprints・SocArXiv・MetaArXiv・Preprints.org・Research Square・SciELO Preprints・Qeios・ScienceOpen Preprints・Advance・KC Works も）に置いた稿を、モデレーションのうえで一覧に載せ、固定の頁を与えます。

- 受理はモデレーションであり、査読ではありません。載った稿の質は保証しません。
- 稿の中身・権利・生成モデルの開示の責任は、すべて著者が負います。法律が許す範囲で、第三者からの請求も著者の責任です。
- 読む側からも書く側からも、費用を取りません。
- 掲載先は [ROAR](https://roar.eprints.org/27422/)・[FAIRsharing](https://fairsharing.org/9430)（記録は公開、DOI は発行待ち）・[OpenAlex](https://openalex.org/S7407162645)・[Open Access Directory](https://oad.simmons.edu/oadwiki/Disciplinary_repositories) です。[CORE](https://core.ac.uk/data-providers/27777) がデータ提供元として収集しています。OpenAIRE にデータ提供元として登録しています（まだ収穫されていません）。[Wikidata](https://www.wikidata.org/wiki/Q142887686) に項目（Q142887686）があります。どれも査読ではありません。詳しくは「[Sophaxis 自体の DOI、掲載先と、審査中の登録](#sophaxis-自体の-doi掲載先と審査中の登録)」にあります。
- 2026-11-22 から、著者のだれかが、Sophaxis を提供しない 43 の国と地域に住んでいるか、投稿から掲載までのあいだにそこに滞在している作品は載せません。旅行・出張・留学のような短い滞在も含みます。そのうち 15 の国と地域は 2026-11-26 からです。欧州連合・欧州経済領域・英国・中国・タイ・ロシアなどです。一覧と、それぞれの法令は、投稿の規程の表にあります。これらの国と地域には、現地に代理人を置くことや、個人データを国内に保存することなどを求める法令があり、Sophaxis はそれを満たせないためです。国籍・人種・民族によるものではなく、国籍は読みません。2026-12-01 からは、投稿の規程の突き合わせの受付のとおり、著者の ORCID の公開記録にもよります。2026-12-10 からは、掲載のあとで著者がそこに住むか滞在していると運営者が知ったときも、7 日のあいだ著者に聞いたうえで記録を削除します。それまでは、著者が撤回か削除を求めない限り、その記録は載ったままです。
- 言語モデルなどの生成モデルを使った稿は、使い方の開示を条件に受けます。画像や図を作るモデルも同じです。生成モデルは著者になれません。
- DOI の付与はしません。DOI は置いた先のリポジトリが付けます。
- 検索エンジンが本文を読めるように、預け先が許す場合は PDF を変えずに写して置きます。
- 検索、分野ごとの一覧、著者ごとの頁（ORCID iD のある著者）、新着の Atom フィード、記録の JSON、APA・Chicago・BibTeX の引用形式があります。
- 引用は BibTeX・RIS・CSL-JSON のファイルでも取り出せます。記録の JSON の項目は、上の英語の節に書いてあります。
- 論文の頁には、関連する記録、誤りを報告する窓口、Internet Archive の保存版へのリンクがあります。
- main への push で sitemap が変わると、新しい頁が公開されるのを待ってから、IndexNow を受ける検索エンジン（Bing・Yandex・Naver・Seznam など）に、新しく載った論文の頁と PDF の写し、変わった頁、sitemap から外れた頁（削除した記録など）を知らせます（`tools/indexnow.js`）。新しい頁と変わった頁は、著者全員が同意していれば、その場で Internet Archive にも保存します。外れた頁は保存しません。削除の自動処理が push したときも、同じことをその場で行います。送るのはそれらとトップの頁の URL だけです。ORCID iD を含む著者の頁の URL は送りません。
- 自動で動く手順は、いつ動き、何を読み、何を書き、何を運営者に残すかとともに、[自動で動く手順](https://sophaxis.vercel.app/automation.ja.html)の頁にすべて挙げています。どの手順も依頼の判断はせず、言語モデルを使わず、実行ごとに GitHub が渡すトークンのほかに鍵を持ちません。
- Google は IndexNow を受けません。Google には、`robots.txt` が示し、Google Search Console に登録した sitemap から読ませます。
- 言語モデルと、それを使う検索のために、`llms.txt`（https://sophaxis.vercel.app/llms.txt）と `llms-full.txt` を置いています。`llms.txt` は `site.json` と記録から取った事実と、すべての規程と頁へのリンクです。`llms-full.txt` は、すべての規程と頁を、頁と同じ Markdown から一字一句そのまま収めたものです。どちらも `build.js` が作り、食い違うときは規程が優先すると書き、メールアドレスは載せません。
- 投稿は DOI と ORCID iD を入れる形です。題・著者・要旨・ライセンス・版は、DOI の登録情報から取ります。
- 確かめが通った投稿には、預け先の登録情報についての助言も返します（[deposit-check](https://github.com/cpsbvbng26-dotcom/deposit-check) による、要旨やライセンスの欠けなど）。助言は掲載の可否を決めません。
- Sophaxis は個人で運営しているため、参加のハードルを極端に高くしています。2026-12-10 から、新しい作品には、最初の DOI から 12 か月、DOI のメタデータにある 400 字以上の要旨、著者のだれかの作品が載ってから 180 日、研究者二人の紹介が要ります。二人はそれぞれ学術誌の論文・本の章・本を 5 件以上持ち、ORCID iD でも GitHub のアカウントでも別の人で、互いにも投稿者ともいまの組織の重なりが無いことが要ります。すでに載っている作品の著者にも、運営者自身の投稿にも掛かります。自動の確認は、すでに読んでいる公開の記録から確かめ、これまでより多くの個人情報を求めません。Sophaxis は無料のままです（[投稿の規程](policies/submission.ja.md#高いハードル)）。
- 2026-12-07 から、その日以後に issue を開いた新しい作品は、SSRN・arXiv・Jxiv に預けたものだけを受け付けます。その日より前に開いた issue は、15 の預け先の一覧で判断します。すでに載っている作品は載ったままで、その新しい版は、作品が載っている預け先から受け付けます。運営者は、エルゼビア・コーネル大学・JST（科学技術振興機構）を信頼できる機関・出版社と定め、Sophaxis は、運営者がそれらに結び付ける SSRN・arXiv・Jxiv を受け付けます。運営者の定めで、ほかの預け先の評価でも、三つの組織の推薦でもなく、三つの組織は Sophaxis と提携していません。三つの結び付きのうち、記録した出どころで読めたのは arXiv だけです。arXiv の案内の頁（GitHub の `arXiv/arxiv-docs`、コミット `a536f556`、2026-11-23 に読んだもの）は、arXiv が 2026 年 7 月 1 日に独立の非営利の組織になったことと、「arXiv, Inc. was legally established by two founding Members: the Simons Foundation and Cornell University」を書いています。Sophaxis が保っている SSRN の案内の頁は、エルゼビアのサポートのサイトから配られています。それは配られている場所を示すだけで、SSRN をだれが運営しているかは示しません。SSRN と Jxiv をだれが運営しているかを書いた出どころは記録になく、この二つの結び付きは運営者の定めで、Sophaxis が確かめた事実ではありません。
- 投稿できるのは著者本人だけです。ORCID の記録に投稿者の GitHub アカウントへのリンクがあり、その ORCID iD がその稿の著者のものであることを、自動の検査で確かめます。

### 運営理念・声明

Sophaxis には運営理念・声明があります。運営する目的と、この声明の性格を述べた初めの二つの条を、そのまま載せます。
載せた条で「現在」と書いたことは、声明の頁の最終更新の日の時点のことです。

#### 目的

Sophaxis は、哲学と数学、そしてその周辺の分野（論理学、数理哲学、科学哲学）のプレプリントを並べる場です。
並べた作品の集まりを本棚にたとえれば、Sophaxis は、誰もが料金を払わずに手に取れる本棚です。
運営者は、現在、この本棚を無償で運営しています。
それによって、学術の成果に触れる機会を広げ、社会により良い影響を与えることを目的としています。

#### この声明の性格

1. この声明は、運営の考え方を述べたものです。
2. この声明は、[利用規約](./policies/terms.ja.md)と[各規程](./policy.ja.md)の条項ではありません。それ自体で、運営者にも、著者・読者その他の利用者にも、権利や義務を生じさせません。
3. この声明と、利用規約・各規程とが食い違うときは、利用規約・各規程が適用されます。
4. 「より良い影響」は、運営者が目指すものです。その影響が生じることを、約束も保証もしません。
5. この声明は、法的な助言ではありません。

声明の全文は、サイトの[運営理念・声明](https://sophaxis.vercel.app/mission.ja.html)と、このリポジトリの [mission.ja.md](mission.ja.md) にあります。英語の文は [mission.md](mission.md) です。訳と英語の文が食い違うときは、英語の文が適用されます。

### Sophaxis 自体の DOI、掲載先と、審査中の登録

[OSF のプロジェクトの頁](https://osf.io/mq7za/)が Sophaxis を説明し、DOI を与えています。DOI は [10.17605/OSF.IO/MQ7ZA](https://doi.org/10.17605/OSF.IO/MQ7ZA) です。
この DOI が指すのは、プロジェクトとしての Sophaxis です。載っている稿ではありません。Sophaxis そのものを挙げるときに引きます。

コードと記録は、版を出すたびに Zenodo に保存しています。版 1.0.0 の DOI は [10.5281/zenodo.24033372](https://doi.org/10.5281/zenodo.24033372) です。すべての版に共通する DOI は [10.5281/zenodo.24033371](https://doi.org/10.5281/zenodo.24033371) で、いちばん新しい版を指します。ソフトウェアとして挙げるときは、こちらを引きます。次の版からは、そのとき載っている作品のすべての版の DOI を、保存版の関連識別子に、もとにしたものとして挙げます（`.zenodo.json` の `isDerivedFrom`）。記録と PDF の写しは、それらの作品から取っているためです。Zenodo で版を出すのは運営者です。

Sophaxis の恒久的な識別子が w3id.org にあります（<https://w3id.org/sophaxis/>）。
運営者の GitHub のアカウントから w3id.org のリポジトリに出した pull request（perma-id/w3id.org #7626）で求め、2026-12-22（日本時間）にマージされました。
2026-12-22 に、Claude が検索の取り寄せの経路でこの所在を引き、Sophaxis のトップの頁が返りました。転送先の所在そのものは、ここからは見られませんでした。
2027-01-02 に、同じ経路で <https://w3id.org/sophaxis/2026.0002> を引き、Sophaxis:2026.0002 の記録の頁が返りました。
w3id.org/sophaxis/ の後ろに Sophaxis の番号を付けた所在は、その記録の頁に着きます。
この識別子は転送です。掲載でも査読でもありません。

Zenodo に Sophaxis のコミュニティを置いています。2026-11-07 に開きました（<https://zenodo.org/communities/sophaxis>）。Sophaxis に載っている稿のうち、Zenodo にあるものを集めています。入れるのは、同じ版が Sophaxis に載っているものだけです。追加はどれも審査を経ます。2026-12-07 からは、Zenodo にだけ預けた新しい作品は Sophaxis が受け付けないので、その記録を足す依頼は断ります。すでに載っている作品と、Zenodo にあるその新しい版の記録は、これからも足せます。投稿の規程が国と地域ごとに示す日（2026-11-22、そのうち 15 の国と地域は 2026-11-26）から、著者のだれかが Sophaxis を提供しない国と地域（投稿の規程の表にあります）に住んでいる作品については、記録を足す依頼を断ります。その作品は Sophaxis に載らないためです。依頼そのものは、CERN の規約のもとで Zenodo に残ります。コミュニティは Zenodo の利用者なら誰でも開けるもので、Zenodo との提携ではありません。Zenodo が Sophaxis を推薦しているわけでもありません。

2026-11-26 に、Claude が Zenodo の API（<https://zenodo.org/api/communities/sophaxis/records>）でコミュニティを読みました。記録 2026.0003 と 2026.0004 が載せている版の記録のほかに、記録 2026.0005 が載せていた版の記録が、まだ入っていました。記録 2026.0005 は、Sophaxis が 2026-11-23 に削除しています。Zenodo の OAI-PMH の口にあるコミュニティの集合（`user-sophaxis`）は、同じ作品の前の版も返しました。Sophaxis が載せたことのない版です。その版のメタデータと、その作品のすべての版を指す DOI のメタデータは、Zenodo でも DataCite でも、記録 2026.0005 の頁（<https://sophaxis.vercel.app/abs/2026.0005.html>）を同一のもの（`IsIdenticalTo`）として挙げたままでした。この頁は、いまは削除の告知です。Zenodo は、その版の記録を最後に変えた時を 2026-11-23 の 13:12（UTC）としています。同じ日の 14:06（UTC）の削除のコミットより前です。コミュニティとその記録のメタデータは、運営者の Zenodo のアカウントからしか変えられません。Claude は、そのアカウントに触れられません。

サウサンプトン大学の Registry of Open Access Repositories（ROAR）に、2026-11-06（日本時間）から載っています（<https://roar.eprints.org/27422/>）。
FAIRsharing（データとメタデータの標準、データベース、リポジトリの登録簿）に、2026-12-19（日本時間）から記録が公開されています（[記録 9430](https://fairsharing.org/9430)）。2026-12-23（日本時間）に読んだときは、FAIRsharing のキュレーターの審査待ちで、DOI は発行待ちでした。2026-12-25（日本時間）に読んだときは、審査待ちの表示は消えていて、同じ日に FAIRsharing のキュレーターが記録を編集していました。DOI はまだ発行待ちでした。頁は状態をスクリプトで描くため、Claude は読めませんでした。どちらも運営者の側でブラウザから読みました。
OpenAlex に、Source として登録されています（[S7407162645](https://openalex.org/S7407162645)）。
2026-12-21（日本時間）に、Claude が OpenAlex の公開の API を読みました。OpenAlex は、記録 2026.0002・2026.0003・2026.0004 の頁を、それぞれの作品の所在の一つとして挙げています。同じ日、Source の頁には、まだ反映されていませんでした。OpenAlex に所在が載ることは、査読ではありません。
Wikidata に、Sophaxis の項目 [Q142887686](https://www.wikidata.org/wiki/Q142887686) があります。プレプリントサーバー（Q45787211）として、サイト、2026-10-30 に始まったこと、創った人（運営者の項目 [Q139590485](https://www.wikidata.org/wiki/Q139590485)）、国（日本）を持っています。Claude が 2026-12-29（日本時間）に読みました。最後に変わったのは 2026-12-23 です。項目は審査ではありません。
2026-11-23 に、運営者が ROAR の記録の説明を書き換えました。Claude は同じ日に、記録の頁でその文を読みました（Last Modified: 23 Nov 2026 07:40）：「Sophaxis is an overlay preprint server for philosophy and mathematics, run by one individual. Each record points to a deposit with a DOI and is listed after moderation, not peer review. From 2026-12-07, new works are accepted only from SSRN, arXiv or Jxiv; works listed before then stay listed. It charges nothing to authors or readers. The records are exposed through OAI-PMH 2.0 (oai_dc and oai_openaire).」前の説明は、Figshare を含む三つの預け先の名を挙げ、どの記録にも PDF の写しがあると書いていました。

英国のオープン大学が運営するオープンアクセスの論文の索引 CORE に、データ提供元として登録されています（提供元 27777）。CORE の記録は 2026-11-10 に作られています。CORE の API は、この記録を <https://api.core.ac.uk/v3/data-providers/27777> で返します。2026-11-26 に `sources.yml` がそれを取り寄せ、SHA-256 と、ここに引く部分を残しました：「"id":27777,"openDoarId":0,"name":"Sophaxis"」「"metadataFormat":"oai_dc","createdDate":"2026-11-10T00:00:00+00:00"」「"type":"REPOSITORY"」。
2026-11-26 の 20:24（日本時間）に、運営者が CORE のこの提供元の頁（<https://core.ac.uk/data-providers/27777>）をブラウザで確かめ、Sophaxis の記録が取り込まれていました。頁には 8 件の研究成果が出ていました。運営者が題を見たのは、そのうちの 5 件です。載っている記録 2026.0002・2026.0003・2026.0004 と、削除した記録 2026.0001・2026.0005 の題でした。Sophaxis がこれまでに与えた番号は 2026.0001 から 2026.0008 の 8 件で、そのうち 5 件を削除しています。OAI-PMH の口は、削除した記録を削除済みとして示し、削除済みの記録を保つと宣言しています（`persistent`）。削除した記録を CORE が外すかどうかと、その時期は、CORE が決めます。CORE の連絡先の頁（<https://core.ac.uk/about>）は、論文の更新や削除の求めについて「Please submit your request on the article update page」と書き、ほかの問いのためのメールの宛先については「Such requests will not be answered through this route.」と書いています。 2027-01-01（日本時間）に運営者が頁を確かめ直すと、研究成果 3 件、全文 3 件、メタデータ 3 件が出ていました。削除した記録は、もう数に入っていません。これは運営者の報告のとおりです。CORE の頁は Claude の求めを拒むので、Claude は読めていません。

2026-12-29（日本時間）に、運営者が Sophaxis を、欧州のオープンサイエンスの基盤 OpenAIRE にデータ提供元として登録しました（`openaire____::bb09a19859f2861df79b5b1348e626d2`）。OpenAIRE の検証は、機関・分野の書庫向けの手引き（4.0）で、OAI-PMH の窓口に、中身 100・利用 100 の点を付けました。エラーは 0 件、警告は 19 件で、どれも任意か推奨の欄です。その日の時点で、OpenAIRE はまだ Sophaxis を収穫していません。どれも運営者の報告です。頁はサインインが要り、Claude は読めませんでした。登録は審査ではありません。運営者が求めたので、2026-12-29 から、ここの冒頭とサイトのトップの頁の掲載先の行に、まだ収穫されていない登録として OpenAIRE を挙げています。リンクは付けていません。2026-12-29 に、サインインせずに OpenAIRE の Graph API で調べると、Sophaxis という名のデータ提供元は見つからず（`numFound` 0）、id では 404 が返りました。OpenAIRE Explore に Sophaxis の頁はまだありません。頁ができたら、リンクを付けます。

2026-11-09（日本時間）から、Open Access Directory の [Disciplinary repositories](https://oad.simmons.edu/oadwiki/Disciplinary_repositories) の頁で、Philosophy と Mathematics の二つの節に Sophaxis が載っています。この一覧は、シモンズ大学の図書館情報学の大学院が運営し、独立した編集委員会が監督しています。編集できるのは、編集者が承認したアカウントだけです。2026-11-03 に申請した運営者のアカウントが承認され、運営者が項目を足しました。寄稿者向けの案内には、項目が載る前に一件ずつ審査する手順は書かれていないので、この掲載は Sophaxis の審査ではありません。2026-11-17 に運営者が頁の履歴を確かめました。項目は消されていませんでした。 この頁は、いま冒頭で「We have retired this list and stopped updating it.」と述べています。Claude が 2026-12-15 の写しで読みました。Sophaxis の項目は残っています。
2026-11-23 に、運営者は、二つの節の項目を次の行に書き換えたと伝えています：`* [https://sophaxis.vercel.app/ Sophaxis]. An overlay preprint server for philosophy and mathematics, run by one individual. From 2026-12-07, new works are accepted only from SSRN, arXiv or Jxiv; works listed before then stay listed. Free to authors and readers.` この頁は、ここからは HTTP 403 で読めませんでした。Claude が確かめたものではなく、運営者の知らせです。

ほかに、次の登録簿に申請しています。こちらはまだ載っていません。載せるかどうかは、それぞれが決めます。日付は日本時間です。状態は 2026-11-17 の時点のものです。行に日付を書いたものは、その日の時点のものです。

| 登録先 | 何か | 申請日 | 状態 |
| --- | --- | --- | --- |
| DOAPR（COAR） | オープンアクセスのプレプリントリポジトリの一覧 | 2026-11-01 | 審査中 |
| OpenDOAR（Jisc） | オープンアクセスのリポジトリの一覧 | 2026-11-08 | 問い合わせ済み。基準を満たす見込みだが、新しい登録は 2027 年 1 月の案内まで止まっている。基準は全文の資料を五つ以上求め、2026-12-07 の掲載はそれに届かない |
| ASAPbio | プレプリントサーバーとその方針の一覧 | 2026-11-10 | 依頼済み（メール）。2026-11-16 の時点で載っていない |

2026-11-03 に依頼した PhilPapers は、Sophaxis を Open Access Gateway に加えませんでした。その答えは下に記してあります。

貢献の窓口と、変更を確かめる手順は [CONTRIBUTING.md](CONTRIBUTING.md) に、これまでの変更は [CHANGELOG.md](CHANGELOG.md) にあります（どちらも英語）。

運営は根本卓哉です。
Sophaxis の名や、サイトそのものにあるものが権利を侵していると考える権利者は、[権利者の知らせの様式](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=rights-ja.yml)（[英語版](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=rights.yml)）か、運営者の ORCID の記録にあるアドレスへのメールで、運営者に知らせることができます。そのあとの扱いは、[削除の規程](https://sophaxis.vercel.app/policies/takedown.ja.html#権利者の方へ)の「権利者の方へ」にあります。
運営者は、現在ただ一人のモデレーターを兼ね、無報酬のボランティアとして運営しています。配信は GitHub と Vercel の無料の範囲だけで行っています。サイトとコードを書く Claude Code の利用料は、運営者が個人で払っています。哲学と数学の公開済みのプレプリントを並べて載せる場を探し、見つからなかったことが始まりです。運営者自身が読むためであり、同じ問いを考える人のためでもあります。ほかのアーカイブを評価するものではありません。Sophaxis は、趣味の範囲を超えて続ける非営利の活動で、収入を得るための事業でも、営利団体でもありません。載せるのは、著者本人が投稿した論文だけです。運営者が読んだからといって、他人の論文を載せることはありません。営利ではなく、投稿料も閲覧料も広告もありません。詳しくは [免責事項](https://sophaxis.vercel.app/disclaimer.ja.html) にあります。
OSF にプロジェクトの頁があります（<https://osf.io/mq7za/>、DOI [10.17605/OSF.IO/MQ7ZA](https://doi.org/10.17605/OSF.IO/MQ7ZA)）。2026-11-01 に、COAR が運営する DOAPR（Directory of Open Access Preprint Repositories）への掲載を申請しました。掲載するかどうかは DOAPR が決めます。2026-11-17（日本時間）に、Claude が DOAPR のリポジトリの一覧（<https://doapr.coar-repositories.org/repositories/>）を読みました。Sophaxis は載っていませんでした。申請は審査中のままです。2026-12-03 に、運営者が DOAPR の FAQ にあるアドレスへ、もう一度メールを送りました。そのメーリングリストは購読者しか投稿できず、メールは配られずに拒否されました。
2026-11-03（日本時間）に、OAI-PMH の入口（<https://sophaxis.vercel.app/oai>）が Open Archives Initiative の検証ツールの初期テストを通りました。この組織は 2025-07-18 にデータ提供者の登録を終えています。これは検証であって、一覧への掲載ではありません。
同じ日に、PhilPapers に、Open Access Gateway へ Sophaxis を加えるよう依頼しました。PhilPapers が論文を索引するアーカイブの一覧です。加える前に一件ずつ審査があります。PhilPapers の答えは、これまでに載った作品は運営者のものと見えるので、Sophaxis を Gateway に加えるより、論文を PhilArchive に直接置くことを勧める、というものでした。Sophaxis は Open Access Gateway に入っていません。
同じ日に、サウサンプトン大学の Registry of Open Access Repositories（ROAR）に、Sophaxis の記録を出しました。2026-11-06（日本時間）から載っています（<https://roar.eprints.org/27422/>）。
2026-11-08（日本時間）に、Jisc が運営する OpenDOAR（Directory of Open Access Repositories）に、Sophaxis が掲載の基準を満たすかを問い合わせました。Jisc からは、PDF を自分のサーバーに置くプレプリントサーバーなら基準を満たす見込みが高いこと、OpenDOAR を見直すあいだ新しい登録を止めていて、2027 年 1 月に案内を出すことの返事がありました。その案内のあとに申請します。載せるかどうかは OpenDOAR が決めます。申請の文は [docs/opendoar.md](docs/opendoar.md) に下書きしてあります。2026-12-07（日本時間）に、Claude が OpenDOAR の掲載の基準を読みました。リポジトリは、学術の資料を少なくとも五つ、全文で持たなければなりません。その日に Sophaxis が載せていた作品は 3 件で、どれも PDF の写しを自分のサーバーに置いていました。基準の下限には、まだ届いていません。
2026-11-10（日本時間）に、ASAPbio に、プレプリントサーバーの一覧へ Sophaxis を加えるようメールで依頼しました。加えるかどうかは ASAPbio が決めます。2026-11-16 の 07:40（日本時間）に Claude が読んだ一覧（<https://asapbio.org/preprint-servers>）には、Sophaxis は載っていませんでした。そのあとの読み取りは、サイトの Cloudflare の確認で止まりました。Claude は、この確認を迂回していません。
同じ日に、英国のオープン大学が運営するオープンアクセスの論文の索引 CORE に、OAI-PMH の入口から Sophaxis を収集するよう依頼しました。CORE からは、まず依頼を審査し、認めたあとに収集して連絡先に知らせること、それに最長で 3 週間かかることの返事がありました。収集して索引に載せるかどうかと、その時期は、CORE が決めます。2026-11-16 の 21:16（日本時間）に、運営者がブラウザで CORE のデータ提供者を「Sophaxis」で検索しました。一致するものはありませんでした。2026-11-26（日本時間）に、CORE の API が、Sophaxis をデータ提供元とする記録を返しました。提供元 27777 で、2026-11-10 に作られたものです。同じ日に、運営者が CORE をブラウザで確かめ、Sophaxis の記録が取り込まれていました。研究成果は 8 件でした。詳しくは表の上に書いたとおりです。
Sophaxis のコードを、Journal of Open Source Software（JOSS）に投稿することを計画しています。JOSS は、公開から 6 か月を超えたリポジトリを求めます。ここの最初のコミットは 2026-10-30 なので、最短で 2027-05-01 です。まだ投稿していません。プレプリントサーバーが JOSS の範囲に入るかどうかは、JOSS が決めます。運営者の正誤表を検査するソフトウェア [errata-check](https://github.com/cpsbvbng26-dotcom/errata-check) も、これと一緒に、2027 年 5 月以降に JOSS へ投稿します。JOSS が求めることと、まだ足りないことは [docs/joss.md](docs/joss.md)（英語）にあります。
2026-12-04 から、Sophaxis は、運営者一人が運営する国際 NGO（任意団体）です。法人格はありません。国際連合の協議資格は持っていません。Sophaxis は、資金も寄付も求めず、受け取りません。2026-12-04 から、運営者は構成員を募ります。構成員は何も払わず、報酬も受け取りません（[構成員の募集](https://sophaxis.vercel.app/members.ja.html)）。構成員が加わるまで、Sophaxis は運営者一人が運営します。法令の読みと理由は [docs/organisation-form.md](docs/organisation-form.md) に記録しています。2026-12-23 に、運営者が、当面は Sophaxis に独自のドメインを取らないと決めました。収録が増えても同じです。配信は <https://sophaxis.vercel.app/> のままで、恒久的な識別子は w3id.org にあります（<https://w3id.org/sophaxis/>）。ロゴは、規模が大きくなったときに変える可能性があります。これは可能性であり、計画でも約束でもありません。こうした変更は法令の範囲でだけ行い、効力が始まる前にトップの頁で告知します。

### 言語モデルの利用

このリポジトリは、運営者の求めに応じて Claude Code（Anthropic）で作りました。運営者の根本卓哉が責任を負います。Claude は著者ではありません。

| 道具 | 使ったところ | 確かめた人 |
| --- | --- | --- |
| Claude Code（Anthropic） | 運営者の求めに応じた、コード・頁・規程・検査を書くこと | 運営者（すべての変更を、マージする前に読みます）と、変更のたびに走る `verification/check.js` |
| Claude（Anthropic）・ChatGPT（OpenAI）・Grok（xAI） | 2026-11-29 まで：審査のあいだ、投稿の公開されている部分を手で渡し、問題を指摘させること（当時のモデレーションの規程のとおり） | 運営者（モデルの指摘を、理由に挙げる前に確かめ、すべての判断を自分で行いました） |

2026-11-30 から、運営者のほかの人が書いたものは、言語モデルに渡しません。投稿も、コメントも、知らせも、同意があっても渡しません。運営者がすべてを自分で読み、自動の手順は通常のコードです。残る言語モデルは Claude Code で、運営者はこれでコード・頁・規程・検査を書きます。
