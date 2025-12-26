# youtube-clip-extractor

Mock self-hosted backend for a YouTube highlight-clip generator (Zapier-friendly). This project is intentionally mock-only and uses 100% free tools.

## Requirements
- Node.js 18+

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

By default the server listens on the port from the `PORT` environment variable or `3000`.

## Deploy to Render (free tier)

1. Push this repository to a Git provider (GitHub/GitLab/Bitbucket).
2. In Render, create a new **Web Service** and connect your repo.
3. Set the **Build Command** to blank (Render will detect Node) and the **Start Command** to:

```
npm start
```

4. Add an environment variable `PORT` (Render sets this automatically for web services).
5. Deploy — the service will run on the free tier.

## Endpoints

- `GET /health`
  - Response: `{ "status": "Backend running" }`

- `POST /transcript`
  - Input JSON: `{ "video_id": "string" }`
  - Response JSON: `{ "video_id": "string", "transcript": "string", "status": "success" }`

- `POST /highlight-detection`
  - Input JSON: `{ "video_id": "string", "transcript": "string" }`
  - Response JSON: `{ "video_id": "string", "timestamps": [ { "start": number, "end": number, "reason": "string" } ], "status": "success" }`

- `POST /process-clips`
  - Input JSON: `{ "video_id": "string", "timestamps": [...] }`
  - Response JSON: `{ "video_id": "string", "clip_urls": ["string"], "status": "success" }`

## Notes

- This backend is a mock for workflow and Zapier integration testing. Replace mock logic later with real processing (yt-dlp, FFmpeg, local LLMs) as needed.
- Uses only free/open-source components and no paid APIs.