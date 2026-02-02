# BYD Giveaway Car Form

A responsive React + TypeScript form for the BYD Giveaway Car contest, with validation and **Formsubmit.co** (free, no CORS) so you receive submissions by email.

## Features

- **React 18 + TypeScript** – Type-safe form handling
- **TailwindCSS** – Responsive layout for all devices
- **Validation** – Zod schema + react-hook-form with clear error messages
- **Formsubmit.co** – FREE, no account needed. Submissions sent to your email via form POST (no fetch, no CORS)
- **Success notice** – After submit, users see a 24–48 hour follow-up message
- **BYD styling** – Dark theme with BYD-style imagery in the background

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Formsubmit.co (to receive submissions – free, no API/CORS)**

   - No signup required. Set the email where you want to receive entries.
   - Create a `.env` file in the project root:

   ```env
   VITE_FORMSUBMIT_EMAIL=your@email.com
   ```

   Or edit `src/config.ts` and set `FORMSUBMIT_EMAIL` directly.

   If you don’t set a email, the app still runs and shows the success modal on submit; data is only logged to the console. On the first submission, Formsubmit.co will send an activation email – click the link to activate.
