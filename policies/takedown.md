# Takedown Policy

Last updated: 2027-01-02.

Japanese: [削除の規程（日本語訳）](./takedown.ja.md). It is a translation; where the two differ, the English text applies.

The Takedown Policy says how to ask for a record to be removed, and what happens then.

The laws, licences and terms that this page cites are quoted at the end of each section that cites them.
Japanese statutes are quoted in full, as the e-Gov law API gives them. The other texts are quoted word for word from their official sources, as fetched on 2026-11-12, and are not translated.
A citation whose source could not be fetched is named there as not quoted, with the reason.

## When a record is removed

Records are not deleted.
Every Sophaxis id stays, even when its record is removed.
A record is removed in four cases.
The first is removal required by law, such as copyright infringement or exposure of personal data.
The second is when an author shows that they did not agree to the listing and the work cannot be withdrawn under the [Withdrawal Policy](./withdrawal.md).
The third is when an author of the work asks for it in a withdrawal issue, as the [Withdrawal Policy](./withdrawal.md) sets out.
The fourth is when, from 2026-12-10, the operator learns that an author of a listed work lives in, or stays in, one of the places in the table of the [Submission Policy](./submission.md) after the listing, from an author's report or otherwise. The operator first tells the authors so in their submission issue, naming neither the place nor the author, and removes the record when 7 days have passed from the day this is posted, unless something that reaches the operator within those 7 days shows that the report or what the operator learned is mistaken, that is, that no author lived in, or stayed in, such a place after the listing.
A removed record leaves only what the section "What a removed record leaves" below lists.

## How to ask

To request removal for legal reasons, open a removal issue.
Do not include personal data in the issue.
Describe where the problem is, without repeating the material itself.
Say how you are concerned: as an author, as the rights holder, as the person whose data appears, or on their behalf.

Requests are welcome from any country, in English or Japanese.
A request may rest on the law of the requester's country, such as a copyright notice under the law of the United States or a request under the data protection law of the European Union.
The operator considers it under this policy and under Japanese law, and takes the material offline when either requires it.

The site is served by Vercel, and the repository and its issues are kept on GitHub, both in the United States.
A request can also go to GitHub, for example as a copyright notice under its own process, or to Vercel.
They decide under their own terms; the operator decides on Sophaxis under this policy, whatever they decide.
Where the operator removes material, it also asks GitHub to remove it from the repository history, as set out below.

A request that cannot be made in public goes by email to the address on the operator's [ORCID record](https://orcid.org/0009-0000-1406-0547).
That is the address for requests; the OAI-PMH interface gives the same address, because the protocol requires one.
For personal data and other serious harm, the operator then takes the record page (its title, authors, abstract and PDF copy) offline while the request is reviewed; authors agree to this in the [Terms of Use](./terms.md).

## What happens

