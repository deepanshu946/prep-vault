import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Logo } from '../components/ui'
import { SiteFooter } from '../components/SiteFooter'
import { BUSINESS, POLICY_UPDATED, ownerFill } from '../lib/business'
import { FREE_MOCKS_PER_EXAM, FREE_QUESTIONS_PER_CHAPTER, PACK_PRICE_INR, TRIAL_DAYS } from '../lib/paywall'
import { useTitle } from '../lib/useTitle'

const B = BUSINESS
const mail = <a href={`mailto:${B.supportEmail}`}>{B.supportEmail}</a>
const PRICES = `₹${PACK_PRICE_INR[1]} for one exam, ₹${PACK_PRICE_INR[2]} for a pack of two exams, or ₹${PACK_PRICE_INR[4]} for a pack of four exams`

/** The public policy pages live outside the sign-in gate: anyone can read them without an account, and they do not wait for any data to load. */
function PolicyPage({ title, intro, children, draft }: { title: string; intro?: string; children: ReactNode; draft?: boolean }) {
  useTitle(title)
  return (
    <>
      <header className="app-top">
        <div className="app-top-in">
          <Link to="/" className="brand"><Logo /><span className="brand-name">{B.siteName}</span></Link>
          <nav><Link to="/exams">Exams</Link><Link to="/faq">FAQ</Link><Link to="/contact">Contact</Link></nav>
        </div>
      </header>
      <main className="app-body policy">
        <article>
          <h1>{title}</h1>
          <p className="policy-meta">Last updated {POLICY_UPDATED}</p>
          {draft && <div className="warnbox" role="note"><b>Draft for the owner to confirm.</b> Parts of this page are placeholders or proposals and must be checked and filled in before this site is reviewed by Razorpay.</div>}
          {intro && <p className="policy-intro">{intro}</p>}
          {children}
        </article>
      </main>
      <SiteFooter />
    </>
  )
}

export function Privacy() {
  return (
    <PolicyPage title="Privacy Policy" intro={`${B.siteName} (${B.domain}) is a question bank and mock-test site for competitive exams. This page explains what information we keep, why, and who helps us run the site.`}>
      <h2>What we collect</h2>
      <ul>
        <li><b>Your account.</b> Your name, email address and how you sign in (Google, or an email and password). Sign-in is handled by Google Firebase Authentication. We never see your Google password, and passwords for email accounts are stored by Firebase, not by us.</li>
        <li><b>Your study data.</b> The questions you answer and how long each took, bookmarks, notes and tags, mock-test attempts and results, the exams you follow and your daily goal. It is saved to your account so it follows you across devices. Without an account (guest mode) it stays only in your own browser.</li>
        <li><b>Payment records.</b> When you unlock an exam we keep which exam(s) you bought, the amount, the order and payment IDs and the time. You enter your card, UPI or bank details in Razorpay's secure window. They never reach our servers and we never see or store them.</li>
        <li><b>Reports you send.</b> If you report a mistake in a question, we keep the question ID, your message and your account ID.</li>
        <li><b>Technical data.</b> Our hosting provider records ordinary server logs (such as IP address and browser type) to keep the site running and secure.</li>
      </ul>
      <h2>How we use it</h2>
      <p>To let you sign in, save and show your progress, give you access to the exams you have paid for or are trialling, fix mistakes in questions, help you when you write to support, and keep the service secure. We send only the emails that accounts need (such as email verification and password reset). We do not send marketing email, and we do not sell your data.</p>
      <h2>Who helps us run the site</h2>
      <ul>
        <li><b>Google Firebase</b>: sign-in and your saved study data.</li>
        <li><b>Supabase</b>: the question bank and payment records.</li>
        <li><b>Cloudflare</b>: hosting and delivery of the site.</li>
        <li><b>Amazon Web Services</b>: storage and delivery of question images.</li>
        <li><b>Razorpay</b>: taking payments. Razorpay handles your payment details under its own privacy policy.</li>
        <li><b>Google Fonts</b>: the typefaces used on the site are loaded from Google.</li>
      </ul>
      <p>We do not use advertising or analytics trackers.</p>
      <h2>Cookies and browser storage</h2>
      <p>The site stores a few things in your browser: your sign-in session, your theme, your guest progress, and small preferences such as the exam you are focused on. These are needed for the site to work. There are no advertising cookies.</p>
      <h2>Your choices and deleting your data</h2>
      <p>In <Link to="/account">Settings</Link> you can delete all of your study data yourself. To delete your account and any remaining data, email {mail} from the address you signed up with and we will reply within {B.responseTime}. Payment records may have to be kept for longer for accounting and legal reasons.</p>
      <h2>Students under 18</h2>
      <p>{B.siteName} is for students preparing for exams. If you are under 18, please use it with the knowledge of a parent or guardian.</p>
      <h2>Changes and contact</h2>
      <p>If we change this policy we will update the date above. Questions? Write to {mail}.</p>
    </PolicyPage>
  )
}

