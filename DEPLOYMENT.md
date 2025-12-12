# Cloudflare Workers Deployment Guide

This project is configured to deploy to Cloudflare Workers.

## Prerequisites

1. A Cloudflare account (free tier works)
2. Node.js and npm installed

## Setup Steps

### 1. Login to Cloudflare

```bash
npm run cf:login
```

This will open a browser window to authenticate with Cloudflare.

### 2. Get Your Account ID

```bash
npx wrangler whoami
```

Copy your account ID and update `wrangler.toml`:

```toml
account_id = "your-account-id-here"
```

### 3. Test Locally

Run the worker locally to test before deploying:

```bash
npm run cf:dev
```

This will start a local development server that mimics the Cloudflare Workers environment.

### 4. Deploy to Production

```bash
npm run deploy
```

This will:
- Build your React app with Vite
- Deploy to Cloudflare Workers
- Provide you with a URL like: `https://imagegallery.your-subdomain.workers.dev`

### 5. Deploy to Development Environment (Optional)

```bash
npm run deploy:dev
```

## Project Structure

```
ImageGallery/
├── worker/
│   └── index.js          # Cloudflare Worker script
├── dist/                 # Built static assets (generated)
├── wrangler.toml         # Cloudflare Workers configuration
└── src/                  # React application source
```

## How It Works

1. **Build Process**: Vite builds your React app into static files in the `dist/` directory
2. **Worker Script**: The `worker/index.js` file serves these static assets from Cloudflare's KV storage
3. **SPA Routing**: The worker handles client-side routing by serving `index.html` for non-file paths
4. **Asset Caching**: Static assets are cached for 30 days for optimal performance

## Configuration

### wrangler.toml

- `name`: Your worker name (appears in the URL)
- `main`: Path to the worker script
- `[site] bucket`: Directory containing static assets to deploy
- `compatibility_date`: Cloudflare Workers API version

### worker/index.js

- Serves static assets from KV storage
- Handles SPA routing
- Configures cache TTL (30 days for both browser and edge)

## Troubleshooting

### "Account ID not found"
Make sure you've added your `account_id` to `wrangler.toml` after running `wrangler whoami`.

### Images not loading
Ensure the `public/images/` directory is included in the build. Vite automatically copies files from `public/` to `dist/`.

### 404 errors
The worker script handles SPA routing. If you're getting 404s, check that the worker is properly serving `index.html` for non-file paths.

## Custom Domain (Optional)

To use a custom domain:

1. Add your domain to Cloudflare
2. In the Cloudflare dashboard, go to Workers & Pages
3. Select your worker
4. Go to Settings > Triggers > Custom Domains
5. Add your custom domain

## Environment Variables

If you need environment variables, add them to `wrangler.toml`:

```toml
[vars]
API_URL = "https://api.example.com"
```

Access them in your worker:

```javascript
const apiUrl = env.API_URL
```

## Costs

Cloudflare Workers free tier includes:
- 100,000 requests per day
- 10ms CPU time per request

This is more than sufficient for most personal projects and small applications.
