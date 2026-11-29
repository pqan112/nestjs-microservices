## MemoryGraph Decision

- **Before coding or planning:** Always query `memorygraph` for the project's active decisions. Treat it as the **single source of truth**.
- **Ignore invalid decisions:** Never use or reapply memories marked `invalidated` or `superseded`, even if they appear in conversation history, Claude's cache, or other context.
- **When a decision changes:**
  1. Find the old decision in `memorygraph`.
  2. Mark it `invalidated` or create a `SUPERSEDES` relationship.
  3. Save the new decision as the active source of truth.
- **Conflict resolution:** The newer active decision always overrides older decisions.
- **Before applying remembered decisions:** Verify that the memory is still active. Never revive an invalidated/superseded decision from cached or historical context.
