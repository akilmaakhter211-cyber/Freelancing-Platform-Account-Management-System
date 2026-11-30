import Link from "next/link";

export const metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#09090f] px-5 py-12 text-white">
      <section className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#14131d] p-8 text-center shadow-2xl shadow-black/30 sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-300">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl font-bold">This page couldn&apos;t be found</h1>
        <p className="mt-3 text-sm leading-6 text-gray-400">
          The link may be incorrect or the page may have moved. Choose a
          destination to keep exploring FreelanceHub.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold transition hover:bg-violet-500"
          >
            Go to home
          </Link>
          <Link
            href="/marketplace"
            className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-gray-200 transition hover:border-violet-400/50 hover:bg-violet-500/10"
          >
            Browse freelancers
          </Link>
        </div>
      </section>
    </main>
  );
}
