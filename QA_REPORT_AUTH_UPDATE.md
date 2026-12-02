# QA notes — account improvements

## Checks completed in the editing environment
- `node --check` passed for `script.js`, `biosphere-upgrades.js`, `final-polish.js`, `supabase-auth.js`, `api/admin-users.js`, `api/plant-identify.js`, `api/plant-disease.js` and `sw.js`.
- `index.html` parsed successfully with Python's HTML parser.
- Confirmed the admin dashboard navigation starts hidden and the server endpoint checks the logged-in Supabase user against `public.biosphere_admins` before returning account data.

## Existing test-suite issue
- `npm test` does not pass in this ZIP: `tests/plant-identify.test.mjs` currently receives HTTP 400 where its mock expects 200 (`bodyType: undefined`).
- Running `tests/plant-disease.test.mjs` separately also returns HTTP 400 where its mock expects 200.
- These failures are in the existing API test fixtures/request mocks and were present in the project baseline; they are not evidence that the new account features failed. They should be repaired and retested separately.

## Not verified from this container
- Supabase password-reset email delivery and redirect allow-list.
- Production Vercel environment variables, admin allow-list SQL and live-site behaviour.
- Actual account listing against the user's Supabase project.

Complete the steps in `ADMIN_SETUP_GUIDE.md` and test using one admin and one ordinary account after deployment.