The operator aims to answer each request within 7 days.
A request that says a PDF copy or an abstract infringes copyright takes that copy, and the abstract if the request names it, offline before the decision, as soon as the operator has read the request; the record keeps its link to the repository, and if the request is not upheld, the material is put back.
For personal data and other serious harm, the record page (its title, authors, abstract and PDF copy) is taken offline at once, before the decision, while GitHub Actions runs for Sophaxis, and OAI-PMH reports the record as deleted until it is put back.
From 2026-12-01, the automatic step does not do this on a request of an account whose two earlier such requests a person found groundless, once the account has been told so; a person reads its request promptly instead, as the [Moderation Policy](./moderation.md#automatic-hiding) sets out.
The automatic steps below run as GitHub Actions. GitHub's terms let it restrict the use of GitHub Actions, and Actions can stop. While they do not run, the operator takes these steps by hand, as soon as the operator learns of the request, and the record page is then not taken offline at once.
A removal issue is acknowledged automatically, with the day by which the operator aims to answer.
When a removal issue reports exposure of personal data, the record page (its title, authors, abstract and PDF copy) is taken offline automatically, before the operator reads it.
From 2026-12-01, at most 3 records are taken offline automatically on one day (Japan time), counted over every request, whoever sends it. A request beyond that is not taken offline automatically: it gets the label `needs a person` and a fixed comment, and the operator reads it promptly.
A removal issue that has no acknowledgement because the automatic step did not run for it is taken up by the daily step, as if it had just been opened.
The automatic steps decide nothing; the operator decides every request.
The authors are told in their submission issue and can respond.
A request about the requester's own personal data concerns that person, not the work, so the authors are not told of it.
Except where serious harm requires it at once, the operator removes material on a request only after asking the authors, in their submission issue, whether they agree to its removal, showing them the material concerned, the right said to be infringed and the reason given; if, after 7 days have passed from the day the authors receive the question, no objection to its removal has reached the operator, the operator may remove it.
A measure taken on a request goes no further than is needed to stop the material concerned from being sent.
The automatic step cannot tell which part of the record a report concerns, so it takes the title, the authors, the abstract and the PDF copy offline; once the operator has read the request, any of them that the request does not concern is put back.
This notice-and-response procedure follows the approach of Japanese law on the liability of providers of online services: the person whose material is concerned hears of the request and can answer before a decision, except where serious harm requires the material to be taken offline at once.
The operator writes every record page and places every PDF copy on the site; authors submit in GitHub issues, on GitHub's service, and nothing they write reaches the site until the operator merges it.
The operator therefore considers that, for the record pages and the copies, Sophaxis is itself the sender, as Japan's Act on providers of specified telecommunications services defines the sender; since the amendment of 2024 the title of that Act is 特定電気通信による情報の流通によって発生する権利侵害等への対処に関する法律, which the Ministry of Justice's outline of the amendment gives in English as the Act on Measures Against Rights Infringement, etc. Arising from Distribution of Information by Specified Telecommunications (the Information Distribution Platform Act).
Sophaxis does not rely on the limitation of the liability of providers in that Act, which does not apply to a provider that is the sender, and the operator is liable for the record pages and the copies as Japanese law provides, including Article 709 of the Civil Code.
This holds for the PDF copies too. The operator records each copy on the services that serve the site, so for the copy Sophaxis is the sender, and Article 3(1) of Japan's Act on providers of specified telecommunications services withholds its limitation from a provider that is the sender of the material.
What others write in the issues of the Sophaxis repository is kept on GitHub's service, and its sender is the person who wrote it.
Whether the operator is also a provider of that service under the Act, its text does not settle. For that material the operator follows the conditions of Article 3 of Japan's Act on providers of specified telecommunications services, so that its limitations are available if the operator is such a provider.
When the operator knows that text in an issue infringes another person's rights, or has reasonable grounds to believe so, the operator hides or edits it without delay, as far as is needed to stop it from being sent.
Otherwise, on a request that shows the text concerned, the right said to be infringed and the reason, the operator asks the person who wrote it, showing them the same, whether they agree to the measure, and takes it if no objection reaches the operator within 7 days from the day they receive the question.
The 7 days given to the authors follow the form that the same Act gives for a provider who asks the sender before taking material down.

<!-- text: Civil Code 709; Providers Act 3 -->

If the request is upheld, the record is removed, as the next section sets out.
If the request is not upheld, the operator says why in the issue.
Material that was taken offline while the request was reviewed is put back.
The decision is posted in the issue, or sent by email to a person who asked by email, before the material goes back.
An author can answer a request at any time; if the answer shows that the request has no ground, the material is put back.

## What a removed record leaves

This section applies to every removed record, whatever the reason.
The removal is carried out by `tools/removal.js` in the public repository, after the operator's decision, and every step below is checked automatically before it is published.

On the site:

- When a record is removed, its page is replaced by a notice that says only that the record with that Sophaxis id was removed.
- The notice gives no reason and no other detail.
- The address keeps working, so that citations lead to the notice instead of to nothing.
- The title, the authors, the abstract and the PDF copy are removed from the site.
- The page asks search engines not to index it, and the record leaves every list, the search, the feed, `papers.json` and the sitemap. The statistics count it only among removed records.
- Earlier versions of the site that Vercel keeps are not open to the public.
- `robots.txt` asks the Internet Archive's crawlers not to collect the page or its PDF copies again.

In the records and the OAI-PMH interface:

- The record keeps only its Sophaxis id, the word "removed" and the day of removal. The day is kept because the OAI-PMH interface needs it.
- The OAI-PMH interface marks the record as deleted, with that day and no metadata, so that harvesters can remove it when they next visit. Whether and when a harvester removes it is the harvester's decision: on 2026-11-26 the operator saw that CORE, which harvests the interface, still showed works whose records Sophaxis had removed.

In the issues:

- Every automatic comment about the record is deleted, and the issues that name it are emptied and closed; no automatic step locks them. From 2026-12-01, the lines of consent in them (which account consented, on which day, and to what, and nothing else of the issue) are first copied into the record of provision (`docs/records-of-provision.md`), which Japanese law asks for; these lines stay public there for three years from the day they are copied, the period that the record of provision quotes. The operator then deletes them.
- Deleting an issue also deletes its edit history.
- The automatic steps read an issue from the event file that GitHub Actions gives them, so the logs of their runs keep the issue's number and the outcome of each step, with the address of any lookup that failed (which can hold the DOI or the ORCID iD given in the issue), and not the issue's text.
- Before 2026-11-13 the logs kept the text of the issue as it was when a step ran. The logs of the runs for the three issues emptied before that day were deleted on 2026-11-13.
- GitHub keeps the logs and the list of runs for the period set for the repository; GitHub's documentation gives at most 90 days for a public repository. The list of runs names each run by the title of its issue, which for an emptied issue is the emptied title, and by the account that started it.
- GitHub's notifications may already have carried a copy of an issue's content to the accounts set to receive them, by email too; the operator's account may be one of them. Those copies are handled under GitHub's Terms of Service and Privacy Statement. The pages of GitHub's documentation that were fetched do not say that they go away when the issue is emptied or deleted. Apart from them, the operator makes no copy of the issue.
- A removal request itself stays, with the decision on it. A withdrawal issue that asked for removal is emptied like the others.
- A notice from a rights holder also stays, with the decision on it, even when it names the removed record.

Outside the site:

- The operator also asks GitHub to remove the material from the repository history.
- Until GitHub does so, earlier versions of the record stay in the history of the public repository.
- GitHub's own procedure is to rewrite the history first and then ask GitHub Support, which helps only with sensitive data whose risk cannot be removed otherwise; where it does not help, the earlier versions stay in the history.
- The operator also asks the Internet Archive to exclude its earlier copies of the record.
- Copies that others have already taken are outside Sophaxis's control; the operator tells the ones it knows of.
- The Zenodo record of a removed work can stay in the Sophaxis community at Zenodo, and the metadata of the deposit can still give the record page as identical (`IsIdenticalTo`), at Zenodo and at DataCite. The community is changed only from the operator's account at Zenodo, and the metadata of a deposit only from the account that holds it; no automatic step of Sophaxis reaches either. On 2026-11-26 both were so for record 2026.0005, removed on 2026-11-23.
- A follow-up issue lists these steps, with the request to the Internet Archive. Each day an automatic step checks whether the emptied issues are deleted and whether the Wayback Machine still lists a copy, ticks what is done, and reminds the operator once a week of the rest.

The Sophaxis id of a removed record is never given to another work.

## Information harmful to minors

Japan's 青少年が安全に安心してインターネットを利用できる環境の整備等に関する法律 is called here the Youth Internet Act; the English name is the operator's.
Article 2(11) of the Youth Internet Act defines a specified server administrator as one who, using a server for the public's viewing, provides a service of making information available for viewing by the public at another person's request.
Sophaxis puts the record pages of authors' works and copies of their PDFs on the site at the authors' request, so the operator applies Articles 21 to 23 of the Youth Internet Act to Sophaxis as if the operator were such an administrator.
Article 2(3) defines information harmful to youth as information made available for viewing by the public on the Internet that markedly hinders the sound growth of youth, and Article 2(1) defines youth as persons under 18.
Article 2(4) gives three examples: information that directly and expressly undertakes, mediates or induces a crime, or directly and expressly induces suicide; obscene depictions of sexual acts or genitals and other information that markedly arouses or stimulates sexual desire; and markedly cruel content, such as gruesome depictions of murder, execution or abuse.
The operator reads these as reaching the material itself, not the subject of a scholarly discussion of crime, suicide, sexuality or violence.

Anyone can report such information on Sophaxis by a removal issue or by email, as under "How to ask" above, in English or Japanese; this is the system for receiving reports that Article 22 of the Youth Internet Act asks for.
Sophaxis cannot tell the age of a reader and has no way to show a page to adults only, so the only measure it can take under Article 21 of the Youth Internet Act is to take the material offline for everyone.
From 2026-12-14, when the operator learns that a record page, an abstract or a PDF copy on Sophaxis carries information harmful to youth, the operator takes the material concerned offline and keeps it offline, after asking the authors as under "What happens" above, except where the harm requires it at once.
Until 2026-12-14, such material is handled under the other provisions of this policy.
The record itself is removed only in the four cases above.
The decision, its reason and its day are kept in the removal issue and in the history of the repository; this is the record of the measure that Article 23 of the Youth Internet Act asks for.
Sophaxis does not put out such information itself.

<!-- text: Youth Internet Act 2; Youth Internet Act 21; Youth Internet Act 22; Youth Internet Act 23 -->

## For the European Union: the Digital Services Act

From 2026-11-22, Sophaxis does not list work by an author who lives in the European Union, or who stays there between the submission and the listing, and does not direct itself to people there, so the operator considers that it has no substantial connection to the Union and does not offer services there in the sense of the Act.
From 2026-12-10, a record is also removed under the Takedown Policy, after the authors are heard for 7 days, once the operator learns that an author lives or stays there after the listing; before that day, such a record stays listed unless the author asks for it to be withdrawn or removed.
Sophaxis takes the worst case here too, and follows the Digital Services Act of the European Union as far as it can apply to a service of its size.

- Point of contact, for authorities, the European Commission and people who use Sophaxis (Articles 11 and 12): the email address on the operator's [ORCID record](https://orcid.org/0009-0000-1406-0547), in English or Japanese. Sophaxis has no legal representative in the European Union (Article 13), and the operator has decided not to appoint one, for the reason the [Privacy Policy](./privacy.md) gives. Authorities write to the operator directly at that address. Should the view above be wrong, Sophaxis does not meet Article 13, because it has no legal representative in the European Union.
- Notices of illegal content (Article 16): a removal issue, or an email. A notice by email names who sends it and gives an email address. A removal issue does not, because it is public; the GitHub account that opens it stands in their place. A notice by email also says that the sender believes in good faith that what it says is accurate and complete. A removal issue is acknowledged automatically; a notice by email is acknowledged by the operator by email, without undue delay. The decision is told in the issue or by email.
- Reasons for a decision (Article 17): the operator gives the grounds of every decision in the removal issue, or by email. The authors were pointed to that issue when the request arrived. The grounds say whether an automatic step acted: only the step that takes exposed personal data offline at once ever does, and it acts on the kind of problem that the request names. Where material is held to be illegal, the grounds name the law relied on and say why the material breaks it. They also say how far the measure reaches and for how long: a removal applies wherever the site is read, and it is permanent. When a request came by email and is upheld, the grounds, without personal data, are posted in the authors' submission issue before it is emptied, so that GitHub sends them to the authors who follow it; the removal cannot be run without them. An author can also ask the operator for them by email.
- Challenging a decision (Article 20): the person who sent the notice and the authors can challenge a decision within six months, by answering in the removal issue or by email. It costs nothing. The operator reviews it and answers, and the review is never left to an automatic step.
- A person can also go to a court, or to an out-of-court dispute settlement body certified under Article 21.
- Suspicions of serious crime (Article 18): if the operator learns of information that gives rise to a suspicion of a criminal offence that threatens a person's life or safety, the operator promptly tells the law enforcement or judicial authorities of the Member State concerned, with all relevant information it has. Where that Member State cannot be identified with reasonable certainty, the operator tells Europol.
- The rules that limit what may be listed are in the [Terms of Use](./terms.md) and these policies, in plain English (Article 14).
- Average monthly active recipients (Article 24(3)): Sophaxis keeps no analytics and no identifiers of readers, and will not start keeping them to produce this figure. On request of a Digital Services Coordinator or the Commission, the operator gives, for each of the last six months, the number of people in the Union who submitted, reported or wrote to Sophaxis, counted from the issues and the email, and says that readers are not counted.
- The [statistics](https://sophaxis.vercel.app/stats.html) count the removed records and link to every public removal request.

<!-- text: DSA 11; DSA 12; DSA 13; DSA 16; DSA 17; DSA 20; DSA 21; DSA 18; DSA 14; DSA 24 -->

## Copyright notices under United States law

The limitation of liability in 17 U.S.C. 512(c) applies only to a service provider that has designated an agent and given its details to the United States Copyright Office. Sophaxis has not, because it registers with no office, so it does not rely on that limitation.
A notice of claimed infringement under that law is handled under this policy, like any other request.

<!-- text: 17 U.S.C. 512 -->

## Requests to disclose who sent material

A request to disclose who submitted material is handled as Japanese law provides.
The operator first asks the person concerned for their opinion.
The operator discloses nothing that the law does not require.
Where the operator holds such information as a provider under Japan's Act on providers of specified telecommunications services, hearing the sender first is what that Act asks of a provider.
Where the material sits on the service of another provider, such as GitHub, a request under that Act can also be made to that provider.

## The work in its repository

Sophaxis cannot remove a work from Zenodo, SSRN or any other repository.
A request about the deposit itself goes to that repository.

## For rights holders

A rights holder who thinks that the name Sophaxis, or something on the site itself, infringes a right can tell the operator.
This covers a trademark or a confusingly similar name, copyright in the text or the design of the site, a likeness, and other rights.
The notice goes by [the rights holder's form](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=rights.yml), or the same form [in Japanese](https://github.com/cpsbvbng26-dotcom/sophaxis/issues/new?template=rights-ja.yml).
A notice that cannot be made in public goes by email to the address on the operator's [ORCID record](https://orcid.org/0009-0000-1406-0547).
A problem in one record goes by a removal issue, as "How to ask" above sets out.
The operator reads every notice.
If the right is confirmed, the operator changes the name, or stops using the material.
The decision is posted in the issue, or sent by email to a person who wrote by email, and the change is recorded in the public repository.
If the right is not confirmed, the operator says why in the same way.
The names and marks of Sophaxis, what was searched, and the steps when a notice comes are under "Names and trademarks" in the [Disclaimer](../disclaimer.md#names-and-trademarks).
