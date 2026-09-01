export default async function handler(req, res) {
  try {
    const cookie = req.headers.cookie || "";

    const match = cookie.match(/upstox_access_token=([^;]+)/);

    if (!match) {
      return res.status(200).json({
        connected: false
      });
    }

    const accessToken = decodeURIComponent(match[1]);

    const response = await fetch(
      "https://api.upstox.com/v2/user/profile",
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    if (!response.ok) {
      return res.status(200).json({
        connected: false
      });
    }

    const data = await response.json();

    return res.status(200).json({
      connected: true,
      user: data.data
    });

  } catch (error) {
    console.error(error);

    return res.status(200).json({
      connected: false
    });
  }
}
