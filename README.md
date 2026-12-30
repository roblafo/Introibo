# Introíbo

A web app that teaches Church Latin from the Traditional Latin Mass (1962 *Missale Romanum*). It has
a 12-module course, the Ordinary and common prayers with every word parsed, spoken practice,
spaced-repetition flashcards and a trainer for the server's responses.

Built with Next.js (App Router), TypeScript, Tailwind CSS and Supabase.

## Run it on your computer

You need Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Without Supabase the app runs in guest mode: everything works, and
progress is kept in the browser. Add Supabase when you want accounts.

## Set up Supabase

1. Create a project at https://supabase.com.
2. Open **SQL Editor**, paste in all of [`supabase/schema.sql`](supabase/schema.sql) and run it. It
   creates six tables, each locked to its owner with Row Level Security. Running it again is safe.
   The same SQL is in `supabase/migrations`, the record of what has been applied to the live
   project. Put later database changes in a new migration, and bring `schema.sql` up to date with it.
3. Copy the settings file and fill in your project URL and publishable key, found under **Project
   Settings → API Keys** and **Data API**:

   ```bash
   cp .env.example .env.local
   ```

4. Under **Authentication → URL Configuration**, set the Site URL to `http://localhost:3000` and add
   `http://localhost:3000/**` to the redirect URLs.
5. Restart `npm run dev`.

### Google sign-in

1. In the [Google Cloud console](https://console.cloud.google.com/apis/credentials), create an OAuth
   client of type *Web application*.
2. Add `https://YOUR-PROJECT.supabase.co/auth/v1/callback` as an authorized redirect URI.
3. In Supabase, under **Authentication → Sign In / Providers → Google**, turn it on and paste in the
   client ID and secret.

To hide the Google button until this is done, set `NEXT_PUBLIC_GOOGLE_SIGN_IN=false`.

### Email

Supabase's built-in email service is meant for testing and sends very few messages. Before you open
the site to others, add your own SMTP provider under **Authentication → Emails**.

The default email links only work in the browser that asked for them. To make them work on any device,
change these two links in the email templates:

| Template | Link |
| --- | --- |
| Confirm sign up | `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/dashboard` |
| Reset password | `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/account?reset=1` |

## Put it on Vercel

1. In Vercel, choose **Add New → Project** and import the repository. The default settings are right.
2. Add the variables from `.env.example` under **Environment Variables**, then deploy. They are read
   at build time, so redeploy if you change them.
3. Back in Supabase, change the Site URL to your Vercel address and add
   `https://YOUR-SITE.vercel.app/**` to the redirect URLs.

## Where things are

```
supabase/schema.sql      Tables, privileges, Row Level Security, new-user trigger
supabase/migrations/     Changes applied to the live database, in order
src/app/                 Pages, and the auth callback routes
src/components/          Reader, word inspector, Speak & Check, exercises, dashboard
src/data/
  lexicon/lemmas.ts      Dictionary entries
  lexicon/forms.ts       Every word form in the texts, parsed in context
  mass/, prayers/        The texts, line by line
  lessons/               The twelve modules, as plain text. parse.ts explains the format
  flashcards.ts, trainer.ts, artwork.ts
src/lib/
  latin/phonetics.ts     Respelling, stress, and spelling for an Italian voice
  latin/match.ts         Speak & Check scoring
  progress/              Saving for guests and accounts, retries, merging
  sm2.ts                 Spaced repetition and streaks
tests/                   Run with npm test
```

### Adding a text

Add its lines to a file in `src/data/mass` or `src/data/prayers`, with the Missal's accents. Then run
`npm test`. It lists every word that has no entry in `forms.ts`, and every accent you missed. When one
spelling can be parsed two ways, give the second reading a tag in both places: `nostra~acc`.

## Good to know

- **Listen** uses the device's Italian voice. If there is none, the app says so and explains how to
  add one.
- **Speak and check** needs a browser with speech recognition: Chrome works best, Safari usually
  works, Firefox does not offer it. The browser may send the recording to its maker's speech service.
  This app never receives the audio, and stores only the phrase and the score.
- **Speech recognition needs HTTPS**, except on localhost. Vercel provides it.
- **Artwork** is loaded from Wikimedia Commons. If a picture fails, a drawn panel takes its place.
  Credits and links are on the About page.
- **The English** is the traditional hand-missal wording, given as a study aid. It is not an approved
  liturgical translation.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app for development |
| `npm run build` then `npm start` | Build and run it as in production |
| `npm test` | Check the Latin content, phonetics, scoring, schedule and database rules |
| `npm run lint`, `npm run typecheck` | Check the code |
