import { useState } from "react";
import Layout from "@/components/Layout";
import NoticeCard from "@/components/NoticeCard";
import prisma from "@/lib/prisma";
import Link from "next/link";

export async function getServerSideProps() {
  const notices = await prisma.notice.findMany({
    orderBy: [
      { priority: "desc" },
      { publishDate: "desc" },
    ],
  });

  return {
    props: {
      initialNotices: JSON.parse(JSON.stringify(notices)),
    },
  };
}

export default function Home({ initialNotices }) {
  const [notices, setNotices] = useState(initialNotices);

  function handleDelete(id) {
    setNotices((prev) => prev.filter((n) => n.id !== id));
  }

  const urgentCount = notices.filter((n) => n.priority === "URGENT").length;
  const totalCount  = notices.length;

  return (
    <Layout title="Notice Board — Home">
      {/* ── Hero / Stats Header ──────────────────────── */}
      <div className="mb-8 animate-fade-in-up">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
              All Notices
            </h1>
            <p className="mt-1 text-text-secondary text-sm">
              {totalCount === 0
                ? "No notices posted yet."
                : `${totalCount} notice${totalCount !== 1 ? "s" : ""} posted`}
              {urgentCount > 0 && (
                <span className="text-urgent font-semibold">
                  {" "}· {urgentCount} urgent
                </span>
              )}
            </p>
          </div>

          {/* Mobile-only Add button */}
          <Link
            href="/notices/new"
            className="sm:hidden inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-semibold shadow-lg shadow-brand-600/25 hover:bg-brand-500 transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add Notice
          </Link>
        </div>
      </div>

      {/* ── Notices Grid ─────────────────────────────── */}
      {notices.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in-up">
          <div className="w-20 h-20 rounded-2xl bg-surface-elevated flex items-center justify-center mb-6">
            <svg className="w-10 h-10 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-text-primary mb-2">No notices yet</h2>
          <p className="text-text-secondary text-sm mb-6 max-w-sm">
            Create your first notice to get started. It will appear right here on the board.
          </p>
          <Link
            href="/notices/new"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 text-white text-sm font-semibold shadow-lg shadow-brand-600/25 hover:bg-brand-500 transition-all hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Create First Notice
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {notices.map((notice) => (
            <NoticeCard
              key={notice.id}
              notice={notice}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </Layout>
  );
}
