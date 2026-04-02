/**
 * ============================================================
 * Business FAQ Chatbot — Express Backend
 * Integrates with Google Gemini API for AI-powered responses
 * ============================================================
 */

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ── Configuration ─────────────────────────────────────────────
// Replace with your actual Gemini API key or set via environment variable
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "YOUR_GEMINI_API_KEY_HERE";
const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

/**
 * System context injected into every request so Gemini stays
 * focused on business FAQ topics and responds professionally.
 */
const SYSTEM_PROMPT = `You are a helpful and professional customer support assistant for AcmeCorp, 
a leading SaaS company offering project management and team collaboration tools.

Answer questions about:
- Pricing & subscription plans (Starter $9/mo, Pro $29/mo, Enterprise custom)
- Product features (task management, time tracking, integrations, reporting)
- Account & billing management
- Technical support and troubleshooting
- Onboarding and getting started
- Security & privacy (SOC 2 Type II certified, GDPR compliant)
- Refund policy (30-day money-back guarantee)
- Contact & support channels (support@acmecorp.com, live chat, 24/7 for Enterprise)

Keep answers concise, friendly, and professional. If a question is outside your scope, 
politely direct the user to contact support@acmecorp.com.`;

// ── POST /api/chat ─────────────────────────────────────────────
/**
 * Main chat endpoint. Receives { message } in the request body,
 * forwards it to Gemini with the business system prompt,
 * and returns { reply } with the AI response.
 */
app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  // Guard: reject empty messages
  if (!message || message.trim() === "") {
    return res.status(400).json({ error: "Message cannot be empty." });
  }

  try {
    // Build the Gemini API request payload
    const payload = {
      contents: [
        {
          parts: [
            {
              text: `${SYSTEM_PROMPT}\n\nUser question: ${message.trim()}`,
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.7,      // Balanced creativity vs. accuracy
        maxOutputTokens: 512,  // Keep replies concise
      },
    };

    // Call the Gemini API with the API key as a query parameter
    const geminiResponse = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    // Handle non-OK responses from Gemini
    if (!geminiResponse.ok) {
      const errData = await geminiResponse.json();
      console.error("Gemini API error:", errData);
      return res.status(502).json({
        error: "AI service error. Please try again later.",
        details: errData?.error?.message || "Unknown error",
      });
    }

    const data = await geminiResponse.json();

    // Extract the reply text from Gemini's nested response structure
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I'm sorry, I couldn't generate a response. Please try again.";

    // Return the reply to the frontend
    return res.json({ reply });

  } catch (err) {
    console.error("Server error:", err.message);
    return res.status(500).json({ error: "Internal server error." });
  }
});

// ── Start Server ───────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 FAQ Chatbot server running at http://localhost:${PORT}`);
  console.log(`   Chat UI: http://localhost:${PORT}/index.html\n`);
});
