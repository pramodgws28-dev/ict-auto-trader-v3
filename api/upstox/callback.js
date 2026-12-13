api/upstox/callback.js

export default async function handler(req, res) {
  try {
    const code = req.query.code;

    if (!code) {
      return res.status(400).send("Upstox authorization code missing.");
    }

    const clientId = process.env.UPSTOX_CLIENT_ID;
    const clientSecret = process.env.UPSTOX_CLIENT_SECRET;
    const redirectUri = process.env.UPSTOX_REDIRECT_URI;

    if (!clientId || !clientSecret || !redirectUri) {
      return res.status(500).send("Upstox environment variables are not configured.");
    }

    const body = new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code"
    });

    const response = await fetch(
      "https://api.upstox.com/v2/login/authorization/token",
      {
        method: "POST",
        headers: {
          accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: body.toString()
      }
    );

    const data = await response.json();

    if (!response.ok || !data.access_token) {
      return res.status(400).json({
        success: false,
        error: "Upstox token exchange failed",
        details: data
      });
    }

    const token = data.access_token;

    res.setHeader(
      "Set-Cookie",
      `upstox_access_token=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=86400`
    );

    return res.redirect("/");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Upstox callback error.");
  }
}
