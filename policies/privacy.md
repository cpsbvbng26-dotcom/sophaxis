# Privacy Policy

Last updated: 2027-01-02.

Japanese: [個人情報の取り扱いについて](./privacy.ja.md), which follows the headings of Japan's Act on the Protection of Personal Information.

The Privacy Policy says what personal data the site and its checks read, and what becomes public.

The laws, licences and terms that this page cites are quoted at the end of each section that cites them.
Japanese statutes are quoted in full, as the e-Gov law API gives them. The other texts are quoted word for word from their official sources, as fetched on 2026-11-12, and are not translated.
A citation whose source could not be fetched is named there as not quoted, with the reason.

## Who handles personal data

The operator of Sophaxis, Takuya Nemoto, handles it.
The operator's address is not published; it is given without delay to a person whose personal data Sophaxis holds, on their request.
Sophaxis applies Japan's Act on the Protection of Personal Information in full, as if its operator were a business operator under that Act.
From 2026-12-04, Sophaxis is an international NGO (an unincorporated association) run by one person, with no legal personality; that name does not change who handles personal data.

## Purposes

Personal data is used only for these purposes:

- to confirm that a person who submits, withdraws or reports a published version is an author of the work;
- from 2026-11-21, to confirm that a co-author who confirms their agreement is an author of the work;
- since 2026-11-14, to give the moderator advice, as counts only, on the contact details of others and the places that a submitted work or its DOI metadata shows, so that the moderator can apply the Moderation Policy;
- from 2026-11-23, to confirm that a researcher who vouches for a first submission is not an author of the work and has a journal article, a book chapter or a book;
- from 2026-12-01, under the checked intake of the Submission Policy, to check that the public records of every author whose identity is verified, and of a researcher who vouches, place them where Sophaxis is offered, and that a researcher who vouches shares no current organisation with the submitter; only whether each check passes is used;
- from 2026-12-10, under "Higher barriers" in the Submission Policy, to check that each of the two researchers who vouch lists at least 5 journal articles, book chapters or books, that the two share no current organisation, and that no author of a new work is an author of a work that Sophaxis listed in the 180 days before; the comment shows only public facts: whether each check passes, the ids and listing days of the records concerned, the ORCID iDs of the researchers, counts and the length of the abstract;
- from 2026-12-10, to remove a record under the Takedown Policy when an author lives in, or stays in, one of the places in the table of the Submission Policy after the listing, from an author's report in the submission issue, which names no place, or from what the operator learns otherwise;
- to publish record pages, author pages, the lists and the search;
- to offer the records for reuse in `feed.xml`, `papers.json` and the OAI-PMH interface at `/oai`;
- to check the listed DOIs and licences each week, and, for works whose authors consent to it, to save the pages and the PDF copies to the Internet Archive each week and when they change;
- to tell search engines which addresses are new, changed or removed;
- to answer requests to withdraw, correct or remove a record, and requests about personal data;
- to serve the site, and to find and fix faults from Vercel's request logs;
- from 2026-12-04, under [Members: a call](../members.md), to decide on an application to become a member, to keep the list of members, which is not published, and to send the notices of the general meeting; Sophaxis publishes only the number of members; from 2026-12-10, also to hold the general meeting by email, to record its decisions and minutes, and to hear a member before removal;
- from 2026-12-10, under [Advisory board: a call](../advisory.md), to decide on an offer to advise, and, with the adviser's agreement, to publish their name, ORCID iD and declaration of interests on the contact page;
- to answer questions, complaints, disputes and security reports.

The purposes of 2026-12-01 apply only to submissions whose issue is opened on or after that day, and the purpose of the higher barriers of 2026-12-10 only to submissions whose issue is opened on or after 2026-12-10. The purpose of removal of 2026-12-10 applies to every listed record, whenever it was listed.

## The site

