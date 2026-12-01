# Cloudflare Workers deployment

Repository: `designoneon-rgb/korea`, production branch: `main`.
Production URL: https://<배포 주소 비공개>

| Setting | Value |
| --- | --- |
| Worker name | `korea` |
| Root directory | `opk-web` |
| Build command | `npm run build:cloudflare` |
| Deploy command | `npm run deploy:cloudflare` |
| Preview command | `npm run upload:cloudflare` |

Pushes to `main` automatically build and deploy through Cloudflare Workers Builds.
The Worker name and WORKER_SELF_REFERENCE service must both remain `korea`.

For local verification:

```sh
npm ci
npm run build:cloudflare
npm run preview:cloudflare
```

The quote form currently validates input and writes server logs; email delivery
and database storage have not been implemented.
