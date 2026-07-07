import prisma from "@/lib/prisma";

const VALID_CATEGORIES = ["EXAM", "EVENT", "GENERAL"];
const VALID_PRIORITIES = ["NORMAL", "URGENT"];

/**
 * Validate notice payload.
 * Returns an error string or null if valid.
 */
function validateNotice(body) {
  if (!body.title || typeof body.title !== "string" || !body.title.trim()) {
    return "Title is required.";
  }
  if (!body.body || typeof body.body !== "string" || !body.body.trim()) {
    return "Body is required.";
  }
  if (body.category && !VALID_CATEGORIES.includes(body.category)) {
    return `Category must be one of: ${VALID_CATEGORIES.join(", ")}`;
  }
  if (body.priority && !VALID_PRIORITIES.includes(body.priority)) {
    return `Priority must be one of: ${VALID_PRIORITIES.join(", ")}`;
  }
  if (body.publishDate && isNaN(Date.parse(body.publishDate))) {
    return "Publish date is invalid.";
  }
  return null;
}

export default async function handler(req, res) {
  try {
    switch (req.method) {
      /* ── GET /api/notices ─ List all notices ────── */
      case "GET": {
        const notices = await prisma.notice.findMany({
          orderBy: [
            { priority: "desc" },   // URGENT (alphabetically > NORMAL) first
            { publishDate: "desc" },
          ],
        });
        return res.status(200).json(notices);
      }

      /* ── POST /api/notices ─ Create a notice ───── */
      case "POST": {
        const error = validateNotice(req.body);
        if (error) {
          return res.status(400).json({ error });
        }

        const notice = await prisma.notice.create({
          data: {
            title:       req.body.title.trim(),
            body:        req.body.body.trim(),
            category:    req.body.category || "GENERAL",
            priority:    req.body.priority || "NORMAL",
            publishDate: req.body.publishDate ? new Date(req.body.publishDate) : new Date(),
            imageUrl:    req.body.imageUrl?.trim() || null,
          },
        });

        return res.status(201).json(notice);
      }

      default:
        res.setHeader("Allow", "GET, POST");
        return res.status(405).json({ error: `Method ${req.method} not allowed.` });
    }
  } catch (err) {
    console.error("API /notices error:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
}