The Sophaxis site sets no cookies, runs no analytics and loads nothing from other servers.
Its pages contain no code or tag that sends information about a reader to anyone else.
The rules of Japan's Telecommunications Business Act on sending users' information outside (Article 27-12) bind only a telecommunications carrier and a person who runs a telecommunications business that the Act exempts from registration and notification, and among those only the services that the Ministry's Ordinance names; they do not cover information needed to use the service.
Sophaxis charges for nothing and earns nothing from the site, so the operator considers that it runs no telecommunications business and that Article 27-12 does not apply to it.
The Ministry's Ordinance, fetched on 2026-11-12, names among the services these rules reach one that sends information at the request of unspecified users for them to read; it does not settle whether a service that earns nothing is a business that is run.
Sophaxis therefore meets these rules as if they applied, and gives here, for each request that its pages make a reader's browser send, the three things that the Ordinance asks to be made known.
Each page asks Sophaxis's own site for its icons (`favicon.svg`, `favicon.ico`, `favicon-192.png`, `apple-touch-icon.png`), and a record page also for `badge.svg`, to show the page; the Ordinance leaves such requests out of these rules.
The request that these rules reach is the search page's request to Sophaxis's own site for its list of records (`papers.json`), with the search page's script (`search.js`).
When a reader presses the search button, the browser also sends the words and the year typed in the form, in the address of the search page (`search.html?q=…`).
What is sent: what any browser sends with a request, such as the IP address, the name of the browser and the address asked for, and, for a search, the words and the year typed in the form.
Who handles it: the operator of Sophaxis, named on the [Operator and contact](../contact.md) page, and Vercel Inc., which hosts the site.
What for: to give the search page the list that it searches.
The Ordinance leaves out of these rules the information truly needed to provide the service, and the operator considers that this request is of that kind.
The search page runs one script, served by Sophaxis itself.
It reads the list of records from Sophaxis and searches it in your browser. The words of a search reach Vercel only in the address of the search page, and Vercel may keep them in its request logs; nothing else is sent.
No other page runs a script.

Each record page has share links to X, Bluesky, Facebook, LinkedIn and email.
They are plain links to each service's own page.
Nothing is sent anywhere until a reader follows one, and the service then works under its own privacy policy.

The site is hosted on Vercel.
Vercel processes each request, including the IP address, in order to serve the page, under its own privacy policy.
Sophaxis has not turned on Vercel's analytics.
No page, a record page included, shows a count of views or downloads, and Sophaxis keeps no such count: it runs no analytics that would make one, and it does not count readers from Vercel's request logs.

<!-- text: Telecommunications Business Act 27-12 -->

## Submissions

Submissions are public GitHub issues and are subject to GitHub's terms.
Your GitHub username and everything you write in the form become public.

When a submission issue is opened or edited, a GitHub Action reads two kinds of public data.
It reads the metadata of the DOI from DataCite, Crossref or JaLC (Japan Link Center).
It reads the name, the websites and the works of the ORCID record given in the form.
It uses them only for the checks, and writes nothing else from the ORCID record anywhere.
The same check runs when a withdrawal issue or a published-version issue is opened or edited.
The check asks ORCID only for the personal details (the name), the websites and the works sections of the record.
From 2026-12-01, for the place rule of the checked intake, it also asks for the address, employments and educations sections.
It does not ask for the person section as a whole, so public email addresses are never received.
From 2026-12-01, it receives the country of each public address, and the country and the name of the organisation of each current employment and education, and uses them only to decide whether each person is placed where Sophaxis is offered and, for a researcher who vouches, whether they share an organisation with the submitter.
The check uses only the name, the websites and the works, and, from 2026-12-01, the countries and organisations that the place rule reads; it keeps or writes nothing else from the ORCID record, and it never keeps, writes or prints a country or an organisation.
It reads only the country code of each such entry, never a nationality, and since 2026-11-15 nothing from the GitHub profile: the location field of the GitHub profile, which it was to read from 2026-12-01, is no longer read.
The issue shows only how many people passed, never whose record or which entry.
Since 2026-11-14, the check also reads the PDF that it fetches to read its shape, and the affiliations in the DOI metadata, to give the moderator advice. It counts strings shaped like email addresses, telephone numbers and postal codes, and the affiliations and lines that name a place where Sophaxis is not offered. It writes only the counts, never a string or a place that it found, keeps nothing, and deletes the file after the reading. The weekly check reads the PDF copies on the site in the same way. For this advice, it does not read the country of an ORCID record.
The automatic comment in a submission issue repeats the draft record, which is public already.
From 2026-11-21, a co-author who confirms their agreement in a comment gives their ORCID iD there, and the check reads their public ORCID record in the same way.
From 2026-11-23, a researcher who vouches for a first submission in a comment gives their ORCID iD there, and the check reads the name, the websites and the works of their public ORCID record in the same way. Their GitHub username, ORCID iD and comment are public in the issue, by their own act.
From 2026-12-01, the place rule reads the same sections of the record of each co-author and researcher whose identity it verifies, in the same way.
Sophaxis keeps no list of researchers who vouched. If a vouching is said to be untrue, the researcher is told privately and heard, as the Submission Policy sets out, and this is not published.
From 2026-12-10, a report in the submission issue that an author lives in, or stays in, one of the places in the table of the Submission Policy after the listing is personal data. It names no place, it is public in the issue by the act of the person who writes it, and it is used only to remove the record under the Takedown Policy. When the operator learns of it otherwise, the operator posts in the submission issue, for the hearing under the Takedown Policy, only that an author is in one of these places, naming neither the place nor the author; that notice is personal data that the operator publishes, from what the operator learns otherwise.

