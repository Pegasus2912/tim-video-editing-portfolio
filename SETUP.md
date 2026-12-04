# Pegasus2912: Setup Guide

## 0. What was verified, and how
| Area | Verified with | Result |
|---|---|---|
| Website, hero animation, pricing hover, German/English, mobile (390 px), CSP headers | **Real Chromium browser** against the local server (with the production security headers of `vercel.json`) | passed, no console errors |
| Discord video + thumbnail | Real Chromium: MP4 decodes (720x960, 19.6 s), plays, time advances; poster loads | passed |
| Customer: register, e-mail verification, login, logout, password reset, dashboard, orders, messages | Real Chromium against local stand-ins for Supabase Auth/database | passed |
| Order -> Stripe Checkout -> signed webhook -> paid -> customer + admin; **successful, declined, cancelled, expired** payments; "Pay now" retry; forged/replayed webhooks | Real Chromium + the real `stripe` library + a local Stripe stand-in that signs webhooks | passed |
| Admin: login, authenticator (2FA) setup + re-login, dashboard numbers, orders, status change, messages, customers, prices, portfolio, uploads (signed-URL flow), About, contact, System check; customer refused by all admin endpoints | Real Chromium + local stand-ins | passed |
| Database policies (RLS), customer erasure, profile trigger | **Real PostgreSQL 16** with Supabase-like roles | passed |
| Deployment structure: 9 API functions are created, files are included | **Real `vercel build`** (Vercel CLI) | passed |
| **NOT verified:** your real Supabase project, your real Stripe account, Resend, your real Vercel deployment, YouTube playback (no internet in the test environment), the Windows `.bat` script | needs your accounts | **you must run the checks in section 2 step 7** |

## 1. Why things were broken (diagnosed)
Your screenshots show: empty account page, "Video konnte nicht geladen werden", ordering "nicht verfügbar". All three come from the same situation: the **API and media files were not deployed** (`/api/health` = 404, files missing). The account page showed nothing because its script did not run. The project is now protected against this: every page script has a unique name, a *boot guard* shows the exact reason instead of an empty page, `/deploy-check.html` tests your live site, and images/video now live in the site root (no sub-folders needed except `api/`).

## 2. Quick start (do these in order)
1. **Upload the project correctly.** Unzip, then double-click `publish-to-github.bat` (Windows, needs Git for Windows) or run `bash publish-to-github.sh` (Mac/Linux). It copies EVERYTHING including the `api` folder into your repository and removes old files. (Alternative: open the repo, press `.` (github.dev), drag the unzipped folders in, commit.) Dragging out of a ZIP window loses folders: extract first.
2. **Open `https://YOUR-DOMAIN/deploy-check.html`.** All 6 lines must be OK. If not, it tells you what is missing/where the files are.
3. **Supabase** (supabase.com): create a project. SQL Editor: run `supabase/schema.sql`, then `supabase/migration-002-accounts-cms.sql`, then `supabase/migration-003-storage-deletion.sql`. Authentication: enable e-mail sign-up and **Confirm email**; URL Configuration: Site URL = your domain, add `https://YOUR-DOMAIN/account.html` to Redirect URLs; SMTP: set a custom SMTP (see section 5, otherwise real customers get no verification mail); Multi-Factor: TOTP on. Project Settings -> API: copy Project URL, anon/publishable key and service_role/secret key.
4. **Your admin account (secure first login).** Supabase -> Authentication -> Users -> Add user: `Info@statelight.de` + a strong password you choose (tick *Auto Confirm User*). SQL Editor: `insert into public.admins (user_id) select id from auth.users where email = 'Info@statelight.de';`. Only this user ID can ever be admin; there is no admin sign-up and no default password.
5. **Stripe** (section 4): create keys + webhook, add your bank account.
6. **Vercel -> Project -> Settings -> Environment Variables** (Production): the variables from `.env.example`. Then Deployments -> Redeploy. Settings -> General: Framework "Other", Root Directory empty, Build/Output/Install commands empty, Node 24.x.
7. **Check:** open `/api/health` (JSON, `"ok":true` when everything is set). Open `/admin.html`, sign in (Info@statelight.de + your password). First time: tap "Open in authenticator app" or type the key into Google/Microsoft Authenticator, enter the 6-digit code. Open the **System** tab: it lists every missing setting with the exact fix (Stripe mode, payouts, webhook ...). Register a test customer at `/account.html`, order with the test card, watch it appear in the admin.

