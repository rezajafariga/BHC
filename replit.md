# Business Health Check

## Overview
A mobile-first web application for Growth Accountants Inc. that guides trades business owners through connecting their CRA and QuickBooks accounts to receive a free financial health report showing recoverable cash. Includes a protected admin dashboard for tracking all users.

## Architecture
- **Frontend**: React with TypeScript, Tailwind CSS v4, shadcn/ui components, wouter routing
- **Backend**: Express.js with session-based auth
- **Database**: PostgreSQL with Drizzle ORM
- **Storage**: `server/db.ts` connects to PostgreSQL via `DATABASE_URL`

## Branding
- **Company**: Growth Accountants Inc.
- **Colors**: #F5A503 (brand-gold, CTAs), #193441 (brand-dark, headers/navbars)
- **Fonts**: Roboto Slab (headings via `--font-heading`), Inter (body)
- **Logo**: `@assets/Logo_1772800787455.png`
- **CSS Variables**: `--color-brand-dark`, `--color-brand-gold` defined in index.css

## User Flow
1. **Landing Page** (`/`) - VSL page with email input. User enters email, receives login credentials (email + auto-generated password) to track their report progress.
2. **Business Details** (`/intro`) - Collects name, phone number, CRA business number, and business name.
3. **Connect CRA** (`/connect-cra`) - Opens CRA login site in new tab, user confirms authorization. Links to https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services.html
4. **Connect QuickBooks** (`/connect-qb`) - Simulated QuickBooks OAuth connection
5. **Health Report** (`/report`) - Dashboard showing: health score, cash recovery items, cash leaks, AR risk, revenue trends, future opportunities, and CTA to book a call

## Admin System
- **Admin Login** (`/admin`) - Protected login page (default: admin/admin)
- **Admin Dashboard** (`/admin/dashboard`) - View all users with filtering, step timing, and admin management
- Session-based authentication guards admin routes
- Admin accounts stored in `admin_users` DB table (seeded from ADMIN_USERNAME/ADMIN_PASSWORD env vars on startup)
- Admin management: add/remove admin users from the dashboard UI

## Key Files
- `client/src/pages/` - All 7 screens (5 user + 2 admin)
- `client/src/components/StepIndicator.tsx` - Progress indicator component
- `client/src/components/FloatingChat.tsx` - AI chat assistant widget
- `client/src/lib/api.ts` - API client functions
- `server/routes.ts` - REST API endpoints with admin auth middleware
- `server/storage.ts` - Database storage with Drizzle queries, mock report generation
- `server/db.ts` - Database connection
- `shared/schema.ts` - Data model (healthCheckUsers table, ReportData type)

## Database Schema
- `health_check_users` table: id, email, password, name, phone, business_number, company_name, start_time, current_step, completed, cra_connected, qb_connected, report_data, step_timestamps (jsonb)
- Steps: started → details_collected → cra_connected → quickbooks_connected → report_generated
- `step_timestamps` records ISO timestamps for when user enters each step (e.g. `{"started":"2026-03-13T...", "details_collected":"2026-03-13T..."}`)

## Components
- `client/src/components/CRATutorial.tsx` - Interactive 5-step CRA authorization walkthrough modal
- `client/src/components/QBTutorial.tsx` - Interactive 5-step QuickBooks connection walkthrough modal

## API Endpoints
### User Routes
- `POST /api/health-checks` - Create session with email (returns existing if email already used)
- `GET /api/health-checks/:id` - Get session
- `PATCH /api/health-checks/:id/details` - Update user details (name, phone, businessNumber, companyName)
- `POST /api/health-checks/:id/connect-cra` - Mark CRA connected
- `POST /api/health-checks/:id/connect-qb` - Mark QB connected
- `POST /api/health-checks/:id/generate-report` - Generate health report
- `PATCH /api/health-checks/:id/step` - Update step

### Admin Routes
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/me` - Check admin auth status
- `GET /api/admin/users` - Get all users (protected)