Giving an ORCID iD, and opening the issue from a GitHub account that the ORCID record links, are needed to submit, withdraw or report a published version.
Without them the check cannot confirm the author, and the request cannot go ahead by issue; it can still go by email, as each policy says.
Nothing else is asked of anyone.

## Records

A record holds the title, the names and ORCID iDs of the authors, the abstract, the licence, the DOIs and dates of the versions, and the statement on generative models.
Most of a record comes from the metadata of the deposit.
The statement on generative models, an abstract given in the form, a reason for withdrawal and notes on corrections come from the issues, where they are public already.
A record also gives the number of its submission issue, which shows the submitter's GitHub username.
Sophaxis keeps records without a time limit, so that citations do not break.
The issues, with the GitHub usernames in them, stay as long as GitHub keeps them; removing a record empties the issues that name it, and the operator then deletes them.
GitHub's notifications may carry a copy of the content of an issue to the accounts set to receive them, by email too, and the operator's account may be one of them; that copy is handled under GitHub's Terms of Service and Privacy Statement, and the pages of GitHub's documentation that were fetched do not say that it goes away when the issue is emptied or deleted. Apart from it, the operator makes no copy of an issue.
The logs of the automatic steps that read an issue keep no text of the issue, and GitHub keeps them, with the list of runs, for the period set for the repository, as the [Takedown Policy](./takedown.md) sets out.
Vercel keeps its request logs for the period its service sets, and the operator does not copy them.
An application that is not accepted is deleted within 30 days of the answer. When a member leaves, only the name and the days of joining and leaving are kept, for 3 years after leaving, and are then deleted. The minutes record the decisions and the numbers of votes, not how each member voted, and are kept as long as Sophaxis lasts. An offer to advise that is not accepted is deleted within 30 days of the answer.
A removed record keeps only its Sophaxis id and the day of removal, as the [Takedown Policy](./takedown.md) sets out.
From 2026-12-01, when a removal issue reports exposure of personal data, the automatic step reads the public labels of the earlier removal issues of the account that opened it, to apply the exception of the Moderation Policy under "Automatic hiding"; it keeps nothing of them.
Earlier versions stay in the history of the public repository and in the saves of the Internet Archive; the operator asks GitHub and the Internet Archive to remove them.

## Reuse and copies elsewhere

The records are offered for reuse in `feed.xml`, `papers.json` and the OAI-PMH interface at `/oai`.
Harvesters, such as OpenAIRE and CORE, copy the title, the authors, the abstract and the licence from there.
The OAI-PMH interface gives the same email address as the operator's ORCID record, because the protocol requires one.
Requests about personal data go to the address on the operator's ORCID record, as below.
The pages and the PDF copies of a work whose authors consent to it are saved to the Internet Archive.
Works deposited at Zenodo can also be gathered in the Sophaxis community at Zenodo, https://zenodo.org/communities/sophaxis.
An author submits the record there, and Zenodo, run by CERN in Switzerland, holds it.
Sophaxis copies nothing from the community, and the operator does not change the records in it.
A request to add the record of a work by an author who lives in a place where Sophaxis is not offered, as the Submission Policy lists them, or who stayed in one between the submission and the listing, is declined from the date the Submission Policy gives for each place (2026-11-22, or 2026-11-26 for 15 of them), because such a work is not listed on Sophaxis; the request itself stays with Zenodo, under CERN's own terms.
When a record changes, its address is sent to search engines through IndexNow; only the address is sent.
Copies that others have already taken are outside Sophaxis's control.

## Services outside Japan

Sophaxis uses these services outside Japan: GitHub (United States) to receive submissions and keep the records, Vercel (United States) to serve the site, DataCite (Germany) and Crossref (United States) for DOI metadata, ORCID (United States) for public ORCID records, and the Internet Archive (United States) to save the pages and the PDF copies. OpenAlex (United States) is asked how it holds a listed work, by its DOI only, never about a person. Since 2026-11-30, nothing written by anyone other than the operator is given to a language model, as "Language models in the review" sets out. Before then, Anthropic, OpenAI and xAI (all United States) received, while a submission was reviewed, its public parts (the issue, the DOI metadata and the abstract), which the operator gave by hand to their language models, Claude, ChatGPT and Grok, to help the review, from 2026-11-15 only when every account that wrote in the issue had consented; nothing was given to them after a work was listed.
Sophaxis treats the personal data in records that reaches GitHub, Vercel, ORCID and the Internet Archive as provided to a third party in a foreign country, under Article 28 of Japan's Act on the Protection of Personal Information. It treated in the same way the public parts of a submission that reached Anthropic, OpenAI and xAI while it was reviewed, and the notices of rights holders that reached Anthropic, before 2026-11-30; since then, it makes no such provision to them.
The submission form asks for each author's consent to this, after giving the information below; the confirmation is required from 2026-11-21.
Until then, the operator lists a work by an author other than the operator only after every author has given this consent in the submission issue.
Consent to the Internet Archive is asked in a box of its own, which may be left empty; a record without it is not saved there, and `robots.txt` asks the Internet Archive not to collect it.
While any listed record is without it, the top page and the lists, which name every listed work and its authors, are not saved either; only the pages and PDF copies of the works whose authors consent are saved.
Any author can withdraw either consent at any time, by a removal issue or by email, and what was done before the withdrawal stays lawful.
Withdrawing the consent to the Internet Archive stops the saves without review, once the operator confirms that the request comes from an author; the operator then asks the Internet Archive to exclude the earlier copies.
Withdrawing the consent to GitHub, Vercel and ORCID removes the record, because Sophaxis cannot list a work without them.

