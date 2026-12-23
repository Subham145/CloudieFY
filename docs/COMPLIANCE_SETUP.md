# Cloudiefy compliance pages — deployment and operations

## Infrastructure created

- Neon project: `Cloudiefy Compliance`
- Neon project ID: `sparkling-unit-20995603`
- Region: AWS Asia Pacific (Singapore), `aws-ap-southeast-1`
- Default branch: `main`
- Database: `cloudiefy_compliance`
- Runtime database role: `cloudiefy_app` (read/write, scoped to this database's public schema)
- Vercel project: `cloudie-fy`
- Git branch: `compliance/neon-data-deletion`

The Neon project is separate from other Cloudiefy databases. The compliance branch has a Vercel Preview-only encrypted variable named `CLOUDIEFY_COMPLIANCE_DATABASE_URL`. Production has not been configured or changed.

## Tables

- `data_deletion_requests`: website requests, contact details, type, review status and a hash of the private tracking token.
- `deletion_request_events`: submission and later review history.
- `meta_data_deletion_callbacks`: Meta callback confirmation hashes and review status.
- `contact_messages`: contact-form submissions.

The API never returns database connection details. Do not commit a database URL, app secret or other credentials.

## Vercel environment variables

Configure these as **Encrypted** (or Sensitive) values. Never add them to GitHub.

| Variable | Preview | Production | Purpose |
| --- | --- | --- | --- |
| `CLOUDIEFY_COMPLIANCE_DATABASE_URL` | Set for this branch | Not set | Neon runtime connection using `cloudiefy_app` |
| `META_APP_SECRET` | Not set | Not set | Verify Meta `signed_request` HMAC |

Before production release:
1. Add `CLOUDIEFY_COMPLIANCE_DATABASE_URL` to Vercel Production using the `cloudiefy_app` role. Do not use the Neon owner role for web requests.
2. Add the Meta App Secret as `META_APP_SECRET` after selecting the actual Meta app that owns the WhatsApp integration.
3. Redeploy and test the production API with a valid Meta-generated callback. The endpoint intentionally returns HTTP 503 until `META_APP_SECRET` is configured.
4. Keep Vercel Deployment Protection enabled for Preview. Production should be reviewed separately.

## Public URLs

- `/privacy-policy`
- `/terms-and-conditions`
- `/data-deletion`
- `/contact`
- `/about-us` (the existing `/about` route remains available)

The public sitemap is `/sitemap.xml`; `robots.txt` allows public pages and excludes `/api/`.

## API endpoints

- `POST /api/contact`: validates and saves contact enquiries.
- `POST /api/data-deletion`: records a website deletion request, creates a one-time random tracking token and stores only its SHA-256 hash.
- `POST /api/data-deletion-status`: checks a website request using both its reference and private token.
- `POST /api/meta-data-deletion`: verifies the Meta `signed_request`, stores a hash of the Meta user ID, and returns `url` plus `confirmation_code`.
- `GET /api/meta-data-deletion-status?confirmation_code=...`: returns the Meta callback's current workflow status.

Use `https://cloudiefy.com/api/meta-data-deletion` as the Meta Data Deletion Request URL only after the production callback is configured and tested.

## Important workflow limits — not yet a complete admin system

- Website deletion requests are stored as `verification_pending`. The requester must save their reference and private tracking token; the token is shown only once.
- Meta callback records begin as `pending_review`. The callback validates the signature and returns the required confirmation response, but it does **not** delete customer data automatically.
- A person with authorised database access must verify the request, identify every system in scope, perform approved deletion or document a valid exception, and update the status/history.
- There is no administrator dashboard or staff email notification in this branch. Contact form entries are stored in `contact_messages`; they are not automatically emailed to the support inbox.
- Do not mark a request `completed` until the corresponding data-removal work has actually been carried out and recorded.

## Manual review examples (authorised staff only)

Inspect pending website requests:

```sql
SELECT request_reference, full_name, email, request_type, status,
       verification_status, created_at
FROM public.data_deletion_requests
WHERE status NOT IN ('completed', 'rejected')
ORDER BY created_at ASC;
```

Inspect Meta callback records without exposing the original Meta user identifier (only its hash is stored):

```sql
SELECT id, status, created_at, updated_at, completed_at
FROM public.meta_data_deletion_callbacks
WHERE status <> 'completed'
ORDER BY created_at ASC;
```

Status changes should be made transactionally and accompanied by an event in `deletion_request_events`. Keep internal notes free of passwords, access tokens and unnecessary personal details.

## Before publishing legal claims

Confirm and record:
- The real WhatsApp Cloud API flow used by each live product, including where webhook payloads, message content, templates and delivery metadata are stored.
- Any additional hosting, email, logging, analytics, monitoring, messaging or support providers that can access personal data.
- Service-specific retention periods and backup/restore implications.
- The legal/business exceptions that may prevent immediate deletion.
- Who receives and handles contact and privacy-request notifications, and the operational response target.

The Privacy Policy uses general retention wording rather than an invented day-count because those schedules have not yet been confirmed. The policy identifies Vercel and the provisioned Neon Singapore database; it does not claim all processing occurs in Singapore.

## Verification record

The compliance branch produced a Vercel Preview deployment with state `READY` after the JSX syntax correction in `src/pages/About.jsx`. The Preview is covered by the project's Vercel protection, so unauthenticated public-route tests were not treated as successful. Production has not been deployed or modified.
