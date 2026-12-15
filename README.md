# SnipCode

A lightweight code snippet manager designed to help developers organize, search, and reuse their personal code collection.

Built with React, TypeScript, and Tailwind CSS.

## Live Demo

[Launch SnipCode](https://snipcode-six.vercel.app/)

## Features

- Create, view, edit, and delete code snippets.
- Organize snippets by programming language, category, and tags.
- Search snippets by title, description, source code, or tags.
- Combine language and category filters.
- Sort snippets by creation date, modification date, or title.
- Copy source code with a single click.
- Switch between light and dark themes.
- Automatically persist snippets and preferences using LocalStorage.
- Responsive layouts for desktop, tablet, and mobile devices.

## Screenshots

### Light Mode

![Light Mode](screenshots/home-light.png)

### Dark Mode

![Dark Mode](screenshots/home-dark.png)

### Snippet Details

![Snippet Details](screenshots/snippet-details.png)

### Snippet Editor

![Snippet Editor](screenshots/snippet-editor.png)

### Mobile

<img src="screenshots/mobile.png" alt="Mobile layout" width="320" />

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React | User interface |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Tailwind CSS | Styling |
| Bootstrap Icons | Interface icons |
| React Router | Client-side routing |
| Context API | Shared state management |
| LocalStorage | Data persistence |
| Vitest | Automated testing |
| React Testing Library | Component and integration testing |
| jsdom | Browser-like testing environment |
| Vercel | Deployment |

## Getting Started

### Installation

Clone the repository:

```bash
git clone https://github.com/shukri-alzoubi/snipcode.git
cd snipcode
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run automated tests |
| `npm run test:watch` | Run tests in watch mode |

## Testing

SnipCode includes automated hook, context, component, and page integration tests.

```bash
npm run test
```

See the [Testing Documentation](docs/tests.md) for more information about the testing strategy and test suites.

## Data Storage

SnipCode stores snippets and user preferences locally in the browser. No account, backend server, or external database is required.

Data is specific to the browser and website origin. Clearing browser storage may permanently remove saved snippets.

## License

This project is licensed under the [MIT License](LICENSE).

## Author

**Shukri Alzoubi**

[GitHub](https://github.com/shukri-alzoubi)
