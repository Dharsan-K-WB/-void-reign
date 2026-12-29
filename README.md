# VOID REIGN — Online Duo MVP

## Included
- 2-player rooms with generated room codes
- Join-by-code flow
- Live movement sync over Socket.IO
- Shared energy-orb scoring
- Disconnect handling

## Run locally
1. Install Node.js 18 or newer.
2. Open a terminal in this folder.
3. Run `npm install`
4. Run `npm start`
5. Open `http://localhost:3000` in a browser.

The browser page is in `public/index.html`. To test two players locally, open it in two browser tabs and connect both to `http://localhost:3000`.

## Deploy
Deploy this Node.js project to a host that supports persistent WebSocket connections (for example, Render or Railway). Set the start command to `npm start`. Then open the deployed server URL in the game page on both devices.

## Important
This is a first playable online MVP, not a finished commercial release. It has no accounts, matchmaking, anti-cheat, mobile touch controls, persistence, or production security review. CORS is open for initial testing; restrict allowed origins before public launch. Use a reputable host and review its current pricing and age/parental requirements before creating an account or publishing.
