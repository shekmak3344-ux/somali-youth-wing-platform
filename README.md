# Somali Prosperity Party Youth Wing — Actual Runnable Web Application

This is the first runnable application implementation derived from the consolidated Youth Wing Master Specification and its V3 additions.

## Stack
Next.js 16.3.3 · React 19 · TypeScript · PostgreSQL 17 · Prisma ORM 7.10 · JWT httpOnly session cookie · bcrypt.

## Run
1. `cp .env.example .env`
2. `docker compose up -d`
3. `npm install`
4. `npm run db:push`
5. `npm run db:seed`
6. `npm run dev`
7. Open `http://localhost:3000`

Demo: `admin` / `Admin@12345`. Change it immediately for real deployment.

## Working in this release
- Authentication/session
- Governance admin seed
- Dashboard
- Member registration/list
- Server-side scope checks
- Region/Zone/City/Woreda dependent dropdowns
- Jigjiga: Duda-Hidi, Karamarda, Garab-Case, Laaca, Qoor-Dhere
- 21 Files UI and File 21 title
- Audit log API
- Archive endpoint
- Users/Roles view
- PostgreSQL persistence
- Basic security tests

## Production completion
Domain screens for the remaining sectors (meeting minutes, letters, planning, M&E, checklist, reports, former leadership, annual evaluation, official grades, job creation, opportunities, partners, Zoom, orders, notifications) are represented in the handoff package but require their full CRUD workflows, permissions, file storage, QR templates and UAT before public production.
