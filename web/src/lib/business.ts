/** Facts about the business that the policy pages print. Anything the owner has not supplied is null and shows up on the pages as a
 * clearly marked placeholder, so nothing is invented. Fill these in (and set the `draft` flags to false) before Razorpay reviews the site. */
export const BUSINESS = {
  siteName: 'Prep Vault',
  domain: 'prepvault.online',
  supportEmail: 'support@prepvault.online',
  /** OWNER: the registered or trading name payments are made to (as on the Razorpay account). */
  legalName: null as string | null,
  /** OWNER: postal address of the business. */
  address: null as string | null,
  /** OWNER: a phone number customers can call or WhatsApp. */
  phone: null as string | null,
  /** OWNER: city/state whose courts handle disputes, for the Terms. */
  jurisdiction: null as string | null,
  /** OWNER DECISION: how quickly support replies. */
  responseTime: '2 business days',
  /** OWNER DECISION: how many days after payment a refund can be requested (see /refunds). */
  refundWindowDays: 7,
  /** Pages still waiting for the owner. While true, the page shows a visible "draft" notice. */
  draft: { refunds: true, contact: true },
}
/** A value, or a visible placeholder when the owner has not supplied it yet. */
export const ownerFill = (v: string | null | undefined, what: string) => v?.trim() || `[${what}: owner to fill in]`
export const POLICY_UPDATED = '1 October 2026'
