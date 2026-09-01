export default async function handler(req, res) {
  try {
    const clientId = process.env.UPSTOX_CLIENT_ID;
    const redirectUri = process.env.UPSTOX_REDIRECT_URI;

    if (!clientId || !redirectUri) {
      return res.status(500).send(
        "Upstox environment variables are not configured."
      );
    }

    const authUrl =
      "https://api.upstox.com/v2/login/authorization/dialog" +
      "?response_type=code" +
      "&client_id=" +
      encodeURIComponent(clientId) +
      "&redirect_uri=" +
      encodeURIComponent(redirectUri);

    res.redirect(authUrl);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Upstox login error.");
  }
}
