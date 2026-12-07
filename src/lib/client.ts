// The Supabase client, fetched the first time the guestbook or gallery needs
// it instead of with the page, so the lamp can be lit sooner on a weak
// signal.
export const getSupabase = () =>
  import("./supabase").then((module) => module.supabase);

// Without a database (the public copy of the site), the guestbook shows
// sample wishes and keeps a visitor's own in their browser (see demo.ts),
// and there is no music or admin.
export const hasDatabase = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
