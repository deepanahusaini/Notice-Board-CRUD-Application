import prisma from "@/lib/prisma";

const VALID_CATEGORIES = ["EXAM", "EVENT", "GENERAL"];
const VALID_PRIORITIES = ["NORMAL", "URGENT"];

/**
 * Validate notice payload for update.
 * Returns an error string or null if valid.
 */
function validateUpdate(body) {
  if (body.title !== undefined && (!body.title || typeof body.title !== "string" || !body.title.trim())) {
    return "Title cannot be empty.";
  }
  if (body.body !== undefined && (!body.body || typeof body.body !== "string" || !body.body.trim())) {
    return "Body cannot be empty.";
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
  const id = parseInt(req.query.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid notice ID." });
  }

  try {
    switch (req.method) {
      /* ── GET /api/notices/:id ─ Fetch single ───── */
      case "GET": {
        const notice = await prisma.notice.findUnique({ where: { id } });
        if (!notice) {
          return res.status(404).json({ error: "Notice not found." });
        }
        return res.status(200).json(notice);
      }

      /* ── PUT /api/notices/:id ─ Update ─────────── */
      case "PUT": {
        const existing = await prisma.notice.findUnique({ where: { id } });
        if (!existing) {
          return res.status(404).json({ error: "Notice not found." });
        }

        const error = validateUpdate(req.body);
        if (error) {
          return res.status(400).json({ error });
        }

        const updated = await prisma.notice.update({
          where: { id },
          data: {
            title:       req.body.title?.trim()       ?? existing.title,
            body:        req.body.body?.trim()         ?? existing.body,
            category:    req.body.category             ?? existing.category,
            priority:    req.body.priority             ?? existing.priority,
            publishDate: req.body.publishDate ? new Date(req.body.publishDate) : existing.publishDate,
            imageUrl:    req.body.imageUrl !== undefined ? (req.body.imageUrl?.trim() || null) : existing.imageUrl,
          },
        });

        return res.status(200).json(updated);
      }

      /* ── DELETE /api/notices/:id ─ Delete ────────── */
      case "DELETE": {
        const toDelete = await prisma.notice.findUnique({ where: { id } });
        if (!toDelete) {
          return res.status(404).json({ error: "Notice not found." });
        }

        await prisma.notice.delete({ where: { id } });
        return res.status(200).json({ message: "Notice deleted successfully." });
      }

      default:
        res.setHeader("Allow", "GET, PUT, DELETE");
        return res.status(405).json({ error: `Method ${req.method} not allowed.` });
    }
  } catch (err) {
    console.error(`API /notices/${id} error:`, err);
    return res.status(500).json({ error: "Internal server error." });
  }
}
