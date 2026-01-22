# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server with HMR
npm run build    # Production build to dist/
npm run lint     # Run ESLint
npm run preview  # Preview production build locally
```

## Architecture

This is a Memory Card matching game built with React 19 and Vite 7.

### Structure

- `src/App.jsx` - Main game component, defines card values (emoji pairs) and renders the game grid
- `src/hooks/useGameLogic.jsx` - Custom hook containing all game state and logic:
  - Card shuffling (Fisher-Yates algorithm)
  - Flip/match detection with timing locks
  - Score and move tracking
  - Game reset functionality
- `src/components/` - Presentational components:
  - `Card.jsx` - Individual card with flip/match CSS states
  - `GameHeader.jsx` - Score, moves display, and reset button
  - `WinMessage.jsx` - Victory notification

### Game Flow

1. `useGameLogic` shuffles card pairs on mount via `initializeGame()`
2. `handleClick()` manages card flipping with a lock mechanism to prevent rapid clicks
3. Match detection uses 500ms delay for matches, 1000ms for non-matches before flipping back
4. Game completes when `matchedCards.length === cards.length`

### Styling

All styles in `src/index.css`. Cards use CSS opacity/transform transitions (not 3D flip) controlled by `.flipped` and `.matched` classes.
