# Rock Paper Scissors

A browser-based Rock Paper Scissors game built with React. Features multi-page game flow, persistent score tracking via localStorage, and clean state management using `useReducer`.

## Features

- Play Rock, Paper, or Scissors against the computer
- Randomized computer choice each round
- Win/loss/tie detection with result display
- Score tracking that persists across sessions (via localStorage)
- View and reset your score at any time
- Animated computer choice display — cycles through options while waiting for your pick

## Tech Stack

- **React** (with Hooks — `useReducer`, `useState`, `useEffect`)
- **Vite** (build tool)
- **CSS** (Flexbox layout, hover transitions)
- **localStorage** (score persistence)

## Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn

### Installation

```bash
git clone https://github.com/your-username/react-rps.git
cd react-rps
npm install
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── App.jsx              # Root component — state, reducer, handlers
├── App.css              # Component styles
├── main.jsx             # React DOM entry point
├── index.css            # Global styles (background, layout)
└── assets/
    └── rock_paper_scissors_background.jpg
```

## Component Overview

| Component | Responsibility |
|-----------|---------------|
| `App` | Manages all state via `useReducer` and `useState`; renders the correct page |
| `StartPage` | Landing screen with Start and Check Score buttons |
| `GamePage` | Displays the three choice buttons for the user |
| `ResultPage` | Shows both choices, the winner, and the current score |
| `CheckScore` | Displays persistent score with option to reset |
| `ChoiceAnimation` | Cycles through Rock → Paper → Scissors on a 500ms interval while the computer "thinks" |

## State Management

Game flow is managed with `useReducer`. The reducer handles four action types:

| Action | Effect |
|--------|--------|
| `GAME_INIT` | Starts a new round, generates computer's choice |
| `OPTION_SELECTED` | Records user's choice, transitions to result screen |
| `EXIT` | Returns to the start screen |
| `CHECK_INIT` / `CHECK_BACK` | Toggles the score screen |

Score is stored separately in `useState` and synced to `localStorage` whenever it changes.

## Game Logic

```
decider(userChoice, computerChoice) → "user" | "program" | "tie"
choiceSelector() → random choice from ["Rock", "Paper", "Scissors"]
```

Both are pure functions, independent of React, and easy to test.



## What I Learned

- Managing complex, multi-step UI state with `useReducer`
- Persisting state to `localStorage` and rehydrating it on load
- Lazy state initialization with `useState(() => ...)`
- Separating pure game logic from React component logic
- Structuring a multi-page app with conditional rendering

## License

MIT