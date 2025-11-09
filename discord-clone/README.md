# Discord Clone (Minimal, Functional)

This repository contains a minimal but functional Discord-like web app:
- Backend: Node.js + Express + MongoDB + Socket.IO
- Frontend: React + Vite + socket.io-client
- Simple JWT auth (register/login), servers, channels, persistent messages per-channel.

I **cannot** deploy to a public URL for you from here. However, I packaged the full project so you can run it locally or deploy to a hosting provider.

## Quick local (Docker) run

Requirements: Docker & Docker Compose installed.

1. Copy `.env.example` to `server/.env` and edit if you want secrets.
2. From the project root:
```
docker-compose up --build
```
3. Open `http://localhost:5173` in your browser.

## Deploying to the web (providers)

You can deploy the server and client separately. Common choices:

- **Render.com**: Create two services (web service for server, static site for client). Use `MONGO_URI` for MongoDB (use Render's managed DB or MongoDB Atlas).
- **Railway.app**: Similar flow; one project for server with MongoDB plugin.
- **Fly.io**: Deploy docker images for both.
- **Vercel / Netlify**: Deploy the client (static) and set `VITE_API_URL` to your server URL.
- **DigitalOcean / AWS / GCP**: Use droplet/instance or managed services.

If you'd like, I can also provide sample `render.yaml` or GitHub Actions workflow to auto-deploy when you push to GitHub.

## Notes / Next steps
- Add JWT socket authentication (send token on connect).
- Add file uploads, mentions, reactions.
- Improve UI with Tailwind / shadcn / design system.

