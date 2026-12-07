# Margam · Sushma

A storybook website for Sushma's Bharatanatyam Margam. Guests scanned a QR code at the venue, lit a lamp to open the book, and turned through the programme, the meaning of each piece, the lyrics with their translations, and a live guestbook.

This is a sample of it; the real one is kept private. Her story, her thank-yous and the wishes guests left on the night were written for the people who were there, so they aren't part of it, and her teachers' names are stand-ins. The guestbook here shows sample wishes, and one you write stays in your own browser.

## What's in it

- **The lamp.** The book opens with lighting a lamp. Its sounds (the match, the wicks catching, a bell) are synthesised with the Web Audio API rather than loaded from files, and its light gathers into the halo behind her on the cover.
- **Page turns.** Pages turn by swipe or drag, like paper, with a few special moments: the cover's halo opens as a portal onto the guestbook, the pleated fan of her costume opens onto her teachers, and the lights dim between the pieces' dark pages as they do between items on a stage.
- **Wishes.** Each wish is a card lit by its own flame and lights one of 108 lamps on an arch. A new wish sends a spark up to its lamp, and "All wishes" fits every wish onto one screen and lights them in a ripple.
- **The programme.** A page for each of the ten pieces with her photo under a stage light, a gold emblem drawn in like ink, and what to watch for; a songbook with every song's words beside their meaning.
- **Running the evening.** With a database connected, `/admin` opens and closes the guestbook, removes wishes, uploads music with a live volume control, and keeps every phone quiet while she is on stage. `/print` makes the QR sign and seat cards.

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. It runs as it does here, with sample wishes and no music, unless a Supabase project is connected.

## Connecting a database

1. Put the project's URL and publishable key in `.env.local`:

   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
   ```

2. In Supabase → SQL Editor, run `supabase/schema.sql`. Then add the admins in a new query there: `insert into public.admins (email) values ('...');`
3. In Supabase → Authentication → Users, add each admin with an email and password.
4. Sign in at `/admin`.

Everything is guarded by row-level security: guests can only add a wish while the guestbook is open, and only emails on the admin list can change anything.

## Where things live

- `src/content/`: the words: event details, teachers, and the programme with each song's lyrics.
- `src/app/page.tsx`: the order of the pages and which turns get a special transition.
- `src/components/book/`: the book itself: page turning, the dock, the lamp, sound and music. Pages are in `book/pages/`, transitions in `book/fx/`.
- `src/components/ui/`: the lamp, kolam, halo and emblems.
- `src/lib/`: the guestbook, music and gallery against Supabase, and `demo.ts` for the guestbook without it.
- `supabase/schema.sql`: tables, policies, storage and realtime.

Built with Next.js, React, TypeScript, Tailwind CSS and Supabase.
