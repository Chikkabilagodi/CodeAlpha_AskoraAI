# Askora AI | CodeAlpha Task 2

Independent internship FAQ assistant. Built with React, JavaScript and Cloudflare Workers. No affiliation with CodeAlpha.

## Run on Node 24

Run npm ci, npm test and npm run dev. Open the URL Vite prints. The local frontend runs without secrets. AI requests require a deployed Worker.

## How it works

The browser cleans and stems English words from 18 FAQ groups in faq.json. match.js weights terms by TF-IDF and compares normalized vectors using cosine similarity. Scores above 0.56 return a saved answer. Deadline and submission link requests go to batch guidance. Try “upload my code on Github”, “What is my deadline?” and “Explain recursion”.

Only an explicit Ask AI click sends the selected question to /api/ask. The Worker uses a Cloudflare AI binding, with a limit of five requests per IP per minute per location. Never include secrets. History is stored in this browser profile until deleted or site data is cleared. Verify official answers with your own assignment.

## Publish

Use a Cloudflare Free account with paid upgrades disabled. Review the model license and quota at https://developers.cloudflare.com/workers-ai/ before deployment. Run npx wrangler login and npm run deploy. Check the printed URL and test Ask AI. If AI is unavailable or over quota, FAQ search remains local. Worker or hosting limits can affect site availability.

## Files

- main.jsx and style.css handle chat, storage, themes and the animated bot.
- worker.js and wrangler.jsonc configure the server endpoint and static files.
- match.test.js covers FAQs, paraphrases, batch routing and mocked Worker responses.

For the GitHub repository use CodeAlpha_AskoraAI. Keep credentials and generated directories out of Git.
