// Boss Pakwan House - Cloud-Synced Server (Customer at / & Admin at /admin)
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const PORT = process.env.PORT || 3000, DIR = __dirname, DB = path.join(DIR, "data", "db.json");

const BIN_ID = process.env.BIN_ID || "";
const API_KEY = process.env.API_KEY || "";
const BACKUP_BIN_ID = process.env.BACKUP_BIN_ID || "";
const BIN_URL = ["https://api", "jsonbin", "io/v3/b/"].join(".") + BIN_ID;
const BACKUP_BIN_URL = BACKUP_BIN_ID ? ["https://api", "jsonbin", "io/v3/b/"].join(".") + BACKUP_BIN_ID : "";

fs.mkdirSync(path.dirname(DB), { recursive: true });
let db = { v: 0, state: null };
try { db = JSON.parse(fs.readFileSync(DB, "utf8")); } catch (e) {}

async function loadCloud() {
  if (!BIN_ID || !API_KEY) {
    throw new Error("JSONBin credentials are missing; refusing to start with a local/stale database.");
  }

  const res = await fetch(`${BIN_URL}/latest`, { headers: { "X-Master-Key": API_KEY } });
  if (!res.ok) {
    throw new Error("JSONBin load failed (HTTP " + res.status + "). Refusing to start with local/stale data.");
  }

  const json = await res.json();
  if (!json || !json.record || typeof json.record !== "object") {
    throw new Error("JSONBin returned no valid record. Refusing to start with local/stale data.");
  }

  const cloudDb = typeof json.record.v === "number"
    ? json.record
    : { v: 1, state: json.record };
  if (!cloudDb.state || typeof cloudDb.state !== "object" || Array.isArray(cloudDb.state)) {
    throw new Error("JSONBin record has no valid state object. Refusing to start.");
  }

  db = cloudDb;
  fs.writeFileSync(DB + ".tmp", JSON.stringify(db));
  fs.renameSync(DB + ".tmp", DB);
  console.log("Cloud data loaded! Version:", db.v);
}

async function persist() {
  // Preserve the last locally confirmed database before attempting a new cloud write.
  if (fs.existsSync(DB)) {
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const backup = path.join(path.dirname(DB), "backup-" + stamp + ".json");
    fs.copyFileSync(DB, backup);
  }

  if (!BIN_ID || !API_KEY) {
    throw new Error("JSONBin credentials are missing; refusing to report a cloud save.");
  }

  // Optional durable cloud snapshot: save the last confirmed database before replacing the live bin.
  // Configure BACKUP_BIN_ID as a separate JSONBin bin to enable this protection.
  if (BACKUP_BIN_ID) {
    if (!fs.existsSync(DB)) throw new Error("No confirmed local database is available for cloud backup.");
    const previous = JSON.parse(fs.readFileSync(DB, "utf8"));
    const backupPayload = {
      backupAt: new Date().toISOString(),
      sourceVersion: Number(previous.v) || 0,
      database: previous
    };
    const backupRes = await fetch(BACKUP_BIN_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Master-Key": API_KEY },
      body: JSON.stringify(backupPayload)
    });
    const backupText = await backupRes.text();
    if (!backupRes.ok) {
      throw new Error("Cloud backup failed (HTTP " + backupRes.status + "): " + backupText.slice(0, 300));
    }
    console.log("Cloud backup confirmed for database version:", backupPayload.sourceVersion);
  } else {
    console.warn("BACKUP_BIN_ID is not configured; only the temporary local backup is available.");
  }

  const payload = JSON.stringify(db);
  const res = await fetch(BIN_URL, {
    method: "PUT",
    headers: { "Content-Type": "application/json", "X-Master-Key": API_KEY },
    body: payload
  });
  const responseText = await res.text();
  if (!res.ok) {
    throw new Error("JSONBin save failed (HTTP " + res.status + "): " + responseText.slice(0, 300));
  }

  // Update the local file only after the cloud write has been confirmed.
  fs.writeFileSync(DB + ".tmp", payload);
  fs.renameSync(DB + ".tmp", DB);
}

