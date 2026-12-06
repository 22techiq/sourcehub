# Production payment and security requirements

This package is an integration starter, not yet a live-payment-ready finished service.

**Before accepting live payments:**
1. Implement a server-side IntaSend webhook receiver and/or payment-status polling. Use `POST https://api.intasend.com/api/v1/payment/status/` with `{ "invoice_id": "..." }` and a server-side Bearer secret.
2. Independently validate invoice ID, `state=COMPLETE`, exact amount, currency and `api_ref` against the stored order. The redirect URL is never proof of payment.
3. After successful verification, invoke the protected `markVerifiedAndDeliver_` equivalent through an authenticated backend action. The included function is deliberately not exposed as a public route.
4. Verify webhook authenticity using the current IntaSend documentation and make processing idempotent.
5. Add server-side project host allowlisting, rate limits, bot protection, monitoring and admin authentication.
6. Gmail attachment size is limited. For larger ZIPs use expiring order-specific downloads.
7. Add a delivery outbox/reconciliation strategy: email delivery cannot guarantee exactly-once sending if a process crashes after sending but before recording success.
8. Keep all API secrets, Drive file IDs and admin credentials out of browser code.

API endpoints:
- Checkout creation: `https://api.intasend.com/api/v1/checkout/`
- Payment status: `https://api.intasend.com/api/v1/payment/status/`

The Apps Script endpoint validates a timestamped HMAC signature in the JSON body. The Vercel and Apps Script canonical payloads are matched in this package. Apps Script deployment URL is stored only in Vercel environment variables.