## 3. How customers and you log in
* **Customers:** `/account.html` (the **Login** button top right) -> Register (name, e-mail, password with 10+ characters) -> click the link in the verification e-mail -> Log in. They see their orders, statuses, messages (after payment), can change name/language/password, pay an unpaid order ("Pay now"), and delete their account.
* **You:** `/admin.html` with your e-mail, password and the 6-digit authenticator code. Tabs: Overview, Orders, Messages, Customers, Prices, Portfolio (incl. video/thumbnail upload, max 50 MB / 5 MB), Content (About + contact), System. Changes appear on the public site on the next page load.
* Security: admin rights = valid login + exact `ADMIN_EMAIL` + your user ID in table `admins` + 2FA, checked on the server for every call. Customers cannot reach any admin endpoint (tested). Database policies stop customers from reading other customers' data or changing payment/status (tested on PostgreSQL).

## 4. Stripe: receiving the money in YOUR bank account
* Payments always go to the Stripe account whose **secret key** is in `STRIPE_SECRET_KEY`. Stripe then pays out to the bank account you register **inside Stripe**.
* **Where to enter your bank details: only in the Stripe Dashboard** (Settings -> Business -> *Bank accounts and currencies*, then finish "Activate your account"/identity verification). The website never sees or stores bank or card data. (Menu names can change slightly.)
* **Test mode first:** Dashboard in *Test mode*, Developers -> API keys -> Secret key (`sk_test_...`) -> `STRIPE_SECRET_KEY`. Developers -> Webhooks -> Add endpoint: URL `https://YOUR-DOMAIN/api/stripe-webhook`, events `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`; copy the Signing secret (`whsec_...`) -> `STRIPE_WEBHOOK_SECRET`.
* Test cards: success `4242 4242 4242 4242`; declined `4000 0000 0000 0002` (stays on the Stripe page); close/Back = cancelled (order stays unpaid, customer can use "Pay now"); an abandoned checkout expires and the webhook cancels the order.
* **Going live:** switch Stripe to live mode, use the live secret key (`sk_live_...`), create the webhook again in live mode (new `whsec_...`), replace both variables, redeploy, check the System tab shows "Live mode" and payouts enabled, make one real small order and refund it.
* The server only trusts the signed webhook (amount and currency are checked, duplicates ignored). The price is read from the database on the server, never from the browser.

## 5. E-mail
Two senders: **Supabase** sends verification and password-reset mails; **this site** sends order received / payment confirmed / status changed / new message / account deleted mails through **Resend**. Resend: create account, verify your domain (DNS), create an API key -> `RESEND_API_KEY`, sender -> `MAIL_FROM`. Supabase's built-in mailer only reaches your own team and is heavily rate-limited: in Supabase -> Authentication -> SMTP use Resend's SMTP credentials. Without Resend the shop works but sends no order/status/message mails.

## 6. Troubleshooting
* **Any problem: open `/api/health` and the admin System tab.** Codes: `SUPABASE_*` (URL/keys wrong or swapped), `SITE_URL_*` (must equal your address, no trailing slash), `MIGRATION_00x_MISSING` (run the SQL files), `STRIPE_SECRET_KEY_*` (use `sk_`, not `pk_`), `STRIPE_WEBHOOK_*` (endpoint missing/disabled/events missing), `STRIPE_PAYOUTS_DISABLED` (add bank account in Stripe), `SIGNUP_DISABLED_IN_SUPABASE`.
* Account/admin page shows "This page could not start": the box tells you which file is missing or wrong; re-upload with the publish script.
* Registration says "We could not send the verification email": set up SMTP (section 5).
* Admin login says "not registered as administrator": run the SQL in step 4. "Email not confirmed": confirm the user in Supabase.
* Vercel logs (Project -> Logs) contain one line per failure, e.g. `[api:checkout] setup incomplete: STRIPE_SECRET_KEY_MISSING`.
* Local check before pushing: `npm install`, `npm run check` (all files present), `npm run dev` (local server). After deploying: `npm run verify -- https://YOUR-DOMAIN`.

## 7. Legal and risks
`legal.html` is an English template: add your address, terms, withdrawal information and German texts (qualified advice). Paid orders survive account deletion only anonymised; ask your tax advisor what you must keep. Rate limiting is per serverless instance (use Vercel Firewall for strict limits). Use 2FA on GitHub, Vercel, Supabase, Stripe, Resend. `HIDE_EXISTING_EMAIL=1` hides whether an e-mail already has an account. The CSP allows `https://*.supabase.co`; replace it with your exact project host in `vercel.json` for stricter security.
