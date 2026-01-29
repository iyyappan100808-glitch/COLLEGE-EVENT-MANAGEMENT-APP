# Deployment Guide

This guide covers how to build and deploy your College Event Management Application (Frontend).

## Prerequisites
- Node.js installed
- A GitHub account (recommended for easiest deployment)

## 1. Local Build Verification
Before deploying, ensure the app builds correctly on your machine.
```bash
npm run build
```
If successful, you will see a `dist` folder created. You can preview it locally:
```bash
npm run preview
```

---

## 2. Deploy to Netlify (Recommended)
Netlify is the easiest way to deploy React apps.

### Option A: Drag & Drop (Manual)
1. Run `npm run build` in your terminal.
2. Go to [app.netlify.com](https://app.netlify.com).
3. Log in or Sign up.
4. Drag the `dist` folder from your project directory and drop it into the "Drag and drop your site output folder here" area on the Netlify dashboard.
5. Your site is now live!

### Option B: Connect to GitHub (Automatic)
1. Push your code to a GitHub repository.
2. Log in to [Netlify](https://app.netlify.com).
3. Click **"Add new site"** > **"Import from an existing project"**.
4. Select **GitHub**.
5. Pick your repository `assessment`.
6. Netlify will auto-detect the settings:
   - **Build command:** `vite build` (or `npm run build`)
   - **Publish directory:** `dist`
7. Click **Deploy**.

---

## 3. Deploy to Vercel
Vercel is the company behind Next.js and is optimized for frontend performance.

1. Go to [vercel.com](https://vercel.com) and Sign Up/Login.
2. Install Vercel CLI (optional but fast):
   ```bash
   npm install -g vercel
   vercel
   ```
   Follow the prompts.
3. **Or via Dashboard:**
   - Push code to GitHub.
   - Go to Vercel Dashboard > **"Add New..."** > **"Project"**.
   - Import your GitHub repository.
   - Framework Preset: **Vite**.
   - Click **Deploy**.

---

## 4. Deploy to GitHub Pages
To deploy to `username.github.io/repo-name`:

1. Install the `gh-pages` package:
   ```bash
   npm install gh-pages --save-dev
   ```
2. Open `package.json` and add these scripts:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist",
     ...
   }
   ```
   And add a `homepage` field at the top level:
   ```json
   "homepage": "https://<your-username>.github.io/<repo-name>",
   ```
3. Update `vite.config.js` to handle the base path:
   ```javascript
   export default defineConfig({
     base: '/<repo-name>/', // Replace with your repository name
     plugins: [react()],
   })
   ```
4. Run the deploy command:
   ```bash
   npm run deploy
   ```
