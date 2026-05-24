# Tic Tac Toe (React + Vite)

Hand-drawn, two-player Tic Tac Toe built with React and Vite.

Overview

- Minimal single-page game using React component state for game logic.
- Sketch-style UI (handwritten fonts, subtle rotations) for a pencil-on-paper feel.

Quick start

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Open the URL shown by Vite (usually http://localhost:5173/)

Scripts

- `npm run dev` — start Vite dev server
- `npm run build` — build production assets into `dist/`
- `npm run preview` — locally preview the production build

How to play

- Click an empty square to place your mark (`X` or `O`).
- Players alternate turns. The first player is `X` by default.
- The game detects a winner (three-in-a-row) and highlights the winning line.
- If all squares are filled with no winner, the game is a draw.
- Use the Reset button to start a new game.

Project structure

- `index.html` — app entry
- `src/main.jsx` — React entry
- `src/App.jsx` — game logic and layout
- `src/components/Board.jsx` — board grid
- `src/components/Square.jsx` — individual square
- `src/index.css` — sketch UI styles

Notes

- The UI uses Google Fonts (`Patrick Hand`, `Permanent Marker`) for a handwritten look — an internet connection is required to load them unless you replace them with local fonts.




