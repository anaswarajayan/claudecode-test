# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A simple, self-contained Tic-Tac-Toe web application built with vanilla HTML, CSS, and JavaScript. No build tools, no dependencies, no package manager.

## Running the Project

Open `index.html` directly in any modern web browser. There is no build step, dev server, or install process.

## Architecture

The project consists of three files:

- **`index.html`** — Entry point. Contains the 3×3 grid (9 `<button>` elements with `data-index` 0–8), a status `<p>`, and a reset button.
- **`script.js`** — All game logic. Maintains three state variables (`board` array, `currentPlayer`, `gameActive`) and drives everything through `handleCellClick()`, `checkWinner()`, and `resetGame()`.
- **`style.css`** — Layout and styling. Uses CSS Grid for the board and `clamp()` for responsive font sizing.

### Game Logic Flow

1. Cell click → `handleCellClick()` validates the move, updates `board[]` and button text, then calls `checkWinner()`.
2. `checkWinner()` tests the board array against 8 hardcoded win patterns (3 rows, 3 columns, 2 diagonals).
3. Win → status updated, `disableAllCells()` called. Draw → detected when board is full with no winner.
4. Reset → `resetGame()` clears `board[]`, re-enables all cells, resets `currentPlayer` to X.
