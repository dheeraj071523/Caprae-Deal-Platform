// src/app/page.tsx
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Caprae</h1>
      <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">Modern acquisitions, seller-first.</p>
      <div className="flex gap-4">
        <Link className="rounded-md bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-2" href="/sign-up">Get started</Link>
        <Link className="rounded-md border border-slate-200 dark:border-slate-700 px-4 py-2" href="/discover">Enter app</Link>
      </div>
    </main>
  );
}