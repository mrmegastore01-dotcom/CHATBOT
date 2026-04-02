# 🤖 Business FAQ Chatbot

AI-powered customer support chatbot using **Node.js + Express** on the backend and a polished HTML/CSS/JS frontend — powered by **Google Gemini 1.5 Flash**.

---

## 📁 Project Structure

```
faq-chatbot/
├── server.js          ← Express backend + Gemini API integration
├── package.json       ← Node dependencies
└── public/
    └── index.html     ← Full chat frontend (HTML + CSS + JS)
```

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js **v18+** (uses native `fetch`)
- A **Google Gemini API key** — get one free at https://aistudio.google.com/app/apikey

### 2. Install dependencies
```bash
cd faq-chatbot
npm install
```

### 3. Add your Gemini API key

**Option A — Edit server.js directly:**
Open `server.js` and replace line:
```js
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "YOUR_GEMINI_API_KEY_HERE";
```
with your actual key.

**Option B — Environment variable (recommended):**
```bash
# macOS / Linux
export GEMINI_API_KEY="your_key_here"

# Windows (cmd)
set GEMINI_API_KEY=your_key_here

# Windows (PowerShell)
$env:GEMINI_API_KEY="your_key_here"
```

### 4. Start the server
```bash
node server.js
# or, for auto-reload during development:
npm run dev
```

### 5. Open the chat
Visit → **http://localhost:3000**

---

## 💬 Sample FAQs to Try

| Click the chip or type… | What you'll get |
|---|---|
| "What are your pricing plans?" | Starter / Pro / Enterprise breakdown |
| "Do you offer a free trial?" | Trial & money-back policy |
| "Is my data secure?" | SOC 2, GDPR compliance info |
| "How do I cancel my subscription?" | Cancellation steps |
| "What integrations do you support?" | App ecosystem overview |

---

## 🔧 Customization

- **Change the company/context**: Edit the `SYSTEM_PROMPT` in `server.js`
- **Change the model**: Swap `gemini-1.5-flash` for `gemini-1.5-pro` for deeper reasoning
- **Change the port**: Set `PORT=8080` env var or edit `server.js`
- **Add more FAQ chips**: Edit the `<button class="faq-chip">` elements in `public/index.html`

---

## 🛡️ Security Note

Never commit your API key to version control. Use environment variables or a `.env` file with the `dotenv` package for production.
