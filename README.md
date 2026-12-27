# TwinSoft Lab

TwinSoft Lab website (React + Vite frontend, Express API).

## Run locally

Requirements: Node.js 22+

```bash
npm install
npm run dev
```

Open the local URL printed by the server (usually http://localhost:3000).

## Build and production start

```bash
npm install
npm run build
npm start
```

The production server serves the built `dist/` website and the `/api` endpoints.

## Deploy on Render

This repository includes `render.yaml`.

1. Push the contents of this folder to a GitHub repository.
2. In Render, choose **New + → Blueprint** and connect that GitHub repository.
3. Render detects `render.yaml`; review and create the `twinsoft-lab` web service.
4. Wait for the build and deploy to finish. The health endpoint is `/api/health`.

The app uses `GEMINI_API_KEY` only if the AI feature is enabled. If needed, add it in Render's Environment settings; never commit a real key.

## Files to upload to GitHub

Upload the contents of this project folder, including `src/`, `public/`, `package.json`,
`bun.lock`, `server.ts`, `vite.config.ts`, `tsconfig.json`, `index.html`,
`.gitignore`, `.env.example`, `render.yaml`, and this README.

Do not upload `.env` files containing secrets, `node_modules/`, `dist/`, `.data/`,
or the AI Studio working folder `.aistudio/`.

## Important deployment note

The contact/inquiry API currently stores submissions in the local `.data/inquiries.json`
file. Free hosting instances may have an ephemeral filesystem, so inquiry records may
not survive a redeploy or restart. Configure persistent storage or move inquiries to a
managed database before relying on this for business-critical leads.
