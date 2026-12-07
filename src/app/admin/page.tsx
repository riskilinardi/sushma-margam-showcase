import type { Metadata } from "next";
import { hasDatabase } from "@/lib/client";
import { AdminPanel } from "./AdminPanel";

export const metadata: Metadata = {
  title: "Admin · Margam",
  robots: { index: false },
};

export default function AdminPage() {
  if (hasDatabase) return <AdminPanel />;
  return (
    <main className="mx-auto grid min-h-svh max-w-md place-content-center px-6 text-center">
      <h1 className="text-gilded font-display text-3xl uppercase">Admin</h1>
      <p className="mt-4 text-ivory/80">
        On the night this page ran the evening from a phone: opening the
        guestbook, choosing the music and keeping every phone quiet during the
        show. This copy of the site has no database, so there is nothing here to
        run.
      </p>
    </main>
  );
}
