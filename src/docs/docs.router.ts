import { createRequire } from "node:module";
import path from "node:path";
import { Router } from "express";

const require = createRequire(import.meta.url);

const PAGE = path.join(import.meta.dirname, "index.html");
const OPENAPI = path.join(import.meta.dirname, "../../docs/openapi.yaml");

export const docsRouter = Router();

// Matches both /docs and /docs/.
docsRouter.get("/", (_req, res) => {
  res.sendFile(PAGE);
});

docsRouter.get("/openapi.yaml", (_req, res) => {
  res.type("application/yaml").sendFile(OPENAPI);
});

// Only the files the page loads are served; every other /docs/... path falls
// through to notFound.
for (const file of ["swagger-ui.css", "swagger-ui-bundle.js"]) {
  const filePath = require.resolve(`swagger-ui-dist/${file}`);
  docsRouter.get(`/${file}`, (_req, res) => {
    res.sendFile(filePath);
  });
}
