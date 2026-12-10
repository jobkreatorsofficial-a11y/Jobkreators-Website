# Security policy

## Supported version

Only the latest code on the `main` branch is supported with security fixes.

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Report it privately through GitHub: open the **Security** tab of this repository and choose **Report a vulnerability**. Include what you found, the steps to reproduce it, and the impact you expect. If that option is not available, open a minimal public issue that only asks for a private contact and contains no technical details.

We aim to acknowledge reports within a few days and will keep you updated while we investigate.

## Scope

Areas that matter most for this project:

- The admin dashboard and its access control (`/admin`, `/api/admin`, `proxy.ts`).
- Candidate and employer data collected through forms, including uploaded CVs and job descriptions.
- Handling of third-party credentials (database, Clerk, Resend, Cloudinary, Gemini).

## Please do not

- Access, modify or delete data that is not yours.
- Run automated scans that degrade the live site.
- Share a vulnerability publicly before it has been fixed.

## Secrets

If you find a committed secret, report it privately as above. Do not use it. The owner should rotate the affected credential immediately.
