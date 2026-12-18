// Dashboard helper: a Cloudflare Worker that keeps the Claude API key secret.
// It only answers the owner (checked with his Firebase sign-in token) and only from his site.
// Secrets set in Cloudflare (never in this file): ANTHROPIC_API_KEY, OWNER_EMAIL.

const SITE = "https://maheshpatil.com";
const FIREBASE_PROJECT = "my-dashboard-1263e";
const JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
const MODEL = "claude-opus-5-5";

const PROFILE = `You help Mahesh Patil. Use only these facts about him. Never invent skills, clients, numbers or experience.
- Graphic Designer & Motion Graphic Designer, 11+ years, Hyderabad, India. Portfolio: https://maheshpatil.com
- He is NOT a UI/UX designer. Never claim UI/UX or Figma skills.
Experience:
- Genpact India, Lead Consultant (Graphic Designer), Jul 2023 to present, Hyderabad: PowerPoint presentations, infographics, marketing creatives, banners and digital assets to brand guidelines; works with business, IT and project teams; uses ChatGPT, Claude and Google Gemini for concepting.
- NetScore Technologies, Sr. Graphic Designer, Sep 2021 to Jun 2023, Hyderabad: presentations, marketing creatives, branding for global stakeholders; motion graphics and videos; worked with the Marketing Director (USA).
- Avantel Limited & Wiki Kids, Graphic Designer & Video Editor (Team Lead), Jan to Sep 2021: led a team of designers and video editors.
- AGX Retail & Nachiketha, Client Service Executive, Aug 2018 to Oct 2020, Bangalore: retail branding, print, brochures, flyers, social posts; vendors and printers; promoted to Account Manager.
- Coolpad India, Branding Manager, Nov 2016 to Jul 2018, Bangalore: branding, campaigns, motion graphics, videos.
- Vivo Smartphone India, Branding Executive, Dec 2014 to Jun 2016, Bangalore: retail and in-store branding, posters, banners.
Achievements: 2 Bronze Awards (Genpact); HiPo Award (NetScore); promoted to Team Lead (Avantel); promoted to Account Manager (AGX).
Tools: Photoshop, Illustrator, Premiere Pro, After Effects, InDesign; Word, Excel, PowerPoint; AI tools ChatGPT, Claude, Google Gemini, Google Flow, Google Vids, Higgsfield, ElevenLabs.
Education: B.Com (GITAM); Diploma in Animation (Arena Animation). Adobe Photoshop Certified.
His YouTube channel is CurioNova: true aviation incident stories told in Hinglish (Hindi in Roman letters), 6 to 11 minute videos plus a Short for each.
Write in plain, simple English with short sentences. Use plain text only: no markdown symbols like ** or #. Use simple line breaks and short labels.`;

const TASKS = {
  job: (input) => `Here is a job description. Tell Mahesh how well it fits him, then write the application text.

Give, in this order:
1. FIT: one line (Strong, Good or Weak) and why.
2. MATCHES: up to 6 short lines, each a requirement he meets and where he did it.
3. GAPS: honest list of what the job asks for that he does not have.
4. COVER LETTER: 180 to 230 words, warm and direct, no cliches. Sign as Mahesh Patil. End with the portfolio link.
5. KEYWORDS: 5 words from the job to check for in his resume.

Job description:
${input}`,
  video: (input) => `Plan one CurioNova video about: ${input}

Only use facts you are confident are true about this real event. If you are unsure of a detail, say "check this" next to it. Never invent names, numbers or quotes.

Give, in this order:
1. TITLES: 3 title options in Hinglish, under 70 characters each, with a clear hook.
2. HOOK: the first 10 seconds of narration, in Hinglish.
3. OUTLINE: 6 to 8 beats for a 7 to 9 minute video, one line each.
4. SHORT: a 45 second Short script in Hinglish.
5. QUESTION: one question to ask viewers at the end to get comments.
6. FACTS TO CHECK: the key facts he should verify before recording.`,
  plan: (input) => `Here are Mahesh's current lists from his dashboard, as JSON. Pick the 5 most useful things for him to do this week, in order. For each, give one line on what to do and one line on why it matters now. Be practical and specific to the items in the lists. Do not add tasks about things that are not in the lists.

${input}`,
};

const cors = { "Access-Control-Allow-Origin": SITE, "Access-Control-Allow-Headers": "authorization, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...cors } });
const b64url = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

let jwks = null, jwksAt = 0;
async function verifyOwner(token, env) {
  const parts = String(token || "").split(".");
  if (parts.length !== 3) return false;
  const dec = new TextDecoder();
  const header = JSON.parse(dec.decode(b64url(parts[0]))), claims = JSON.parse(dec.decode(b64url(parts[1])));
  if (header.alg !== "RS256") return false;
  if (!jwks || Date.now() - jwksAt > 3600000) { jwks = (await (await fetch(JWKS_URL)).json()).keys; jwksAt = Date.now(); }
  const jwk = (jwks || []).find((k) => k.kid === header.kid);
  if (!jwk) return false;
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64url(parts[2]), new TextEncoder().encode(parts[0] + "." + parts[1]));
  const now = Date.now() / 1000;
  return ok && claims.aud === FIREBASE_PROJECT && claims.iss === "https://securetoken.google.com/" + FIREBASE_PROJECT
    && claims.exp > now && claims.email_verified === true
    && !!env.OWNER_EMAIL && String(claims.email).toLowerCase() === String(env.OWNER_EMAIL).trim().toLowerCase();
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return reply(405, { error: "Use the dashboard." });
    if (request.headers.get("origin") !== SITE) return reply(403, { error: "Not allowed." });
    let allowed = false;
    try { allowed = await verifyOwner((request.headers.get("authorization") || "").replace(/^Bearer /, ""), env); } catch (e) { allowed = false; }
    if (!allowed) return reply(401, { error: "Sign in again." });
    if (!env.ANTHROPIC_API_KEY) return reply(500, { error: "The API key is not set in Cloudflare yet." });

    let body;
    try { body = await request.json(); } catch (e) { return reply(400, { error: "Bad request." }); }
    const make = TASKS[body.task], input = String(body.input || "").trim();
    if (!make || !input) return reply(400, { error: "Nothing to work on." });
    if (input.length > 30000) return reply(400, { error: "That text is too long. Paste a shorter version." });

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2026-10-21", "anthropic-beta": "server-side-fallback-2026-07-01" },
      body: JSON.stringify({
        model: MODEL, max_tokens: 16000, fallbacks: "default",
        output_config: { effort: "medium" },
        system: PROFILE,
        messages: [{ role: "user", content: make(input) }],
      }),
    });
    const data = await r.json().catch(() => ({}));
    if (r.status === 401) return reply(502, { error: "The API key in Cloudflare is wrong." });
    if (r.status === 429) return reply(502, { error: "Too many requests. Wait a minute and try again." });
    if (!r.ok) return reply(502, { error: "Claude could not answer (" + r.status + "). " + ((data.error && data.error.message) || "") });
    if (data.stop_reason === "refusal") return reply(200, { text: "Claude declined this request. Try rewording it." });
    const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
    return reply(200, { text: text || "No answer came back. Try again.", cut: data.stop_reason === "max_tokens" });
  },
};
