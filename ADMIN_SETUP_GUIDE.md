# HinduKush BioSphere — account and admin setup

This update adds an explicit sign-out menu, Supabase password recovery, and a protected read-only admin dashboard.

## 1. Add the database administrator allow-list

1. Open the Supabase project used by HinduKush BioSphere.
2. Open **SQL Editor** and create a new query.
3. Paste the contents of `supabase/admin-dashboard-setup.sql`.
4. Replace `REPLACE-WITH-YOUR-LOGIN-EMAIL` with the email address of the account that should be the administrator. That account must already exist in Supabase Authentication → Users.
5. Run the SQL. The final query should return the administrator email.

The admin table has Row Level Security enabled and direct access is revoked from normal browser users. The website checks admin membership on the server.

## 2. Add Vercel environment variables

In Vercel → HinduKush BioSphere project → Settings → Environment Variables, add:

- `SUPABASE_URL` — the project's Project URL
- `SUPABASE_ANON_KEY` — the project's publishable/anon key
- `SUPABASE_SERVICE_ROLE_KEY` — the project's **secret service-role key**

Add them to Production (and Preview if you test previews), then redeploy. The service-role key is used only by `api/admin-users.js` on the server. Never paste it into `supabase-config.js`, HTML, or any browser-visible file. Do not share it in chat.

## 3. Allow password reset redirects in Supabase

In Supabase → Authentication → URL Configuration:

- Set Site URL to `https://hindukush-biosphere.vercel.app`
- Add `https://hindukush-biosphere.vercel.app/?auth=reset` to Redirect URLs
- If using Vercel preview deployments, add the specific preview URL there too.

Password reset email delivery must be configured in Supabase Auth. When the user opens the email link, the site presents a new-password form.

## 4. Test after deployment

- Log in as an ordinary user: My Account → Log out should sign out and return to the logged-out state.
- On the login form, enter the email address and choose **Forgot password?**. Check the inbox and follow the link to set a new password.
- Log in with the email promoted in step 1. The Admin Dashboard link should appear.
- The admin page should show registered accounts, email confirmation status and last sign-in.
- Log in as a normal user in a private/incognito window: the Admin Dashboard link must not appear, and directly opening the admin view or `/api/admin-users` must not expose account data.

## Scope and privacy

The admin dashboard is intentionally read-only. It shows account email, account creation date, email-confirmation status and last sign-in; it never displays passwords. Existing field observations in this release remain local to each browser and are not centrally synced, so they are not shown as shared admin activity.
