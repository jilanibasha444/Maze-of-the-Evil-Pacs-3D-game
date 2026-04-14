# Maze of the Evil Pacs (3D)

A browser-based 3D survival/collection game built with Babylon.js.

You move through rooms, collect banana-like orbs, avoid enemy Pac-style mobs, and use power-ups:
- Speed (yellow)
- Shield (red)
- Bat power (blue)

## Tech Stack

- Frontend/game: HTML + CSS + JavaScript + Babylon.js (`client/index.html`)
- Backend/API + realtime: Node.js + Express + Socket.IO (`server/index.js`)
- Web serving/proxy: Nginx (Docker)
- Containerization: Docker + Docker Compose

## Project Structure

- `client/` - game frontend
- `server/` - Node/Express server and socket events
- `Dockerfile` - backend container image
- `docker-compose.yml` - local multi-container setup
- `nginx.conf` - Nginx routing config

## Prerequisites

- Node.js 18+
- npm
- Docker Desktop (for containerized run)

## Run Locally (Node)

1. Install dependencies:

```bash
npm install
```

2. Start server:

```bash
npm start
```

3. Open game:
- Frontend: `http://localhost:8080` (if using nginx container)
- Backend API: `http://localhost:3000`

## Run with Docker Compose (Recommended)

```bash
docker-compose up -d --build
```

Open:
- Game: `http://localhost:8080`
- API: `http://localhost:3000`

Stop:

```bash
docker-compose down
```

## Useful npm Scripts

```bash
npm run docker:build
npm run docker:up
npm run docker:down
```

## Controls

- Move: `WASD` / Arrow keys
- Pause: `P`
- Bat ability: `Space` (when blue power-up is active)

## Gameplay Notes

- Collect all room orbs to unlock progress.
- Shield power-up gives temporary protection.
- Speed power-up helps room traversal.
- Bat power enables offensive ability.

## API Endpoints

- `GET /api/game-state`
- `POST /api/game-state`
- `POST /api/reset`

## Troubleshooting

- If browser shows stale visuals, do a hard refresh.
- If Docker-served client seems outdated, rebuild/restart:

```bash
docker-compose down
docker-compose up -d --build
```

## License

Personal project.
