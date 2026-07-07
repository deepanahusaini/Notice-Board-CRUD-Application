import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

const CATEGORIES = ["EXAM", "EVENT", "GENERAL"];
const PRIORITIES = ["NORMAL", "URGENT"];

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

export default function NoticeForm({ notice = null }) {
  const isEditing = !!notice;
  const router = useRouter();

  const [form, setForm] = useState({
    title:       notice?.title       || "",
    body:        notice?.body        || "",
    category:    notice?.category    || "GENERAL",
    priority:    notice?.priority    || "NORMAL",
    publishDate: notice?.publishDate ? new Date(notice.publishDate).toISOString().split("T")[0] : todayISO(),
    imageUrl:    notice?.imageUrl    || "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  /* ── Validation ──────────────────────────────────── */
  function validate() {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required.";
    if (!form.body.trim())  errs.body  = "Body is required.";
    if (!form.publishDate)  errs.publishDate = "Publish date is required.";
    else if (isNaN(Date.parse(form.publishDate))) errs.publishDate = "Invalid date.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  /* ── Field change ────────────────────────────────── */
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (apiError) setApiError("");
  }

  /* ── Submit ──────────────────────────────────────── */
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setApiError("");

    const url    = isEditing ? `/api/notices/${notice.id}` : "/api/notices";
    const method = isEditing ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          publishDate: new Date(form.publishDate).toISOString(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setApiError(data.error || "Something went wrong.");
        return;
      }

      router.push("/");
    } catch {
      setApiError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  /* ── Reusable input classes ──────────────────────── */
  const inputBase =
    "w-full rounded-xl border bg-surface-input px-4 py-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-all duration-200 focus:ring-2 focus:ring-brand-500/40";
  const inputDefault = `${inputBase} border-border-default focus:border-brand-500`;
  const inputError   = `${inputBase} border-danger focus:border-danger focus:ring-danger/40`;

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up">
      {/* API-level error banner */}
      {apiError && (
        <div className="flex items-center gap-3 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger animate-fade-in">
          <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          {apiError}
        </div>
      )}

      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-semibold text-text-primary mb-2">
          Title <span className="text-danger">*</span>
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter notice title…"
          className={errors.title ? inputError : inputDefault}
        />
        {errors.title && <p className="mt-1.5 text-xs text-danger">{errors.title}</p>}
      </div>

      {/* Body */}
      <div>
        <label htmlFor="body" className="block text-sm font-semibold text-text-primary mb-2">
          Body <span className="text-danger">*</span>
        </label>
        <textarea
          id="body"
          name="body"
          rows={5}
          value={form.body}
          onChange={handleChange}
          placeholder="Write the notice content…"
          className={`${errors.body ? inputError : inputDefault} resize-y min-h-[120px]`}
        />
        {errors.body && <p className="mt-1.5 text-xs text-danger">{errors.body}</p>}
      </div>

      {/* Category & Priority – side by side */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-semibold text-text-primary mb-2">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className={`${inputDefault} cursor-pointer appearance-none`}
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2394a3b8' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center" }}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c.charAt(0) + c.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Priority */}
        <div>
          <label htmlFor="priority" className="block text-sm font-semibold text-text-primary mb-2">
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className={`${inputDefault} cursor-pointer appearance-none`}
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2394a3b8' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center" }}
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p.charAt(0) + p.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Publish Date */}
      <div>
        <label htmlFor="publishDate" className="block text-sm font-semibold text-text-primary mb-2">
          Publish Date <span className="text-danger">*</span>
        </label>
        <input
          id="publishDate"
          name="publishDate"
          type="date"
          value={form.publishDate}
          onChange={handleChange}
          className={errors.publishDate ? inputError : inputDefault}
        />
        {errors.publishDate && <p className="mt-1.5 text-xs text-danger">{errors.publishDate}</p>}
      </div>

      {/* Image URL */}
      <div>
        <label htmlFor="imageUrl" className="block text-sm font-semibold text-text-primary mb-2">
          Image URL <span className="text-text-muted font-normal">(optional)</span>
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          type="url"
          value={form.imageUrl}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          className={inputDefault}
        />

        {/* Image preview */}
        {form.imageUrl && (
          <div className="mt-3 relative rounded-xl overflow-hidden border border-border-default h-40">
            <img
              src={form.imageUrl}
              alt="Preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-600 text-white text-sm font-semibold shadow-lg shadow-brand-600/25 hover:bg-brand-500 transition-all duration-200 hover:shadow-brand-500/30 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {submitting ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              {isEditing ? "Updating…" : "Creating…"}
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {isEditing ? "Update Notice" : "Create Notice"}
            </>
          )}
        </button>

        <Link
          href="/"
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border-default text-text-secondary text-sm font-medium hover:bg-surface-elevated transition-colors"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
