import Head from "next/head";
import Link from "next/link";

export default function Layout({ children, title = "Notice Board" }) {
  return (
    <>
      <Head>
        <title>{title}</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        {/* ── Header ─────────────────────────────────── */}
        <header className="sticky top-0 z-40 border-b border-border-default bg-surface/80 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
            {/* Logo / Brand */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/25 transition-transform group-hover:scale-110">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <span className="text-lg font-bold text-text-primary tracking-tight">
                Notice<span className="text-brand-400">Board</span>
              </span>
            </Link>

            {/* Add Notice CTA */}
            <Link
              href="/notices/new"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold shadow-lg shadow-brand-600/25 hover:bg-brand-500 transition-all duration-200 hover:shadow-brand-500/30 hover:-translate-y-0.5 active:translate-y-0"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span className="hidden sm:inline">Add Notice</span>
            </Link>
          </div>
        </header>

        {/* ── Main Content ───────────────────────────── */}
        <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* ── Footer ─────────────────────────────────── */}
        <footer className="border-t border-border-default py-6 mt-auto">
          <p className="text-center text-sm text-text-muted">
            © {new Date().getFullYear()} NoticeBoard &middot; Built with Next.js &amp; Prisma
          </p>
        </footer>
      </div>
    </>
  );
}