export function Terms() {
  return (
    <PolicyPage title="Terms & Conditions" intro={`By using ${B.domain} you agree to these terms. They are written to be read, so please do.`}>
      <h2>Using {B.siteName}</h2>
      <p>{B.siteName} is for your own exam preparation. You can browse the free preview as a guest. To save progress across devices, to start the free trial or to buy an exam, you need an account, and you must give accurate details and keep your password safe. You are responsible for what happens on your account. One person per account: please do not share your login.</p>
      <h2>Free preview, free trial and paid access</h2>
      <ul>
        <li><b>Free preview.</b> Every exam lets you try {FREE_QUESTIONS_PER_CHAPTER} questions in each chapter and {FREE_MOCKS_PER_EXAM} full past-paper mocks, without paying.</li>
        <li><b>Free trial.</b> A new account with a verified email gets {TRIAL_DAYS} days of full access to every exam, once. When it ends, each exam returns to the free preview unless you have bought it.</li>
        <li><b>Paid access.</b> You can unlock an exam for {PRICES}. Prices are in Indian rupees (INR) and the amount you pay is the amount shown at checkout. It is a one-time payment for that exam, not a subscription, and it never renews.</li>
        <li><b>How long access lasts.</b> Your access to an exam you have unlocked lasts for as long as {B.siteName} is operated (this is what we mean by "lifetime access"). Features we add later for an exam you have unlocked are included at no extra cost.</li>
      </ul>
      <h2>Payments</h2>
      <p>Payments are processed by Razorpay. Access is added to your account as soon as the payment succeeds. Refunds are covered in our <Link to="/refunds">Cancellation &amp; Refund Policy</Link>, and how access is delivered in our <Link to="/delivery">Delivery page</Link>.</p>
      <h2>Content and fair use</h2>
      <p>Past papers and answer keys are reproduced for education, and open-licensed sources keep their licences. The solutions and explanations are ours. You may use everything for your own study. You may not copy it, resell it, republish it, share paid content with others, or use bots or scripts to collect it.</p>
      <h2>Accuracy</h2>
      <p>We check answers against the official key and an independent re-solve, and we correct mistakes when we find them (you can report one from any question). Even so, errors can happen, and we cannot promise any result in any exam.</p>
      <h2>Keeping the service running</h2>
      <p>We may change, pause or improve the site, and we may suspend an account that breaks these terms or abuses the service. To the extent the law allows, the service is provided as it is, and we are not liable for losses that come from relying on it.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India. Disputes will be handled by the courts at {ownerFill(B.jurisdiction, 'city / state')}.</p>
      <h2>Contact</h2>
      <p>{B.legalName ? `${B.legalName}. ` : ''}Questions about these terms: {mail}. See also <Link to="/contact">Contact us</Link>.</p>
    </PolicyPage>
  )
}

export function Refunds() {
  return (
    <PolicyPage title="Cancellation & Refund Policy" draft={B.draft.refunds}
      intro={`${B.siteName} is a digital product with instant access. Every exam has a free preview and a ${TRIAL_DAYS}-day free trial, so you can see exactly what you are getting before you pay.`}>
      <h2>Cancellation</h2>
      <p>Buying an exam is a one-time payment. There is no subscription and no renewal, so there is nothing to cancel.</p>
      <h2>When we refund</h2>
      <p>Write to {mail} within <b>{B.refundWindowDays} days</b> of the payment, with the email you paid with and the payment ID from your receipt, if:</p>
      <ul>
        <li>you were charged more than once for the same exam, or</li>
        <li>your payment went through but the exam stayed locked and we could not fix it after you contacted us.</li>
      </ul>
      <p>If you were charged but the payment shows as failed, the amount is normally returned to your account automatically by your bank or Razorpay within a few working days. If it is not, write to us and we will help.</p>
      <h2>When we do not</h2>
      <p>Once access to an exam has been delivered, we do not offer refunds for a change of mind. That is what the free preview and the free trial are for.</p>
      <h2>How refunds are paid</h2>
      <p>Approved refunds go back to the original payment method through Razorpay. Banks usually take 5 to 7 working days to show the money.</p>
      <h2>Contact</h2>
      <p>{mail}. We reply within {B.responseTime}.</p>
    </PolicyPage>
  )
}

export function Contact() {
  return (
    <PolicyPage title="Contact Us" draft={B.draft.contact} intro="The fastest way to reach us is email. Please include the email address of your account so we can find you quickly.">
      <h2>Support</h2>
      <p>Email: {mail}<br />Reply time: within {B.responseTime}.</p>
      <p>For a payment question, please add your payment ID (you can find it in <Link to="/account/purchases">My purchases</Link> or in Razorpay's email receipt).</p>
      <h2>Business details</h2>
      <dl className="policy-dl">
        <div><dt>Name</dt><dd>{ownerFill(B.legalName, 'registered or trading name')}</dd></div>
        <div><dt>Address</dt><dd>{ownerFill(B.address, 'postal address')}</dd></div>
        <div><dt>Phone</dt><dd>{ownerFill(B.phone, 'phone number')}</dd></div>
        <div><dt>Website</dt><dd>{B.domain}</dd></div>
      </dl>
      <h2>More</h2>
      <p>Answers to common questions are in the <Link to="/faq">FAQ</Link>. See also our <Link to="/privacy">Privacy Policy</Link>, <Link to="/terms">Terms</Link> and <Link to="/refunds">Refund Policy</Link>.</p>
    </PolicyPage>
  )
}

export function Delivery() {
  return (
    <PolicyPage title="Delivery Policy" intro={`${B.siteName} sells a digital service. Nothing is shipped and there are no delivery charges.`}>
      <h2>How you get access</h2>
      <p>The moment your payment succeeds, the exam is unlocked on your account. You do not need to do anything else, and it is usually instant. Sign in on any device and it is there.</p>
      <h2>If an exam is still locked after you paid</h2>
      <p>Reload the page and wait a minute. If it is still locked, email {mail} with your payment ID and we will fix it. See the <Link to="/refunds">Refund Policy</Link> if we cannot.</p>
      <h2>Pricing</h2>
      <p>{PRICES}. One-time, in INR, for lifetime access (for as long as {B.siteName} is operated).</p>
    </PolicyPage>
  )
}
