import { createFileRoute } from "@tanstack/react-router";

import { checkNeonConnection } from "@/lib/neon";

export const Route = createFileRoute("/api/health/db")({
  server: {
    handlers: {
      GET: async () => {
        try {
          await checkNeonConnection();
          return Response.json({ status: "ok", database: "connected" });
        } catch (error) {
          console.error("Neon database health check failed", error);
          return Response.json(
            { status: "error", database: "unavailable" },
            { status: 503 },
          );
        }
      },
    },
  },
});
