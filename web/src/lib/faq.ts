import { FREE_MOCKS_PER_EXAM, FREE_QUESTIONS_PER_CHAPTER, PACK_PRICE_INR, TRIAL_DAYS } from './paywall'

export const SUPPORT_EMAIL = 'support@prepvault.online'

/** The FAQ shown on every exam's unlock page and on /faq. Numbers come from paywall.ts so the answers can't drift from the rules. */
export const FAQ: { title: string; items: { q: string; a: string }[] }[] = [
  { title: 'Free trial & preview', items: [
    { q: 'How do I start the free trial?', a: `Sign in with Google, or sign up with an email and verify it. The ${TRIAL_DAYS}-day trial starts by itself the first time you sign in with a verified email. No card is needed, and each account gets one trial.` },
    { q: 'Does the trial cover every exam?', a: `Yes. For ${TRIAL_DAYS} days every exam is fully open: all past papers, every chapter and every solution. When it ends, each exam goes back to the free preview until you unlock it.` },
    { q: 'What is in the free preview?', a: `${FREE_QUESTIONS_PER_CHAPTER} questions in every chapter and ${FREE_MOCKS_PER_EXAM} full past-paper mocks for each exam. Step-by-step solutions and the rest of the question bank need the exam unlocked.` },
    { q: 'Do I need an account to try it?', a: 'No. You can open the free preview as a guest, and your progress is saved in that browser. Sign in to keep it across devices and to start the free trial.' },
    { q: 'What happens when my free trial ends?', a: 'Every exam drops back to its free preview until you unlock it. Your progress, history and bookmarks are kept, so nothing you did is lost.' },
  ] },
  { title: 'Pricing', items: [
    { q: 'How much does it cost?', a: `Unlocking an exam is ₹${PACK_PRICE_INR[1]} for one exam, ₹${PACK_PRICE_INR[2]} for a pack of two exams or ₹${PACK_PRICE_INR[4]} for a pack of four. Prices are in Indian rupees (INR) and you pay once. You can try every exam first, free: a preview of ${FREE_QUESTIONS_PER_CHAPTER} questions per chapter and ${FREE_MOCKS_PER_EXAM} mocks, and a ${TRIAL_DAYS}-day free trial of everything.` },
    { q: 'What do I get when I unlock an exam?', a: 'Lifetime access to that exam: every past paper as a timed mock, the full chapter-wise question bank, step-by-step solutions, and the dashboard for that exam. "Lifetime" means for as long as Prep Vault is operated. Features we add later for that exam are included.' },
  ] },
  { title: 'Payments', items: [
    { q: 'Is it a subscription?', a: 'No. It is a one-time payment per exam (or per pack of exams), with no renewals. You keep access for as long as Prep Vault runs.' },
    { q: 'How do I pay, and is it safe?', a: 'Payments go through Razorpay in its own secure window, where you pick from the payment methods it offers. Your card or UPI details are entered there and never reach our servers.' },
    { q: 'I paid but the exam is still locked', a: `Access normally opens within a few seconds of paying. If it has not, reload the page and wait a minute. Still locked? Email ${SUPPORT_EMAIL} with the email address you paid with and we will sort it out.` },
  ] },
  { title: 'Using Prep Vault', items: [
    { q: 'Which devices can I use?', a: 'Any browser on your phone, tablet or laptop. Sign in and your progress, bookmarks and mock history follow you across devices.' },
    { q: 'Where do the questions come from?', a: 'Official question papers and answer keys, reproduced for education, with solutions written by us. Questions from open-licensed sources keep their licence, and every question credits its source on the practice screen.' },
    { q: 'Are the answers reliable?', a: 'Each answer is checked against the official key and an independent re-solve. If a published key is wrong we correct it and mark the question "answer corrected"; you can report any question from the practice screen.' },
  ] },
  { title: 'Need help?', items: [
    { q: 'How do I contact support?', a: `Email ${SUPPORT_EMAIL} for any support request or question, including payment problems. Mention your account email so we can find you quickly.` },
  ] },
]
