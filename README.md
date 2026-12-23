# SOCIALVERSE

A modern, responsive social networking website built with Next.js, TypeScript and Supabase (planned).

## Current status

This repository contains the initial website foundation and UI prototype. Authentication, database-backed posts, media uploads, messaging and other live features are not connected yet.

## Tech stack

- Next.js App Router
- React + TypeScript
- CSS (responsive, light/dark themes)
- Supabase Auth, PostgreSQL, Realtime and Storage (next integration stage)
- Vercel deployment (planned)

## Requirements

- Node.js 20.9 or newer
- npm
- VS Code (recommended)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

Create a local `.env.local` file when Supabase is configured:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Never commit private keys, service-role keys, passwords or OAuth client secrets.

## Planned modules

1. Responsive landing page and navigation
2. Google sign-in and account profiles (Supabase Auth)
3. Social feed, posts, likes, comments and follows
4. Stories and short-video support
5. Direct messaging and notifications
6. Communities and moderation tools
7. Security, testing and deployment

Features will be marked complete only after they are implemented and tested.
