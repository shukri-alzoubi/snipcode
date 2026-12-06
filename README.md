
# SnipCode

A lightweight code snippet manager that helps developers
organize, search, and reuse code snippets by programming
language, category, and tags.

**Status:** In Development

## Planned Features

- Create, view, edit, and delete code snippets.
- Organize snippets by language, category, and tags.
- Search and filter snippets.
- Copy code to the clipboard.
- Light and dark mode.
- Persistent local storage.
- Responsive interface.

## Technology Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Bootstrap Icons
- React Router DOM
- LocalStorage API
- Clipboard API
- Vitest
- React Testing Library

## Project Structure

```text
src/
├── assets/
├── app/
│   └── app.tsx
├── components/
│   ├── layout/
│   ├── snippets/
│   ├── modals/
│   └── feedback/
├── contexts/
├── hooks/
├── models/
├── pages/
├── styles/
│   ├── main.css
│   └── components.css
└── main.tsx
```

## Getting Started

### Prerequisites

- Node.js (LTS)
- npm
- Git

### Installation

```bash
git clone https://github.com/shukri-alzoubi/snipcode.git
cd snipcode
npm install
npm run dev
```

Open the local URL displayed in your terminal.

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run lint` | Check code quality |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Data Storage

SnipCode will store snippets and user preferences locally
using the browser's LocalStorage API.

No backend, database, or user account is required.

## Author

Shukri Alzoubi

[GitHub](https://github.com/shukri-alzoubi)
