# 🚀 Deployment Guide for Netlify

This application is fully pre-configured for seamless 1-click deployment on **Netlify**.

---

## 🛠️ Configuration Overview

- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- **Node.js Version:** `20.x`
- **SPA Routing:** Handles client-side routing automatically via `netlify.toml` and `public/_redirects`.

---

## 📋 Step-by-Step Deployment Options

### Option 1: Deploy via GitHub (Recommended)

1. **Export / Push to GitHub:**
   - Click the **Settings / Export** menu in AI Studio and export your codebase to a GitHub repository.

2. **Connect to Netlify:**
   - Go to [Netlify App](https://app.netlify.com/).
   - Click **Add new site** -> **Import an existing project**.
   - Choose **GitHub** and select your repository.

3. **Configure Build Settings:**
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`

4. **Add Environment Variables in Netlify:**
   Navigate to **Site Configuration** -> **Environment Variables** and add:
   - `VITE_SUPABASE_URL`: `https://peccugdaoatnlbzfixln.supabase.co`
   - `VITE_SUPABASE_ANON_KEY`: `sb_publishable_fbI19b7gIoNlHKtpGCJisQ_839eSbFP`

5. **Deploy:**
   - Click **Deploy Site**. Your site will build and publish automatically!

---

### Option 2: Deploy via Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build the app locally:
   ```bash
   npm run build
   ```

3. Deploy to Netlify:
   ```bash
   netlify deploy --prod --dir=dist
   ```

---

### Option 3: Manual Drag & Drop Deployment

1. Run `npm run build` locally to generate the `dist` folder.
2. Go to [Netlify Drop](https://app.netlify.com/drop).
3. Drag and drop the `dist` folder directly onto the upload zone.

---

## ⚡ Supabase SQL Setup Reminder

Make sure to run the SQL migration script from the **Admin Dashboard -> Supabase Database** tab inside the app into your [Supabase SQL Editor](https://supabase.com/dashboard/project/peccugdaoatnlbzfixln/sql) to ensure all 6 database tables are created.
