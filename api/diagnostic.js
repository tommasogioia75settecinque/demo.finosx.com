export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = req.body;

    console.log("FINOS diagnostic submission:", JSON.stringify(body, null, 2));

    return res.status(200).json({
      ok: true,
      message: "Diagnostic saved"
    });
  } catch (error) {
    console.error("Diagnostic API error:", error);
    return res.status(500).json({ error: "Server error" });
  }
}
