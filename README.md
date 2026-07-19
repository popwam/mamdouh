# Mamdouh Kemisha for Software Design

Standard Next.js website prepared for a Node.js server. It includes the bilingual corporate homepage, portfolio filtering, legal business profile, privacy policy, terms, and contact page.

## Requirements

- Node.js 22 LTS or newer
- npm 10 or newer
- Optional: PM2 and Nginx for production

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm ci
npm run build
```

## GitHub and VPS workflow

Create an empty GitHub repository, then run locally:

```bash
git init
git branch -M main
git add .
git commit -m "Initial website"
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

On the VPS:

```bash
git clone git@github.com:YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
nvm use
npm ci
npm run lint
npm run build
npm run prepare:standalone
pm2 start ecosystem.config.cjs
pm2 save
```

For later deployments, run `bash deploy/update-from-git.sh` from the repository directory.

### Option A: normal Next.js server

```bash
npm start
```

### Option B: standalone server with PM2

The standalone output does not automatically copy `public` and `.next/static` into its runtime folder. Run:

```bash
npm run prepare:standalone
npm install -g pm2
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

Copy `deploy/nginx.conf.example` to your Nginx sites directory, replace `example.com` with the real domain, enable it, then issue SSL with Certbot.

## Before public verification

1. Confirm that `info@mmdoh.popwam.com` in `app/contact/page.tsx` is a working public business email, or replace it.
2. Point the final domain to the server.
3. Ensure the legal name, trade style, address and D-U-N-S number exactly match the documents submitted to Meta and Google.
4. Keep `/privacy`, `/terms`, and `/contact` publicly accessible without sign-in.

The website supports a clear business-verification presence, but approval remains subject to each platform's review and document requirements.
