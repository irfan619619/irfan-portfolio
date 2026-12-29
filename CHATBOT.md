# Ask Irfan — portfolio assistant

The chat widget is available on the site's HTML pages, positioned above the existing WhatsApp button. It has no third-party browser script, does not store chat history persistently, and uses public portfolio facts only.

## Enable Gemini on Vercel

1. Obtain a Gemini Developer API key in Google AI Studio (https://aistudio.google.com/apikey). Use a dedicated project and review its quotas and billing before enabling public access.
2. In the Vercel project for irfandigi.vercel.app, open Settings → Environment Variables.
3. Set `GEMINI_API_KEY` to the actual API key in the desired environments (Production and/or Preview). Never commit or paste the key into HTML, CSS, or browser JavaScript.
4. Optional: set `GEMINI_MODEL` to a supported Gemini model ID. Default: `gemini-3.5-flash-lite`.
5. Redeploy. Open the widget and ask a follow-up question to confirm Gemini is answering rather than the labelled FAQ fallback.

Without the key, or during provider outages or throttling, the server returns a labelled portfolio FAQ response. The bot never needs access to private CVs or account credentials. Chat requests may be processed by Gemini when configured, as disclosed in the widget. No chat content is sent to GA4 by this feature.

The endpoint accepts only bounded JSON POST requests, limits output and recent context, times out upstream requests, and applies a best-effort per-instance throttle. This throttle is not shared across serverless instances and is not a spending cap. Configure provider quotas and Vercel firewall rate limits before enabling public model access; use a free-tier project where appropriate and do not enable paid billing unless you accept the potential costs. Model answers are generated and may be inaccurate; only the public facts are provided as grounding.

Maintain `chat-knowledge.mjs` alongside changes to portfolio experience, services and case studies. New HTML pages should include `/portfolio-chat.css` and deferred `/portfolio-chat.js` in the head.

## Tests

Run `node --test tests/chat.test.mjs` using Node.js 20+. Tests cover FAQ answers, invalid input, body limits, fake Gemini responses, outages, history filtering and throttling. No API key or external network call is required. Real Gemini responses and Vercel deployment must be checked after the environment variable is configured.
