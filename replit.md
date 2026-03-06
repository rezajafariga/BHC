# Business Health Check

## Overview
A mobile-first web application that guides small business owners through a step-by-step process to receive a free financial health analysis of their business. Includes an admin dashboard for tracking all users.

## Architecture
- **Frontend**: React with TypeScript, Tailwind CSS v4, shadcn/ui components, wouter routing
- **Backend**: Express.js with session-based auth
- **Database**: PostgreSQL with Drizzle ORM
- **Storage**: `server/db.ts` connects to PostgreSQL via `DATABASE_URL`

## User Flow
1. **Landing Page** (`/`) - Hero with VSL video placeholder and CTA. Users enter name, email, company name to start.
2. **Introduction** (`/intro`) - Explains the 3-step process  
3. **Connect CRA** (`/connect-cra`) - Simulated CRA authorization flow
4. **Connect QuickBooks** (`/connect-qb`) - Simulated QuickBooks connection
5. **Health Report** (`/report`) - Dashboard with financial health score, cash flow risk, tax savings, profitability chart, and growth opportunities

## Admin System
- **Admin Login** (`/admin`) - Protected login page (credentials from env vars)
- **Admin Dashboard** (`/admin/dashboard`) - View all users, their progress, and completion status
- Session-based authentication guards admin routes
- Environment variables: `ADMIN_USERNAME`, `ADMIN_PASSWORD`

## Key Files
- `client/src/pages/` - All 7 screens (5 user + 2 admin)
- `client/src/components/StepIndicator.tsx` - Progress indicator component
- `client/src/components/FloatingChat.tsx` - AI chat assistant widget
- `client/src/lib/api.ts` - API client functions
- `server/routes.ts` - REST API endpoints with admin auth middleware
- `server/storage.ts` - Database storage with Drizzle queries
- `server/db.ts` - Database connection
- `shared/schema.ts` - Data model (healthCheckUsers table, ReportData type)

## Database Schema
- `health_check_users` table: id, name, email, company_name, start_time, current_step, completed, cra_connected, qb_connected, report_data

## API Endpoints
### User Routes
- `POST /api/health-checks` - Create new session (requires name, email, companyName)
- `GET /api/health-checks/:id` - Get session
- `POST /api/health-checks/:id/connect-cra` - Mark CRA connected
- `POST /api/health-checks/:id/connect-qb` - Mark QB connected
- `POST /api/health-checks/:id/generate-report` - Generate health report
- `PATCH /api/health-checks/:id/step` - Update step

### Admin Routes
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/me` - Check admin auth status
- `GET /api/admin/users` - Get all users (protected)

## Design
- Clean fintech aesthetic (Stripe/Notion inspired)
- Inter font throughout
- Blue primary color
- White/light background with subtle borders and shadows
- Mobile-first responsive layout
