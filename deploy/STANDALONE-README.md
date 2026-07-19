# Standalone server package

This package already contains the production Next.js server and required runtime dependencies.

## Run directly

```bash
PORT=3000 HOSTNAME=0.0.0.0 node server.js
```

## Run with PM2

```bash
npm install -g pm2
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

Put Nginx in front of port 3000 using `nginx.conf.example`, replace `example.com`, then enable HTTPS with Certbot.