const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml"
};
const send = (r, c, b, t) => { r.writeHead(c, { "Content-Type": t || "application/json", "Cache-Control": "no-store" }); r.end(b); };

loadCloud().then(() => {
  http.createServer((q, r) => {
    const u = decodeURIComponent(q.url.split("?")[0]);
    if (u === "/api/v") return send(r, 200, JSON.stringify({ v: db.v }));
    if (u === "/api/backup" && q.method === "GET") {
      const filename = "BPH-Live-Backup-" + new Date().toISOString().slice(0, 10) + ".json";
      r.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": 'attachment; filename="' + filename + '"',
        "Cache-Control": "no-store"
      });
      return r.end(JSON.stringify(db, null, 2));
    }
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
    if (u === "/api/customer-quote" && q.method === "POST") {
      const chunks = [];
      q.on("data", c => { if (chunks.reduce((n,x)=>n+x.length,0) < 1000000) chunks.push(c); });
      q.on("end", async () => {
        let previousDb = null;
        try {
          const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
          const customer = body.customer || {};
          const name = String(customer.n || "Website Customer").trim().slice(0, 100);
          const phone = String(customer.ph || "").trim().slice(0, 30);
          const address = String(customer.ad || "").trim().slice(0, 500);
          const digits = phone.replace(/\D/g, "");
          if (digits.length < 10 || digits.length > 13 || address.length < 6)
            return send(r, 400, JSON.stringify({ ok:false, error:"Valid phone number and address are required" }));
          const menu = (db.state && db.state.menu) || {};
          const submitted = Array.isArray(body.items) ? body.items.slice(0, 100) : [];
          if (!submitted.length) return send(r, 400, JSON.stringify({ ok:false, error:"Quotation has no items" }));
          const items = [];
          for (const item of submitted) {
            const category = String(item.cat || "").slice(0, 100);
            const itemName = String(item.n || "").slice(0, 150);
            const found = (menu[category] || []).find(m => m.n === itemName);
            const qty = Number(item.q);
            if (!found || !Number.isFinite(qty) || qty <= 0 || qty > 100000)
              return send(r, 400, JSON.stringify({ ok:false, error:"One or more menu items are no longer available. Refresh the page and try again." }));
            items.push({ n:found.n, u:found.u || "Kg", p:Number(found.p) || 0, q:Math.round(qty*100)/100 });
          }
          previousDb = JSON.parse(JSON.stringify(db));
          db.state = db.state || {};
          db.state.orders = Array.isArray(db.state.orders) ? db.state.orders : [];
          const maxId = db.state.orders.reduce((m,o)=>Math.max(m,Number(o.id)||0),0);
          const id = Math.max(Number(db.state.n)||1, maxId+1);
          db.state.n = id + 1;
          const date = String(body.eventDate || "").trim();
          const time = String(body.eventTime || "").trim();
          const personsRaw = String(body.persons == null ? "" : body.persons).trim();
          const persons = personsRaw ? Number(personsRaw) : "";
          if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time))
            return send(r, 400, JSON.stringify({ ok:false, error:"Event date and event time are required" }));
          if (personsRaw && (!Number.isInteger(persons) || persons < 1 || persons > 10000))
            return send(r, 400, JSON.stringify({ ok:false, error:"Person No. must be a whole number between 1 and 10000" }));
          db.state.orders.push({ id, cust:name, ph:phone, addr:address, nb:"", per:persons, disc:0, date, tm:time, st:"quote", pays:[], items, source:"customer-website", quoteNo:String(body.quoteNo||"").slice(0,50) });
          db.v = (Number(db.v)||0) + 1;
          await persist();
          console.log("Customer quotation saved as Admin order #"+id);
          send(r, 200, JSON.stringify({ ok:true, id, v:db.v }));
        } catch (e) {
          if (previousDb) db = previousDb;
          console.error("Customer quotation save failed:", e.message);
          send(r, 502, JSON.stringify({ ok:false, error:"Quotation could not be saved to the cloud. Please try again." }));
        }
      });
      return;
    }
    if (u === "/api/upload-image" && q.method === "POST") {
      const cloudName = process.env.CLOUDINARY_CLOUD_NAME || "";
      const apiKey = process.env.CLOUDINARY_API_KEY || "";
      const apiSecret = process.env.CLOUDINARY_API_SECRET || "";
      if (!cloudName || !apiKey || !apiSecret)
        return send(r, 503, JSON.stringify({ ok:false, error:"Cloudinary credentials are not configured on the server." }));
      const chunks = [];
      let received = 0;
      q.on("data", c => {
        received += c.length;
        if (received <= 1500000) chunks.push(c);
      });
      q.on("end", async () => {
        try {
          if (received > 1500000) return send(r, 413, JSON.stringify({ ok:false, error:"Image is too large after compression. Please choose a smaller image." }));
          const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
          const dataUrl = String(body.image || "");
          if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(dataUrl))
            return send(r, 400, JSON.stringify({ ok:false, error:"Invalid image format. Use JPG, PNG or WEBP." }));
          const timestamp = Math.floor(Date.now() / 1000).toString();
          const paramsToSign = "folder=bph-menu&timestamp=" + timestamp;
          const signature = crypto.createHash("sha1").update(paramsToSign + apiSecret).digest("hex");
          const form = new FormData();
          form.set("file", dataUrl);
          form.set("api_key", apiKey);
          form.set("timestamp", timestamp);
          form.set("folder", "bph-menu");
          form.set("signature", signature);
          const upload = await fetch("https://api.cloudinary.com/v1_1/" + encodeURIComponent(cloudName) + "/image/upload", { method:"POST", body:form });
          const result = await upload.json();
          if (!upload.ok || !result.secure_url) {
            console.error("Cloudinary upload failed:", result.error && result.error.message || upload.status);
            return send(r, 502, JSON.stringify({ ok:false, error:"Cloudinary image upload failed. Please check Render credentials and try again." }));
          }
          return send(r, 200, JSON.stringify({ ok:true, url:result.secure_url }));
        } catch (e) {
          console.error("Image upload error:", e.message);
          return send(r, 400, JSON.stringify({ ok:false, error:"Image upload request could not be processed." }));
        }
      });
      return;
    }
    if (u === "/api/state") {
      if (q.method === "GET") return send(r, 200, JSON.stringify(db));
      if (q.method === "POST") {
        const b = [];
        q.on("data", c => b.push(c));
        q.on("end", async () => {
          let previousDb = null;
          try {
            const j = JSON.parse(Buffer.concat(b).toString("utf8"));
            if (!j || !j.state || typeof j.state !== "object") {
              return send(r, 400, JSON.stringify({ error: "invalid state" }));
            }
            const expectedVersion = Number(j.expectedVersion);
            if (!Number.isInteger(expectedVersion) || expectedVersion !== Number(db.v || 0)) {
              return send(r, 409, JSON.stringify({ error: "version_conflict", currentVersion: db.v }));
            }

            previousDb = db;
            db = { v: Number(db.v || 0) + 1, state: j.state };
            try {
              await persist();
            } catch (e) {
              db = previousDb;
              console.error("Database cloud save failed:", e.message);
              return send(r, 502, JSON.stringify({ error: "cloud_save_failed", message: "Cloud save failed. Existing database was kept." }));
            }
            send(r, 200, JSON.stringify({ ok: true, v: db.v }));
          } catch (e) {
            if (previousDb) db = previousDb;
            send(r, 400, JSON.stringify({ error: "bad request" }));
          }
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
}).catch(e => {
  console.error("FATAL: Cloud database could not be loaded:", e.message);
  process.exit(1);
});
