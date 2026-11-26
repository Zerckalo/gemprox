export const config = { runtime: "edge" };

export default async function handler(req) {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  }

  const targetUrl = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";

  const headers = new Headers();
  const ct = req.headers.get("Content-Type");
  const auth = req.headers.get("Authorization");
  if (ct) headers.set("Content-Type", ct);
  if (auth) headers.set("Authorization", auth);

  const res = await fetch(targetUrl, {
    method: req.method,
    headers,
    body: req.body,
  });

  const outHeaders = new Headers(res.headers);
  outHeaders.set("Access-Control-Allow-Origin", "*");

  return new Response(res.body, {
    status: res.status,
    headers: outHeaders,
  });
}
