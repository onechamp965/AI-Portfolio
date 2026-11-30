import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

const app = express();
const port = Number(process.env.PORT) || 3000;

async function startServer() {
  if (process.env.NODE_ENV === "production") {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => res.sendFile(path.join(distPath, "index.html")));
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Portfolio running at http://127.0.0.1:${port}`);
  });
}

startServer();
