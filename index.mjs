import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
    normalizePath,
    isInternalPath
} from "./src/router.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

const publicDir = path.join(__dirname, "public");
const gamesDir = path.join(__dirname, "games");

app.disable("x-powered-by");

/*
 * Static frontend.
 */
app.use(express.static(publicDir));

/*
 * Existing games remain untouched.
 */
app.use(
    "/games",
    express.static(gamesDir)
);

/*
 * Internal application routes.
 */
app.get("/", (req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
});

app.get("/m", (req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
});

app.get("/games", (req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
});

app.get("/settings", (req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
});

/*
 * SPA fallback.
 *
 * Express 5 no longer accepts app.get("*").
 * Using middleware here avoids the path-to-regexp
 * wildcard error entirely.
 */
app.use((req, res) => {
    const requestPath = normalizePath(req.path);

    if (isInternalPath(requestPath)) {
        return res.sendFile(
            path.join(publicDir, "index.html")
        );
    }

    res.status(404).send("blackwaves: page not found");
});

/*
 * Error handler.
 */
app.use((err, req, res, next) => {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).send("blackwaves: server error");
});

app.listen(port, () => {
    console.log("");
    console.log(`🌊 blackwaves running on http://localhost:${port}`);
    console.log("");
});
