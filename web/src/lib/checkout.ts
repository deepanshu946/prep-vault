/** Razorpay Checkout for a pack of 1, 2 or 4 exams. The browser never grants access: the server creates the order (price is server-side),
 * verifies Razorpay's signature (/api/verify) and also listens to Razorpay's webhook, so a closed tab still ends up paid. */
import { call } from './api'

declare global { interface Window { Razorpay?: new (opts: Record<string, unknown>) => { open(): void } } }

const loadScript = () => new Promise<void>((ok, fail) => {
  if (window.Razorpay) return ok()
  const s = document.createElement('script')
  s.src = 'https://checkout.razorpay.com/v1/checkout.js'
  s.onload = () => ok()
  s.onerror = () => fail(new Error('Could not load the payment window. Check your connection and try again.'))
  document.head.appendChild(s)
})

/** Resolves true once the server confirmed the payment, false if the window was closed without paying. Rejects with a readable message. */
export async function startCheckout(exams: string[], label: string, token: string | null, who: { name: string; email?: string }): Promise<boolean> {
  const [order] = await Promise.all([call<{ orderId: string; keyId: string; amount: number; currency: string }>('/api/checkout', token, { exams }), loadScript()])
  return new Promise((resolve, reject) => {
    let paid = false // Razorpay closes the window right after a success, which also fires ondismiss
    new window.Razorpay!({
      key: order.keyId, order_id: order.orderId, amount: order.amount, currency: order.currency,
      name: 'Prep Vault', description: `${label}: full access, one-time`,
      prefill: { name: who.name, email: who.email },
      handler: (r: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
        paid = true
        call('/api/verify', token, r).then(() => resolve(true), () => reject(new Error('Payment received, but confirming it took too long. If you were charged, access appears within a minute; refresh this page.')))
      },
      modal: { ondismiss: () => { if (!paid) resolve(false) } },
    }).open()
  })
}
