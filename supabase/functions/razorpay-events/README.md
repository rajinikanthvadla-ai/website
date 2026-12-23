# Verified Razorpay events

This code stays inactive until the database, function and webhook are configured. It records account events. Course attribution and enrollment are separate.

1. In a test project with the existing admin guard, run supabase/academy-payments.sql. Verify anonymous users cannot read or write the table.
2. Set RAZORPAY_ACCOUNT_ID and RAZORPAY_WEBHOOK_SECRET in Supabase function secrets. Use a fresh webhook secret distinct from the API secret. Keep all credentials out of Git and browser code.
3. Deploy only this function with `supabase functions deploy razorpay-events --no-verify-jwt`. The handler checks the signature over the raw body. Leave authentication enabled on all other functions.
4. Configure the HTTPS function URL in Razorpay test mode for payment.captured, payment.failed and refund.processed with the matching secret. Check a test payment, replay and partial refund. Confirm the payment event table contains no contact details and no duplicate rows.
5. For production, repeat the setup with the production project and a separate live webhook secret. Reconcile amounts per currency and payment ID with Razorpay. Never infer product or paid status from browser activity. Disable the webhook first if rolling back.

Run offline tests with Node 24 from the repository root using `node scripts/test-payment-events.mjs`.