The countries:

- The United States. Japan's Personal Information Protection Commission publishes [information on its system](https://www.ppc.go.jp/enforcement/infoprovision/laws/offshore_report_america/), from a survey made in October 2021, which Sophaxis relies on. It says that the United States has no comprehensive federal law on personal information, only laws for particular sectors, such as the Electronic Communications Privacy Act, the Gramm-Leach-Bliley Act for financial institutions and HIPAA for health information. The European Union has made no adequacy decision for it. It has taken part in the APEC Cross-Border Privacy Rules (CBPR) System since 2012-07-25; the Commission explains that a participating economy has laws that follow the APEC Privacy Framework and an authority that enforces them, so that, for the private sector, protection broadly equal to Japan's can be expected. For a law that requires personal data to be kept in the country, and for a law that obliges businesses to cooperate with the government's gathering of information, the Commission's page enters none. Some states have laws of their own: the Commission's page describes California's Consumer Privacy Act as a comprehensive law, and reports on laws of Illinois and New York. By the addresses on their own pages, GitHub, Vercel and Anthropic are in California and ORCID is in Maryland.
- Germany is in the European Union, where the General Data Protection Regulation applies.
- Japan's Personal Information Protection Commission publishes information on the systems of other countries.

What each service does to protect personal data is set out in its own statement. Anthropic, OpenAI and xAI are kept on this list for what was given to them before 2026-11-30:

