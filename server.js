const http = require("node:http");
const { readFile } = require("node:fs/promises");
const { extname, join, normalize, resolve, sep } = require("node:path");

const root = __dirname;
const port = Number(process.env.PORT) || 3000;

const types = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon"
};

http.createServer(async (req, res) => {
    try {
        if (req.method !== "GET" && req.method !== "HEAD") {
            res.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
            return;
        }

        const url = new URL(req.url, `http://${req.headers.host ?? "localhost"}`);
        let path = decodeURIComponent(url.pathname);
        if (path.endsWith("/")) path += "index.html";

        const file = normalize(join(root, path));
        if (file !== root && !file.startsWith(root + sep)) {
            res.writeHead(403).end("Forbidden");
            return;
        }

        const body = await readFile(file);
        res.writeHead(200, {
            "Content-Type": types[extname(file)] ?? "application/octet-stream"
        });
        res.end(req.method === "HEAD" ? undefined : body);
    } catch {
        res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
    }
}).listen(port, () => {
    console.log(`Neon Pong running at http://localhost:${port}`);
});