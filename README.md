# Chest Game

A simple chest opening game built with TypeScript and PIXI.js.

## Requirements
- Node.js (v18+)
- npm

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

## Running Development Server

To start the local development server:
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

## Building for Production

To build the static files for production:
```bash
npm run build
```
The output will be in the `dist` directory.

## Game Rules
1. Click **PLAY** to start a round.
2. Click on chests to open them.
3. You might find a cash prize or a **BONUS** win!
4. Open all chests to enable the PLAY button again.

## Architecture
- **Core**: `src/core/Game.ts` handles the application lifecycle.
- **Logic**: `src/core/GameLogic.ts` handles RNG and win determination.
- **Components**:
  - `Chest.ts`: Interactive chest component.
  - `PlayButton.ts`: Play button component.
  - `MainScreen.ts`: Manages the main game loop and interaction flow.
  - `BonusScreen.ts`: Overlay for bonus wins.
