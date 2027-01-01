# An Exercise in Thought

A web application designed to help people develop their writing and critical thinking skills through daily reflective questions.

## About

The project grew out of a personal exercise in writing regularly about open-ended questions in philosophy, technology, science, ethics, and society.

The goal is to provide a simple place to think, write, and reflect without requiring an account just to begin writing.

## Current features

- A daily writing prompt and distraction-free writing area.
- Live word count.
- A searchable prompt library with category filtering.
- A structured prompt dataset and reusable prompt-selection functions.
- Journal, account, and informational page layouts.

## Planned features

- Saving and revisiting written responses.
- Individual prompt pages and improved daily prompt rotation.
- Optional accounts and cross-device journal synchronization.
- Writing history and progress tracking.

The current version is a frontend prototype. Responses are held in page state; saving, authentication, and persistent journal storage are not yet implemented.

## Getting started

Requires Node.js and npm (use a version compatible with the project's Vite version).

```bash
npm ci
npm run dev
```

Open the local URL displayed by Vite.

```bash
npm run build
npm run preview
npm run lint
```

## Project structure

```text
src/
  components/          # Header, footer, and navigation
  layouts/             # Shared page layout
  pages/               # Application pages
  data/prompts.json    # Question data
  features/prompts/    # Prompt types and selection logic
```

## Technologies

React, TypeScript, Vite, React Router, and CSS.
