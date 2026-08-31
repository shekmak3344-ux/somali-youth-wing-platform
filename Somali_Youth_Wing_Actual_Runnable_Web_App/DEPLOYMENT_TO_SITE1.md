# Somali Youth Wing — Site1 deployment

## Current target
- Hosting: SmarterASP.NET / Site4Now
- Site: `site1`
- Trial: 60 days (provider states no credit card is required for the trial)
- Framework: Next.js + Node.js
- Database: PostgreSQL

## 1. Connect GitHub (recommended)
1. Push this project to a private GitHub repository.
2. In Site1, open **GitHub**.
3. Authorize GitHub and select the repository.
4. Use the production branch (`main`).
5. Build command: `npm install && npm run build`
6. Start command: `npm start`
7. Output directory: `.next` (provider's Next.js auto-detection may set this automatically).

## 2. Environment variables
Set these in the Site1/Node.js application settings:

`DATABASE_URL` = your PostgreSQL connection string

`AUTH_SECRET` = a long random secret (do not reuse the example)

## 3. Database
Create a PostgreSQL database in the hosting control panel. Then run the Prisma schema migration/push from the deployment environment as permitted by the provider. For a first deployment of this package, `npm run db:push` initializes the schema; after production stabilizes, use versioned Prisma migrations.

## 4. Node.js
Enable Node.js for the site in the hosting control panel. The included `web.config` is provided for Windows/IIS Node hosting when deploying by ZIP/FTP.

## 5. Test URL
First test the assigned Site4Now temporary URL. Confirm:
- `/login`
- `/dashboard`
- `/members`
- `/files`
- location dropdown APIs
- PostgreSQL connectivity

## 6. Domain
After `somaliyouthwing.org` is registered, point its nameservers to the provider's official nameservers:
- NS1.SITE4NOW.NET
- NS2.SITE4NOW.NET
- NS3.SITE4NOW.NET

Then add the domain to Site1 and enable SSL. Do not expose FTP or database credentials publicly.
