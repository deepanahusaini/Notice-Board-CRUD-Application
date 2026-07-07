import { useState } from "react";
import Link from "next/link";
import ConfirmDialog from "./ConfirmDialog";

/* ── Helpers ────────────────────────────────────────── */
const CATEGORY_STYLES = {
  EXAM:    { label: "Exam",    bg: "bg-exam-bg",    text: "text-exam",    dot: "bg-exam" },
  EVENT:   { label: "Event",   bg: "bg-event-bg",   text: "text-event",   dot: "bg-event" },
  GENERAL: { label: "General", bg: "bg-general-bg", text: "text-general", dot: "bg-general" },
};

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/* ── Component ──────────────────────────────────────── */
export default function NoticeCard({ notice, onDelete }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const cat = CATEGORY_STYLES[notice.category] || CATEGORY_STYLES.GENERAL;
  const isUrgent = notice.priority === "URGENT";

  async function handleDelete() {
    setDeleting(true);
    try {
      const res = await fetch(`/api/notices/${notice.id}`, { method: "DELETE" });
      if (res.ok) {
        onDelete?.(notice.id);
      } else {
        const data = await res.json();
        alert(data.error || "Failed to delete notice.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setDeleting(false);
      setConfirmOpen(false);
    }
  }

  return (
    <>
      <article
        className={`
          group relative flex flex-col overflow-hidden rounded-2xl
          border transition-all duration-300
          hover:shadow-xl hover:-translate-y-1
          ${isUrgent
            ? "border-urgent/40 bg-gradient-to-br from-surface-card to-urgent-bg shadow-lg shadow-urgent/10"
            : "border-border-default bg-surface-card hover:border-brand-500/30 hover:shadow-brand-500/5"
          }
        `}
      >
        {/* Urgent glow bar */}
        {isUrgent && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-urgent via-red-400 to-urgent animate-pulse-urgent" />
        )}

        {/* Optional image */}
        {notice.imageUrl && (
          <div className="relative w-full h-44 overflow-hidden">
            <img
              src={notice.imageUrl}
              alt={notice.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-card/90 to-transparent" />
          </div>
        )}

        {/* Card body */}
        <div className="flex-1 flex flex-col p-5">
          {/* Badges row */}
          <div className="flex items-center gap-2 flex-wrap mb-3">
            {/* Category badge */}
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cat.bg} ${cat.text}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${cat.dot}`} />
              {cat.label}
            </span>

            {/* Urgent badge */}
            {isUrgent && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-urgent text-white shadow-md shadow-urgent/30 animate-pulse-urgent">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Urgent
              </span>
            )}
          </div>

          {/* Title */}
          <h2 className="text-lg font-bold text-text-primary mb-2 line-clamp-2 leading-snug">
            {notice.title}
          </h2>

          {/* Body */}
          <p className="text-sm text-text-secondary leading-relaxed line-clamp-3 mb-4 flex-1">
            {notice.body}
          </p>

          {/* Date */}
          <div className="flex items-center gap-1.5 text-xs text-text-muted mb-4">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {formatDate(notice.publishDate)}
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-3 border-t border-border-default">
            <Link
              href={`/notices/${notice.id}/edit`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-brand-400 border border-brand-500/30 hover:bg-brand-500/10 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit
            </Link>
            <button
              onClick={() => setConfirmOpen(true)}
              disabled={deleting}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-danger border border-danger/30 hover:bg-danger/10 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              {deleting ? "Deleting…" : "Delete"}
            </button>
          </div>
        </div>
      </article>

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Notice"
        message={`Are you sure you want to delete "${notice.title}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}
