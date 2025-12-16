import bcrypt from "bcrypt";

function json(statusCode, body) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return json(405, { ok: false, error: "Method not allowed" });
  }

  let payload = {};
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { ok: false, error: "Invalid JSON" });
  }

  const { username, password } = payload;
  if (!username || !password) {
    return json(400, { ok: false, error: "Champs requis." });
  }

  const REDIRECT_URL = process.env.REDIRECT_URL || "https://cartographie-oif.yulcom.ca/public-map";

  let accountsPlain = {};
  let accountsHashed = {};

  try { accountsPlain = JSON.parse(process.env.ACCOUNTS_JSON || "{}"); } catch {}
  try { accountsHashed = JSON.parse(process.env.ACCOUNTS_HASHED || "{}"); } catch {}

  const u = String(username).toLowerCase().trim();
  const p = String(password);

  if (accountsHashed[u]) {
    const ok = await bcrypt.compare(p, accountsHashed[u]);
    if (!ok) return json(401, { ok: false, error: "Identifiant ou mot de passe invalide." });
    return json(200, { ok: true, redirect: REDIRECT_URL });
  }

  if (accountsPlain[u] && accountsPlain[u] === p) {
    return json(200, { ok: true, redirect: REDIRECT_URL });
  }

  return json(401, { ok: false, error: "Identifiant ou mot de passe invalide." });
}
