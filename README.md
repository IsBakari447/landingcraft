# LandingCraft

LandingCraft is a SaaS-style landing page builder built with Next.js, React, TypeScript, Tailwind CSS and Supabase. It lets users create, edit, preview and publish landing pages from a modern dashboard.

## Features

- Public marketing homepage
- Authentication with Supabase
- User dashboard
- Landing page creation flow
- Block-based editor
- Template gallery
- Public page rendering at `/p/[slug]`
- Theme selection
- Multilingual UI foundation
- Stripe checkout/webhook API placeholders

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase
- Stripe API routes
- ESLint

## Project Structure

```text
app/                  Next.js app routes
app/dashboard/        Dashboard and page management
app/p/[slug]/         Public landing page renderer
app/login/            Login page
app/register/         Register page
components/           Reusable UI and editor components
lib/                  Supabase and shared utilities
public/               Static assets
```

## Requirements

- Node.js 20 or later
- npm
- Supabase project

## Local Setup

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.local.example .env.local
```

If no example file exists, create `.env.local` manually and configure the required Supabase and Stripe variables used by the app.

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Useful Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Deployment

The recommended deployment target is Vercel.

Typical configuration:

```text
Framework: Next.js
Build command: npm run build
Output: Next.js default
```

Required production environment variables should be configured in the hosting dashboard, not committed to Git.

## Security Notes

- Keep Supabase keys and Stripe secrets out of the repository.
- Use Row Level Security in Supabase tables.
- Verify authentication before allowing dashboard access.
- Validate webhook signatures before trusting Stripe events.

## Author

Developed by Issa Bakari.

GitHub:

```text
https://github.com/IsBakari447
```
