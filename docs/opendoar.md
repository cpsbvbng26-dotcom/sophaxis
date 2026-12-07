# Draft: the application to OpenDOAR

Draft, not sent. Prepared on 2026-11-11 and brought up to date on 2026-11-23 and on 2026-12-07, for the day OpenDOAR takes new submissions again; Jisc said it would give an update in January 2027.

This page adds no rule; the [policies](../policy.md) govern. Whether Sophaxis is listed is OpenDOAR's decision.

## Before sending

- On 2026-12-07 (Japan time) Claude read OpenDOAR's inclusion criteria, <https://opendoar.ac.uk/help/inclusion-criteria>, and Jisc's form for registering a repository, <https://www.jisc.ac.uk/forms/register-your-repository-in-opendoar>, through a search service. The copies it gave were taken on 2026-11-25 for the criteria and on 2026-10-01 for the form, so the form may since have closed with the pause. The answers below follow the fields of that copy of the form. The review may change the criteria and the form.
- Each fact below is checked against the site on the day the application is sent, and this page is changed first if one has changed.
- The form asks for the email address of the person who applies. It is the address on the operator's ORCID record, and it is not written here.
- The form's own contact address for the repository must be a generic one. Sophaxis has none, so that field, which is optional, stays empty.
- The README, in both languages, records the date of the application in the table of registrations, and nothing about the outcome until OpenDOAR answers.

## The inclusion criteria

As read on 2026-12-07, OpenDOAR lists a repository whose materials are free to read, need no registration or login, and are there in full, not only as abstracts or metadata.
Some restricted or metadata-only records are allowed, but the site must hold at least five scholarly materials in full.
The site must be reliably accessible worldwide.
OpenDOAR does not list an electronic journal, an aggregator that only links to open access content on other sites, or a library catalogue.

- Free, with no login: Sophaxis charges nothing, and no page or PDF asks for an account.
- In full: on 2026-12-07 Sophaxis listed 3 works, and each had an unmodified PDF copy on Sophaxis's own server. That is fewer than five, so Sophaxis did not yet meet the minimum on that day. Whether and when it does depends on the works submitted to it.
- Not only links: each listed work has its PDF copy on Sophaxis's own server. Jisc's answer of 2026-11-08 said a preprint server that holds the PDFs on its own server would likely meet the criteria.
- Not a journal: Sophaxis moderates and does not peer review, and it publishes no journal.

## The answers

The fields of the form, in its order, with the answer for each. A field the form does not ask is left out.

- Name: Sophaxis
- Address: https://sophaxis.vercel.app/
- OAI-PMH base URL: https://sophaxis.vercel.app/oai
- Type: Disciplinary, of the form's choices (Institutional, Disciplinary, Aggregating, Governmental, Multi-institutional); an overlay preprint server
- Software: Other, of the form's list. Its own static site generator in Node.js, with no dependencies; the OAI-PMH interface runs as a function on Vercel. The code is MIT, at https://github.com/cpsbvbng26-dotcom/sophaxis.
- Content types: Reports and working papers. The form has no box for preprints, and this is the nearest; every listed work is a preprint.
- Subject areas: Arts and humanities; Mathematics
- Open access policy: Yes. [Licence Policy](https://sophaxis.vercel.app/policies/licences.html), [Copyright Policy](https://sophaxis.vercel.app/policies/copyright.html)
- Organisation: Sophaxis, from 2026-12-04 an international NGO (an unincorporated association) with no legal personality. One person runs it, unpaid: Takuya Nemoto (ORCID 0009-0000-1406-0547).
- Organisation URL: https://sophaxis.vercel.app/
- Country: Japan
- Name of the person who applies: Takuya Nemoto. Their organisation: Sophaxis. Repository manager: Yes.

Further facts, for any field that asks:

- Metadata formats: `oai_dc` and `oai_openaire`
- Subjects: Philosophy, Mathematics, Logic, Philosophy of Mathematics, Philosophy of Science
- Interface: English, with Japanese translations of the policies and of the main pages
- Began: 2026-10-30
- Identifiers of Sophaxis itself: the OSF project, DOI 10.17605/OSF.IO/MQ7ZA; the code and the records at Zenodo, DOI 10.5281/zenodo.24033371 (every version).

## Description

Sophaxis is a free overlay preprint server for philosophy, mathematics, logic, the philosophy of mathematics and the philosophy of science. Authors deposit a preprint with a DOI in an open repository, from 2026-12-07 in SSRN, arXiv or Jxiv, and submit it with their ORCID iD; after moderation, Sophaxis gives it a record page, and keeps an unmodified copy of the PDF on its own server where the repository and the licence allow. Acceptance is moderation, not peer review. It charges nothing, to authors or to readers.

## Policies

- Full texts: an unmodified PDF copy of the deposited version, where the repository allows it; otherwise the record links the repository. Every listed work is under CC BY 4.0, CC BY-SA 4.0 or CC0 1.0, and its copy keeps that licence. [Licence Policy](https://sophaxis.vercel.app/policies/licences.html), [Copyright Policy](https://sophaxis.vercel.app/policies/copyright.html).
- Metadata: the record data in the OAI-PMH interface, `papers.json` and `feed.xml` may be reused freely. The abstracts keep the licence of each work.
- Submission: only an author of a work can submit it, by a public issue. From 2026-12-07, a new work is accepted only from SSRN, arXiv or Jxiv; a listed work stays listed, and a new version of it is accepted from the repository where it is listed. An automatic check confirms the DOI and the licence, and confirms each author whose ORCID iD is in the DOI metadata through a GitHub account that the author's ORCID record links; each co-author confirms their consent from such an account. A first submission also needs a researcher who vouches for it; from 2026-12-10, every new work needs two, and the higher barriers of the Submission Policy apply, because Sophaxis is run by one individual. The operator decides. From 2026-12-01, authors must be 16 or older. [Submission Policy](https://sophaxis.vercel.app/policies/submission.html), [Moderation Policy](https://sophaxis.vercel.app/policies/moderation.html).
- Where it is offered: Sophaxis does not list work by an author in a place that the Submission Policy names, or, from 2026-11-29, where the operator judges that offering it would not conform to the law of that place. From 2026-12-01 this is checked against the countries in the authors' public ORCID records; nationality is never read. From 2026-12-10, a listed record is also removed under the Takedown Policy, after a 7-day hearing, once the operator learns that an author lives or stays there after the listing, and the authors report such a move or stay.
- Preservation: a withdrawn record stays, marked as withdrawn; a removed record keeps its Sophaxis id. The code and the records are archived at Zenodo with each release. [Withdrawal Policy](https://sophaxis.vercel.app/policies/withdrawal.html), [Takedown Policy](https://sophaxis.vercel.app/policies/takedown.html).
- Privacy: [Privacy Policy](https://sophaxis.vercel.app/policies/privacy.html).
- Fees: none.
