export const metadata = { title: "Thank You — KODAI" };

import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl" />

      <section className="relative mx-auto flex min-h-dvh max-w-5xl items-center justify-center p-6">
        <div className="w-full rounded-3xl border border-white/40 bg-white/70 p-8 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-neutral-900/60">
          <header className="text-center">
            <p className="mx-auto inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900/40 dark:bg-indigo-900/30 dark:text-indigo-200">
              Welcome
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              Thank you, <span className="text-indigo-600 dark:text-indigo-400">KOADAI</span>, for giving me the task!
            </h1>
            <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
              I’ve prepared a clean, responsive implementation. Click below to view it.
            </p>
          </header>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/members"
              className="group inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Click here to see the task
              <svg
                className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5"
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-800 shadow-sm transition hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
            >
              Go to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
