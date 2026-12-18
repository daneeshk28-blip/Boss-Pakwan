// Boss Pakwan House - Cloud-Synced Server (Customer at / & Admin at /admin)
const http = require("http"), fs = require("fs"), path = require("path");
const PORT = process.env.PORT || 3000, DIR = __dirname, DB = path.join(DIR, "data", "db.json");

const BIN_ID = process.env.BIN_ID || "";
const API_KEY = process.env.API_KEY || "";
const BIN_URL = ["https://api", "jsonbin", "io/v3/b/"].join(".") + BIN_ID;

fs.mkdirSync(path.dirname(DB), { recursive: true });
let db = { v: 0, state: null };
try { db = JSON.parse(fs.readFileSync(DB, "utf8")); } catch (e) {}

async function loadCloud() {
  if (BIN_ID && API_KEY) {
    try {
      const res = await fetch(`${BIN_URL}/latest`, { headers: { "X-Master-Key": API_KEY } });
      if (res.ok) {
        const json = await res.json();
        if (json && json.record) {
          db = typeof json.record.v === "number" ? json.record : { v: 1, state: json.record };
          fs.writeFileSync(DB, JSON.stringify(db));
          console.log("Cloud data loaded! Version:", db.v);
        }
      }
    } catch (e) { console.error("Cloud load failed:", e.message); }
  }
}

async function persist() {
  const day = new Date().toISOString().slice(0, 10);
  const bk = path.join(path.dirname(DB), "backup-" + day + ".json");
  fs.writeFileSync(DB + ".tmp", JSON.stringify(db));
  fs.renameSync(DB + ".tmp", DB);
  fs.copyFileSync(DB, bk);

  if (BIN_ID && API_KEY) {
    try {
      await fetch(BIN_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "X-Master-Key": API_KEY },
        body: JSON.stringify(db)
      });
    } catch (e) { console.error("Cloud save failed:", e.message); }
  }
}

const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".svg": "image/svg+xml"
};
const send = (r, c, b, t) => { r.writeHead(c, { "Content-Type": t || "application/json", "Cache-Control": "no-store" }); r.end(b); };

loadCloud().then(() => {
  http.createServer((q, r) => {
    const u = decodeURIComponent(q.url.split("?")[0]);
    if (u === "/api/v") return send(r, 200, JSON.stringify({ v: db.v }));
    if (u === "/api/menu") {
      const st = db.state || {};
      return send(r, 200, JSON.stringify({
        menu: st.menu || null,
        logo: st.logo || "",
        catIcons: st.catIcons || {},
        banners: st.banners || [],
        icons: st.icons || {},
        catBg: st.catBg || {}
      }));
    }
    if (u.startsWith("/data/") || u.startsWith("/data")) return send(r, 403, "Forbidden", "text/plain");
    if (u === "/api/state") {
      if (q.method === "GET") return send(r, 200, JSON.stringify(db));
      if (q.method === "POST") {
        const b = [];
        q.on("data", c => b.push(c));
        q.on("end", async () => {
          try {
            const j = JSON.parse(Buffer.concat(b));
            db = { v: db.v + 1, state: j.state };
            await persist();
            send(r, 200, JSON.stringify({ v: db.v }));
          } catch (e) { send(r, 400, '{"error":"bad request"}'); }
        });
        return;
      }
    }
    const rel = u === "/" ? "customer.html" : (u === "/admin" || u === "/admin/") ? "index.html" : u.replace(/^\/+/, "");
    const file = path.resolve(DIR, rel);
    if (!file.startsWith(DIR + path.sep)) return send(r, 403, "Forbidden", "text/plain");
    fs.readFile(file, (e, d) => e ? send(r, 404, "Not found", "text/plain") : send(r, 200, d, types[path.extname(file).toLowerCase()] || "application/octet-stream"));
  }).listen(PORT, "0.0.0.0", () => {
    console.log("\n Boss Pakwan House is running on port " + PORT + "\n");
  });
});
