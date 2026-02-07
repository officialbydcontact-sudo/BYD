# BYD Giveaway Car Form

A responsive React + TypeScript form for the BYD Giveaway Car contest, with validation. Submissions via **Netlify Forms** (recommended on Netlify) or Formsubmit.co.

## Features

- **React 18 + TypeScript** – Type-safe form handling
- **TailwindCSS** – Responsive layout for all devices
- **Validation** – Zod schema + react-hook-form with clear error messages
- **Netlify Forms** – Same-origin POST on Netlify, no CORS, 100 submissions/month free, email in dashboard
- **Formsubmit.co** – Optional fallback (iframe POST)
- **Success notice** – After submit, users see a 24–48 hour follow-up message
- **BYD styling** – Dark theme with BYD-style imagery in the background

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Receiving submissions (choose one)**

   **Option A – Netlify Forms (recommended when deployed on Netlify)**

   - In Netlify: **Site configuration** → **Environment variables** → add `VITE_USE_NETLIFY_FORMS` = `true`. Then **Trigger deploy**.
   - In Netlify: **Forms** → enable **Form detection** if needed. To get emails: **Forms** → **byd-giveaway** → **Settings and usage** → **Form notifications** → **Add notification** → **Email notification** → your email.
   - Submissions appear under **Forms** and can be emailed to you. No third-party service, no CORS.

   **Option B – Formsubmit.co (fallback)**

   - In `.env` set `VITE_FORMSUBMIT_EMAIL=your@email.com` and do not set `VITE_USE_NETLIFY_FORMS`. First submission sends an activation email from Formsubmit – click the link to activate.

   If you don’t set a email, the app still runs and shows the success modal on submit; data is only logged to the console. On the first submission, Formsubmit.co will send an activation email – click the link to activate.