- GitHub: [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). GitHub says it complies with the EU-U.S. Data Privacy Framework.
- Vercel: [Vercel Privacy Notice](https://vercel.com/legal/privacy-notice). Vercel says it complies with the EU-U.S. Data Privacy Framework.
- ORCID: [ORCID Privacy Policy](https://info.orcid.org/privacy-policy/). ORCID says its practices are assessed each year against the EU-U.S. Data Privacy Framework.
- Crossref: [Crossref privacy](https://www.crossref.org/operations-and-sustainability/privacy/).
- The Internet Archive: [Terms of Use](https://archive.org/about/terms). It receives only the public pages and PDF copies, which hold no personal data beyond what the records already publish. Sophaxis cannot give information on the measures the Internet Archive takes to protect personal data: its current terms can be read only with a script running. The Internet Archive's own copy of that page, saved on 2024-01-01, holds a privacy policy dated 10 March 2001, which says that "the Archive endeavors to enforce its Terms of Use and maintain standard computer security"; no later statement of those measures was found.
- Anthropic: its Privacy Policy says that it implements appropriate technical and organizational security measures designed to protect personal data from loss, misuse, and unauthorized access, disclosure, alteration, or destruction.
- OpenAI: Sophaxis cannot give information on the measures OpenAI takes to protect personal data: its privacy policy answered an automatic request on 2026-11-12 with a page that asks for JavaScript and cookies, and no other statement of those measures was fetched.
- xAI: [Privacy Policy](https://x.ai/legal/privacy-policy), which is now that of SpaceX Super Intelligence LLC. Sophaxis cannot give information on the measures it takes to protect personal data: the policy fetched on 2026-11-12 says how the data is used and disclosed, but describes no security measures.

For GitHub, Vercel and ORCID, a transfer from the European Union rests on the European Commission's adequacy decision for the EU-U.S. Data Privacy Framework, as far as each is certified under it.

Two uses of the records by GitHub and Vercel themselves come with their terms, which Sophaxis cannot change:

- GitHub's Terms of Service let GitHub and its affiliates use what is posted in issues and public repositories, the records among it, to train AI features and the models of its affiliates (section D.4). There is no setting that turns this off for public content (section J.3).
- Vercel's Terms of Service let Vercel, on the free Hobby plan on which Sophaxis is served, use the content of the site, the records among it, to train AI and machine learning models, and share it with third parties for that purpose, unless the account turns this off in its team settings (section 3). The operator has not confirmed that this setting is turned off for the Sophaxis account.

If these uses make you worry about your personal data, do not submit, and do not agree to be listed as an author, because Sophaxis cannot list a work without GitHub and Vercel. An author of a listed work can withdraw the consent at any time, and the record is then removed, as set out above.

Requests sent by email reach the operator's mailbox at Apple (iCloud Mail, United States), and are kept there only as long as needed to answer them and to show the answer.
For users in Japan, where the operator lives, the [iCloud Terms of Service](https://www.apple.com/legal/internet-services/icloud/en/terms.html) name the Apple company that provides iCloud as iTunes K.K., located at Roppongi Hills, 6-10-1 Roppongi, Minato-ku, Tokyo 106-6140.
The iCloud Terms let Apple access, use, preserve and disclose the content of an account, for example to comply with the law, to enforce the terms, or to deal with security, fraud or technical issues, so iCloud handles the personal data in the emails.
As the Personal Information Protection Commission's Q&A 7-53 reads Japan's Act on the Protection of Personal Information, keeping them there is therefore a provision of personal data, and Sophaxis treats iTunes K.K. as entrusted with that handling (Article 27(5)(i)) and supervises it under Article 25 of the Act.
iTunes K.K. is a company in Japan, and the Commission's guidelines on provision to a third party in a foreign country decide who is a third party by its legal personality, so the mailbox is not a provision to a third party in a foreign country under Article 28 of Japan's Act on the Protection of Personal Information, and no consent is asked of the people who write.
Apple says that personal data may be processed by Apple Inc. and other Apple companies on behalf of the Apple company that controls it, and Apple Inc. is in the United States.
As the Commission's Q&A 10-24 asks where an entrusted company has the data handled abroad, Sophaxis takes the system of the United States, set out above, into account in the measures it takes, and says so under "Security".
What Apple says about its own measures is in the [Apple Privacy Policy](https://www.apple.com/legal/privacy/): its privacy practices comply with the Global Cross-Border Privacy Rules (CBPR) System and the Global Privacy Recognition for Processors (PRP) System, and BBB National Programs, its accountability agent, lists Apple Inc. as a current participant in both.
A person in the European Union who writes reaches the operator in Japan, for which the European Commission has made an adequacy decision, and the mailbox at Apple in the United States; Apple says that its international transfers of personal data collected in the European Economic Area, the United Kingdom and Switzerland are governed by Standard Contractual Clauses.

Vercel keeps request logs for Sophaxis, including the IP address.
The operator can see them, and uses them only to find and fix faults.
On the Hobby plan on which Sophaxis is served, runtime logs are kept for the period Vercel sets.
A request log holds details of the request, such as an IP address, the browser's user agent, the address asked for and the time, and no name.
Sophaxis holds nothing that links an IP address to a person: it has no accounts, sets no cookies and runs no analytics, and finding who used an IP address would need an inquiry to that person's network provider.
Under Japan's Act on the Protection of Personal Information, information is personal information when it identifies a person, alone or because it can easily be matched with other information; the Commission's General Guidelines read matching that needs an inquiry to another business as generally not easy.
The request logs are therefore not personal information for Sophaxis, and Article 28 of Japan's Act on the Protection of Personal Information, which concerns personal data, does not apply to them.
Vercel also receives each request directly from the reader's browser, and Sophaxis gives Vercel nothing from the logs.
If a person gives their own IP address to ask about their requests, the operator treats the matching entries as that person's personal information while answering, and copies none of them.
Vercel handles the logs as its [Privacy Notice](https://vercel.com/legal/privacy-notice) sets out, and publishes the measures it takes in Schedule 2 of its [Data Processing Addendum](https://vercel.com/legal/dpa).
Each week, an automatic step reads the date of the last update of Vercel's and Apple's privacy statements; a new date opens an issue, and the operator reads the statement again and decides whether the service can still be used.

The services outside Japan may not be required to protect personal data in a way that, overall, provides safeguards comparable to those of the law of the place where an author lives, such as New Zealand's Privacy Act 2020.
Section 22 of New Zealand's Privacy Act 2020, in its information privacy principle 12, lets personal information be disclosed abroad on the person's authorisation after the person is told this expressly, and the submission form says it next to the consent.
For a person in Switzerland, the disclosure to the services in the United States rests on that person's explicit consent, which Article 17 of Switzerland's Federal Act on Data Protection allows.

### Language models in the review

Since 2026-11-30 (Japan time), nothing written by anyone other than the operator is given to a language model: no submission, no comment, no notice of a rights holder and no other issue, whoever wrote it, and even with consent.
The submission form and the rights holder's form ask for no consent to it, and no fixed words of consent are counted.
The operator reads every submission and every notice in person, as the [Moderation Policy](./moderation.md#decisions) sets out.
The owner asked on 2026-11-30 that Sophaxis depend on language models as little as it can, and Claude decided this.

Before 2026-11-30, the public parts of a submission were given to Claude, ChatGPT and Grok to help the review, and, from the publication of that rule on 2026-11-15, only when every GitHub account that wrote in the issue had consented: the submitter by the box of the form, anyone else by a comment with these words:

~~~~
I consent to what I have written in this issue being given, for help with the review, to Anthropic, OpenAI and xAI in the United States, as the Privacy Policy of Sophaxis sets out under "Language models in the review".
~~~~

Those words, the submitter's box and the co-author's fixed words that carried the same consent are no longer asked for or used.
They are still read for one purpose only: when an issue is emptied on request, `tools/removal.js` copies its lines of consent into the [records of provision](../docs/records-of-provision.md), so that the record of what was given before 2026-11-30 is kept for the period that the law requires.
What was given before 2026-11-30 cannot be taken back from the providers; the information that Article 28(2) of Japan's Act on the Protection of Personal Information asked to be given before that consent stays above in this section.
What the three providers' own terms said about training on what they were given is quoted in the [Moderation Policy](./moderation.md#decisions).

<!-- text: APPI 28; GitHub Terms D.4; GitHub Terms J.3; Vercel Terms 3; APPI 27; APPI 25; New Zealand Privacy Act 2020 22; Swiss FADP 17 -->

### Notices from rights holders and Claude

From 2026-11-18 until 2026-11-29, the operator could give the title and text of an issue opened with the [rights holder's form](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=rights.yml), or the same form [in Japanese](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=rights-ja.yml), to Claude, the language model of Anthropic (United States), when the box of consent in the form was ticked, and treated it as a provision to a third party in a foreign country under Article 28 of Japan's Act on the Protection of Personal Information.
Since 2026-11-30, the form has no such box, and no notice is given to Claude or to any other language model, with or without consent.
The operator handles every notice in person.

## Security

Records are built only from information that is public already.
The automatic checks keep nothing from an ORCID record except the name, the websites and the works.
The automatic checks run with the least permissions they need.
Only the operator can change the records, except that the automatic step of the [Takedown Policy](./takedown.md) takes the record page (its title, authors, abstract and PDF copy) offline when a removal issue reports exposure of personal data.
If personal data leaks in a way that the law requires to be reported, the operator reports it to Japan's Personal Information Protection Commission and tells the people concerned.
A leak must be reported when it involves sensitive personal information, data whose misuse could cause financial loss, data leaked through an act done for an improper purpose, such as an attack on the operator's accounts, or the data of more than 1,000 people.
The operator reports promptly after learning of it, and gives the full report within 30 days, or within 60 days when the leak may come from an act done for an improper purpose.

The measures, under the headings that Japan's Personal Information Protection Commission uses:

- Organisation: one person, the operator, handles personal data and answers for it. Every change to the records is a public commit or pull request.
- People: no one else handles personal data for Sophaxis. Before a moderator is invited, the operator writes here what personal data a moderator may handle and how the operator supervises it.
- Physical: Sophaxis has no servers or papers of its own. The records live in the GitHub repository and the site on Vercel. Applications to become a member, the list of members and the minutes of the general meeting are kept only as emails in the operator's mailbox at iCloud Mail, never in the repository, on the site or in any other service.
- Technical: the automatic steps hold no key but the token GitHub gives each run, with the least permissions they need. Earlier versions of the site on Vercel are not open to the public. The operator's GitHub account, the only one that can change the repository, uses two-factor authentication. The operator signs in to Vercel, which serves the site, through that GitHub account.
- The countries where data is kept: as set out under "Services outside Japan" above. The emails in the operator's mailbox may be handled by Apple Inc. in the United States on behalf of iTunes K.K.; the operator keeps them only as long as needed, and takes the system of the United States into account, as set out there.

## Automated processing

The automatic checks compare public records and post the result in the issue. They make no decision about a person.
From 2026-12-01, the checked intake labels a submission that has not passed every check 30 days after its issue was opened, and a report of an error in a record whose quoted words are not on the record page, each with a fixed comment; a new issue can be opened. The label decides only that the claim in it was not checked.
The checked intake never closes a request about removal, withdrawal, rights or personal data, or the withdrawal of a consent.
It never closes or locks any other issue either, and a person reads every one.
No decision with legal or similarly significant effects on a person is made solely by automated means.
No language model takes part in the review; every decision on a submission is taken by a person, as the Moderation Policy sets out.
One step acts before the operator decides: when a removal issue reports exposure of personal data, it takes the record page (its title, authors, abstract and PDF copy) offline. It protects the person concerned, and is undone if the request is not upheld.
From 2026-12-01, this step takes at most 3 records offline on one day, as the [Takedown Policy](./takedown.md) sets out.
Every automatic step is listed on the page [What runs by itself](../automation.md).

## Your choices

An author can withdraw a work, have its record removed so that only the Sophaxis id stays, or ask for the PDF copy to be removed.
A person whose personal data appears in a record can ask for its removal under the [Takedown Policy](./takedown.md).
A person can ask for access to, correction of, suspension of the use of, or deletion of their personal data held by Sophaxis, through a removal issue that names only the Sophaxis id and the kind of request, or by email to the address on the operator's [ORCID record](https://orcid.org/0009-0000-1406-0547).
A person can also ask to be told the purposes for which their data is used, to have its use restricted while its accuracy or an objection is checked, and to have its provision to third parties stopped.
While a restriction lasts, the operator takes the part concerned offline.
The submission issue, with its consent, the history of the record in the public repository and the file `docs/records-of-provision.md`, which names each recipient with its address, are the record of provision to third parties (Article 29 of Japan's Act on the Protection of Personal Information); a person can ask to see what concerns them.
The records are kept for at least three years, as the APPI Enforcement Rules require.
A person whose data is not in a record, such as a GitHub username in an issue or an IP address in Vercel's logs, writes by email.
Before answering a request about personal data, the operator confirms who is asking, through the ORCID record or by email.
A request can also be made through an agent, such as a legal representative (a parent or guardian) or a person the requester appoints; the operator then confirms the agent's authority as well as the person's identity.
A copy of personal data is sent by email, in a commonly used electronic form, or by another method the person asks for, and never in an issue.
The operator aims to answer within 7 days.
A request about personal data is answered within one month at the latest.
If a request needs more time, the operator says so within that month, with the reasons, and answers within three months of the request.
When the operator does not act on a request about personal data, it says why within one month.
It also says that the person can complain to a data protection authority and can go to court.
On request, the operator tells a person which recipients were told of a correction, a removal or a restriction of their data.
Requests cost nothing.
A complaint about how personal data is handled goes to the same email address.
A person can also consult Japan's [Personal Information Protection Commission](https://www.ppc.go.jp/).
A person in Switzerland can also complain to the Federal Data Protection and Information Commissioner.

These rights are open to everyone, wherever they live.
Where a person's own law gives them more rights over their personal data, such as the General Data Protection Regulation in the European Union, the operator honours those rights as far as they apply to Sophaxis.
Personal data that GitHub or Vercel hold about their own users, such as GitHub accounts, is theirs to handle under their own privacy statements; a request about it goes to them.

<!-- text: APPI 29 -->

## The right to object

Anyone can object, at any time, to the use of their personal data on Sophaxis, on grounds of their own situation.
An objection goes by a removal issue or by email.
After an objection, the operator stops the use objected to, unless it shows compelling legitimate grounds that override the person's interests, rights and freedoms, or the data is needed for legal claims.
The operator gives those grounds in writing.

## People in the European Union and the United Kingdom

From 2026-11-22, Sophaxis does not offer its service to people in the European Union, the European Economic Area or the United Kingdom.
It does not list work by an author who lives there, or who stays there between the submission and the listing, even briefly, and the submission form asks the submitter to confirm it.
From 2026-12-10, a record is also removed under the Takedown Policy, after the authors are heard for 7 days, once the operator learns that an author lives or stays there after the listing; before that day, such a record stays listed unless the author asks for it to be withdrawn or removed.
This does not depend on nationality, race, ethnic origin or any other personal characteristic, and nationality is never read.
Anyone can read the site, but Sophaxis does not direct itself to people there.
The operator therefore considers that the General Data Protection Regulation and the UK GDPR do not reach Sophaxis under Article 3(2).
The rights in this section are honoured all the same, as far as they apply.
For people in the European Union and the United Kingdom, the basis for this use is a legitimate interest: checking who the authors are, keeping a public scholarly record, serving the site safely, and answering the people who write.
Records are kept to preserve the scholarly record, for freedom of expression and information (Article 17(3)(a)).
Where a transfer outside the European Union has no adequacy decision or other safeguard, as for the Internet Archive, it rests on the author's explicit consent (Article 49(1)(a)).
The possible risks of that transfer, of which the consent is given knowing: Sophaxis knows of no adequacy decision or other safeguard that covers the Internet Archive, so personal data saved there may be protected less than under the General Data Protection Regulation, and a person may find it harder to enforce their rights there.
That consent is asked in a box of its own and can be withdrawn at any time, by a removal issue or by email; the saves to the Internet Archive then stop without review, and what was done before stays lawful.
A person can also ask to receive the personal data they gave in a structured, commonly used and machine-readable form (Article 20); `papers.json` and the OAI-PMH interface already give every record in that form.
A person can object to the use of their personal data, as set out under "The right to object" above, and can complain to the data protection authority of their country.
Sophaxis has not appointed a representative in the European Union or the United Kingdom (Article 27).
The operator has decided not to appoint one.
A representative would be a paid service, or a person in the European Union or the United Kingdom who takes on liability for Sophaxis, and Sophaxis is run unpaid within free services.
Should the view above on Article 3(2) be wrong, Sophaxis does not meet Article 27, because it has no representative there; the processing is regular, so the exception for occasional processing does not apply.
The operator reviews this decision when Sophaxis first lists a work by an author other than the operator, and whenever a data protection authority or a person in the European Union or the United Kingdom asks for a representative.
Each review and its outcome are recorded in the public repository.
A review weighs two ways forward: appointing a representative, or running Sophaxis through a legal entity.
A legal entity established in Japan would not by itself settle the question of a representative; only an establishment in the European Union or the United Kingdom would, and the General Data Protection Regulation would then apply to that establishment in full.
Whatever form Sophaxis takes, it charges nothing, to authors or to readers.
People there write to the operator directly, in English or Japanese, at the address on the operator's [ORCID record](https://orcid.org/0009-0000-1406-0547).
The operator answers them, and the data protection authorities, directly, in place of a representative.
A record of the processing is kept in the public repository, in `docs/records-of-processing.md`.

<!-- text: GDPR 3; UK GDPR 3; GDPR 17; UK GDPR 17; GDPR 49; UK GDPR 49; GDPR 20; GDPR 27 -->

## People in China

From 2026-11-22, Sophaxis does not offer its service to people in China either.
Article 53 of China's Personal Information Protection Law requires a processor abroad that offers products or services to people in China to set up an agency or designate a representative in China, and Sophaxis has none.
This does not depend on nationality, race, ethnic origin or any other personal characteristic, and nationality is never read.
The rights in "Your choices" are honoured all the same, as far as they apply.

<!-- text: PIPL 53 -->

## People in Thailand

From 2026-11-22, Sophaxis does not offer its service to people in Thailand either.
Section 37(5) of Thailand's Personal Data Protection Act requires a controller abroad that offers goods or services to people in Thailand to designate in writing a representative in Thailand, and Sophaxis has none.
Section 38 exempts a controller that engages in the profession or business of processing personal data without a large amount of it; Sophaxis is not a business, so the exemption is not relied on.
This does not depend on nationality, race, ethnic origin or any other personal characteristic, and nationality is never read.
The rights in "Your choices" are honoured all the same, as far as they apply.

<!-- text: Thailand PDPA 37; Thailand PDPA 38 -->

## People in the other places

From the date the [Submission Policy](./submission.md) gives for each place (2026-11-22, or 2026-11-26 for 15 of them), Sophaxis does not offer its service to people in the other places that it lists either.
Their laws require, or are reported to require, a representative there, the storage of personal data there, registration there, or conditions before personal data leaves the place, and Sophaxis meets none of these.
A place is listed as soon as such a duty is reported, and taken off only after its law has been read at its source.
From 2026-11-26, the list also covers places whose law asks for the operator's postal address or telephone number before personal data is collected, places whose law lets the personal data of a minor be processed only with a parent's consent that the service confirms, or not at all, and places whose data protection law could not be read at its source; the Submission Policy gives each, with its law.
Russia's Federal Law No. 152-FZ also reaches the data of Russian citizens who live elsewhere, when they consent to its processing (Article 1(1.1)); Sophaxis decides by where a person lives or stays and does not ask about citizenship, so this reach is not covered, and the operator reviews the decision if a Russian authority raises it.
From 2026-12-01, Sophaxis does not accept a work if any of its authors is under 16.
From 2026-11-22, Sophaxis does not list work by an author under 18 who lives or stays in India.
From 2027-05-13, Rule 10 of India's Digital Personal Data Protection Rules, 2025 lets the data of a person under 18 be processed only with the verifiable consent of a parent, and Sophaxis does not verify that consent.
This does not depend on nationality, race, ethnic origin or any other personal characteristic, and nationality is never read.
The rights in "Your choices" are honoured all the same, as far as they apply.

<!-- text: Russia 152-FZ 1; India DPDP Rules 10 -->

## Changes to this policy

When this policy changes, the date at the top changes.
Earlier versions stay in the public repository.
