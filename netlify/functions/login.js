import bcrypt from "bcrypt";

function json(statusCode, body) {
  return { statusCode, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
}

const norm = (s) => String(s || "").toLowerCase().trim();

export async function handler(event) {
  if (event.httpMethod !== "POST") return json(405, { ok: false, error: "Method not allowed" });

  let payload = {};
  try { payload = JSON.parse(event.body || "{}"); }
  catch { return json(400, { ok: false, error: "Invalid JSON" }); }

  const u = norm(payload.username);
  const p = String(payload.password || "");
  if (!u || !p) return json(400, { ok: false, error: "Champs requis." });

  const REDIRECT_URL = process.env.REDIRECT_URL || "https://cartographie-oif.yulcom.ca/public-map";

  // Charge & normalise les comptes depuis les variables d'env
  let plain = {}, hashed = {};
  try { plain  = JSON.parse(process.env.ACCOUNTS_JSON   || "{}"); } catch {}
  try { hashed = JSON.parse(process.env.ACCOUNTS_HASHED || "{}"); } catch {}

  const PLAIN  = Object.fromEntries(Object.entries(plain).map(([k,v])  => [norm(k), String(v)]));
  const HASHED = Object.fromEntries(Object.entries(hashed).map(([k,v]) => [norm(k), String(v)]));

  if (HASHED[u]) {
    const ok = await bcrypt.compare(p, HASHED[u]);
    return ok ? json(200, { ok: true, redirect: REDIRECT_URL })
              : json(401, { ok: false, error: "Identifiant ou mot de passe invalide." });
  }

  if (PLAIN[u] && PLAIN[u] === p) {
    return json(200, { ok: true, redirect: REDIRECT_URL });
  }

  return json(401, { ok: false, error: "Identifiant ou mot de passe invalide." });
}
