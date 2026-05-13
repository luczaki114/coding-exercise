# React List Selection — TDD with AI

A React coding exercise completed as part of a frontend engineering application. The original prompt was provided as a [JSFiddle](https://jsfiddle.net/s603wxjn/) with a locked code section and five requirements to implement.

## The Requirements

1. Clicking an item selects and unselects it
2. Multiple items can be selected simultaneously
3. Unaffected list items do not re-render when a sibling is selected
4. Selected items are visually highlighted
5. Selected item names are shown at the top of the page

## How It Was Built

Rather than asking AI to freely implement the feature, the five requirements were first encoded as explicit tests in `App.test.jsx`. Those tests became the **specification contract** — a hard definition of done before any implementation code was written.

[Claude Code](https://claude.ai/code) was then used to make the tests pass, not to write a general solution. This distinction matters: anchoring AI to a concrete, verifiable goal keeps it from making unsolicited judgment calls about abstractions, refactors, or scope.

The result:

- **Minimal** — only the code needed to satisfy the five requirements
- **Scoped** — no changes outside the ticket, no extra abstractions
- **Auditable** — every implementation line traces back to a failing test

The locked section of the original JSFiddle (the data generation and root render) was preserved exactly as given. All changes live strictly above the boundary comment in `App.jsx`.

## Implementation Highlights

- `useState` with a `Set` to track multiple selections
- `useCallback` for a stable toggle handler reference across renders
- `React.memo` on `ListItem` so only the clicked item re-renders — not the full list of 800
- `isSelected` passed as a boolean primitive (not the Set itself) so `memo` can bail out correctly

## Running Locally

```bash
npm install
npm run dev   # dev server at http://localhost:5173
npm test      # run the test suite
```

## Stack

- React 18
- Vite
- Vitest + React Testing Library
