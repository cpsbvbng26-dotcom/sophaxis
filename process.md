# From submission to listing

Last updated: 2026-12-01.

Japanese: [投稿から掲載まで（日本語訳）](./process.ja.md). It is a translation; where the two differ, the English text applies.

This page follows one submission from start to finish.
The rules themselves are in the [Submission Policy](./policies/submission.md) and the [Moderation Policy](./policies/moderation.md); where this page differs, they apply.

The whole path is drawn first, on one page. The paragraph under the drawing says the same in words.

<!-- flow -->

## Before you start

You need four things. The [checklist](./checklist.md) gathers the rest of what a submission needs.

1. A preprint deposited, with a DOI, in SSRN, arXiv or Jxiv from 2026-12-07, or, until 2026-12-06, also in Zenodo, Figshare, OSF Preprints, SocArXiv, MetaArXiv, Preprints.org, Research Square, SciELO Preprints, Qeios, ScienceOpen Preprints, Advance or KC Works. From 2026-11-23, at least six months must have passed since the first DOI of the work was registered, as the [Submission Policy](./policies/submission.md) sets out.
2. CC BY 4.0, CC BY-SA 4.0 or CC0 1.0 on the deposit, so that it appears in the DOI metadata.
3. An [ORCID](https://orcid.org) iD. Registration is free.
4. A [GitHub](https://github.com) account. Registration is free.

Every author of the work must agree to the listing.
From 2026-11-23, a first submission also needs a researcher to vouch for it, with a journal article, a book chapter or a book, as the [Submission Policy](./policies/submission.md) sets out.
Sophaxis is run by one individual, so its barriers to participation are deliberately set extremely high. From 2026-12-10, a new work needs 12 months since its first DOI, an abstract of at least 400 characters in the DOI metadata, 180 days since a work of any of its authors was listed, and two researchers who vouch, each with at least 5 journal articles, book chapters or books, as [Higher barriers](./policies/submission.md#higher-barriers) sets out.
If you used language models or other generative models, note which tools you used and what for.
From 2026-11-24, the form also asks for statements on funding, on competing interests, and on human participants and research ethics, and, as an option, where the data and code are.

## Step 1. Find your GitHub username

A submission is a GitHub issue: a public post in the Sophaxis repository, with comments below it.
If you have no GitHub account, create one at [github.com/signup](https://github.com/signup).

Your username is the last part of the address of your GitHub profile, `https://github.com/<your username>`.
After you sign in, it also appears in the menu under your picture at the top right.

## Step 2. Link your ORCID record to GitHub

1. Sign in at [orcid.org](https://orcid.org). Your ORCID record opens; your ORCID iD is the 16-digit number under your name.
2. Find the section "Websites & social links" and click its edit button (the pencil).
3. Choose "Add link". Give a title, such as GitHub, and the address `https://github.com/<your username>`.
4. Set its visibility to "Everyone", then save.

This is how Sophaxis confirms that the person who opens the submission is an author of the work.
Sophaxis reads only the name, the links and the works in your ORCID record; it never asks ORCID for your email address or your country.

## Step 3. Open a submission issue

1. Open the [submission form](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=submission.yml). If GitHub asks you to sign in, do so; the form then opens. The same form is also [in Japanese](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=submission-ja.yml).
2. After "[Submission]" in the title, add a few words, such as the title of your work.
3. Give the DOI, your ORCID iD, the category (and a subfield, if one fits), the statement on generative models and, from 2026-11-24, the statements on funding, competing interests and research ethics, and tick the confirmations. A summary in plain words and an abstract in a second language are optional.
4. Press the button at the bottom of the form to create the issue.

The title, the authors, the abstract and the licence are taken from the DOI metadata; you do not type them.

The issue is public.
Your GitHub username and everything you write in it can be read by anyone.
GitHub tells you about each new comment on an issue you opened, on github.com and, by default, by email.

## Step 4. The automatic check answers

Usually within a few minutes, a comment titled "Automatic checks" appears in the issue.
It shows each check as pass or fail: the repository, the licence, the DOI metadata, the link from your ORCID record and your authorship.
The issue receives the label `verified` or `unverified`.

If a check fails, the comment says why.
Fix the cause, for example the link in your ORCID record, then edit the issue; the check runs again.
To edit the issue, open the menu (⋯) at the top right of your first post, choose "Edit", change what is needed and save.
An edit that changes nothing does not start the check.

If the repository does not let Sophaxis fetch the PDF (every repository except Zenodo, and so SSRN, arXiv and Jxiv, from which a new work is accepted from 2026-12-07), the comment asks you to attach the deposited PDF to the issue.
This is optional, and the file must be at most 20 MB.
To attach it, drag the file into the comment box at the bottom of the issue, wait until its link appears, and post the comment.

When the submission is verified, the comment may also give advice on the DOI metadata at the repository, for example a missing abstract, licence or keywords.
The advice comes from [deposit-check](https://github.com/cpsbvbng26-dotcom/deposit-check). It does not decide the listing.
Search engines and indexes read this metadata rather than the PDF, and most repositories let you correct it without making a new version.

A pass is not acceptance.

The buttons on GitHub and ORCID may be renamed over time; the steps stay the same.

## Step 5. A moderator reads the submission

A moderator reads the verified submission against the [Moderation Policy](./policies/moderation.md):
the scope, the form of a scholarly paper, the statement on generative models, and the absence of spam, abuse and personal data of third parties.
Moderation is not peer review. It does not check proofs, arguments or data.

As a guide, a decision can come on the day of submission, but it can also take several weeks or a few months.
The decision is written in the issue.

## Step 6. The decision

If the submission is accepted, its record page is published with a Sophaxis id, such as 2026.0001, and the issue is closed.
Where the repository allows, an unmodified copy of the PDF is added afterwards.

A record page is laid out from the top in this order.

<!-- anatomy -->

If it is declined, the moderator gives a short reason in the issue.
You can answer there; from 2026-12-06, within 30 days of the decision, with a reason or something new.
The operator then looks at the submission once more, and that decision is final.

## After listing

- A new version: deposit it in the repository, then open a submission issue that gives the existing Sophaxis id.
- An error in the record: use "Report an error in this record" on its page.
- Withdrawal: any one author can withdraw the work under the [Withdrawal Policy](./policies/withdrawal.md).
- Publication: when a later version is published in a journal, in proceedings or in a book, any one author reports it with the [published-version form](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=published.yml). The preprint stays listed.

Short answers to other questions are in the [FAQ](./faq.md).
