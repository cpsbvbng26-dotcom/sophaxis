'use strict';
/* Fixed words of consent to the providers of language models that Sophaxis asked for until 2026-11-30, kept apart from the code
 * that checks submissions, which calls no language model (verification/check.js holds tools/intake.js to that).
 *
 * Since 2026-11-30, nothing written by anyone other than the operator is given to a language model, with or without consent
 * (Privacy Policy, "Language models in the review"); the owner asked that Sophaxis depend on language models as little as it can,
 * and Claude decided this. No form asks for these words and no tool counts them as a consent. They are kept for one purpose only:
 * when an issue is emptied on request, tools/removal.js copies the lines that carry them into docs/records-of-provision.md, so
 * that the record of what was given before 2026-11-30 stays for the period of Article 21 of the APPI Enforcement Rules.
 *
 * PAST_AGREE_CHECKED: the words with which, from 2026-12-01, a co-author was to confirm their agreement and consent to the review
 * by the three providers. Since 2026-11-30 a co-author confirms with tools/intake.js AGREE; a comment with these longer words still
 * counts as the confirmation, and the consent in it is not used.
 * PAST_CONSENT and PAST_CONSENT_JA: the words with which anyone else who wrote in an issue consented to the same.
 * PAST_REVIEW_BOX: the box of the submission form, in English and Japanese, by which the submitter consented to the same. */
const PAST_AGREE_CHECKED = 'I agree to the listing of this work on Sophaxis, and I consent to the public parts of this submission, what I write in its issue among them, being given, for help with the review, to Anthropic, OpenAI and xAI in the United States, as the Privacy Policy of Sophaxis sets out under "Services outside Japan".';
const PAST_CONSENT = 'I consent to what I have written in this issue being given, for help with the review, to Anthropic, OpenAI and xAI in the United States, as the Privacy Policy of Sophaxis sets out under "Language models in the review".';
const PAST_CONSENT_JA = 'この issue に私が書いたものが、審査の手助けのために、Sophaxis の個人情報の取り扱いについての「審査での言語モデル」が定めるとおり、米国の Anthropic・OpenAI・xAI に渡されることに同意します。';
const PAST_REVIEW_BOX = [
  'I confirm that every author consents to the public parts of this submission being given, for help with the review, to Anthropic, OpenAI and xAI in the United States, as the [Privacy Policy](https://sophaxis.vercel.app/policies/privacy.html#services-outside-japan) sets out.',
  'すべての著者が、[個人情報の取り扱い](https://sophaxis.vercel.app/policies/privacy.ja.html#外国にある事業者の利用)のとおり、審査の手助けのために、この投稿の公開の部分が米国の Anthropic・OpenAI・xAI に渡されることに同意していることを確かめました。',
];
/* The day from which nothing written by others is given to a language model (Japan time). */
const NO_MODEL_FROM = '2026-11-30';
module.exports = { PAST_AGREE_CHECKED, PAST_CONSENT, PAST_CONSENT_JA, PAST_REVIEW_BOX, NO_MODEL_FROM };
