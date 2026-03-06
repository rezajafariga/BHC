# Business Health Check

## Overview
A mobile-first web application that guides small business owners through a step-by-step process to receive a free financial health analysis of their business.

## Architecture
- **Frontend**: React with TypeScript, Tailwind CSS v4, shadcn/ui components, wouter routing
- **Backend**: Express.js with in-memory storage
- **Data**: Health check sessions tracked via API, report data generated server-side

## User Flow
1. **Landing Page** (`/`) - Hero with VSL video placeholder and CTA
2. **Introduction** (`/intro`) - Explains the 3-step process  
3. **Connect CRA** (`/connect-cra`) - Simulated CRA authorization flow
4. **Connect QuickBooks** (`/connect-qb`) - Simulated QuickBooks connection
5. **Health Report** (`/report`) - Dashboard with financial health score, cash flow risk, tax savings, profitability chart, and growth opportunities

## Key Files
- `client/src/pages/` - All 5 screens
- `client/src/components/StepIndicator.tsx` - Progress indicator component
- `client/src/components/FloatingChat.tsx` - AI chat assistant widget
- `client/src/lib/api.ts` - API client functions
- `server/routes.ts` - REST API endpoints
- `server/storage.ts` - In-memory storage with mock report generation
- `shared/schema.ts` - Data model (healthChecks table, ReportData type)

## API Endpoints
- `POST /api/health-checks` - Create new session
- `GET /api/health-checks/:id` - Get session
- `POST /api/health-checks/:id/connect-cra` - Mark CRA connected
- `POST /api/health-checks/:id/connect-qb` - Mark QB connected
- `POST /api/health-checks/:id/generate-report` - Generate health report
- `PATCH /api/health-checks/:id/step` - Update step

## Design
- Clean fintech aesthetic (Stripe/Notion inspired)
- Inter font throughout
- Blue primary color (#3B82F6)
- White/light background with subtle borders and shadows
- Mobile-first responsive layout
