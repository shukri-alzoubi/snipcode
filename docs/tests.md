# SnipCode — Testing Documentation

## 1. Overview

This document describes the testing strategy, automated test suites, and manual verification procedures used to validate SnipCode.

Testing focuses on application functionality, data integrity, user interactions, navigation, and persistence.

## 2. Testing Stack

| Technology | Responsibility |
| --- | --- |
| Vitest | Test runner, assertions, mocking, and timers |
| React Testing Library | Hook, component, and integration testing |
| jsdom | Browser-like DOM environment |

React Testing Library's required peer dependencies are also installed.

## 3. Testing Commands

### Run all tests

```bash
npm run test
```

### Watch mode

```bash
npm run test:watch
```

### Run a specific test file

```bash
npm run test -- src/tests/hooks/useLocalStorage.test.ts
```

### Static analysis

```bash
npm run lint
npx tsc --noEmit -p tsconfig.app.json
```

## 4. Testing Strategy

### Hook Testing

Custom hooks are tested independently using `renderHook()` and `act()`.

### Context Testing

The actual SnippetProvider is rendered to verify CRUD operations, shared state, and LocalStorage persistence.

### Component Testing

Reusable components are tested through their rendered DOM, accessible elements, user interactions, and callback functions.

### Integration Testing

Application pages are rendered with the actual context provider and MemoryRouter to verify navigation and complete user workflows.

### Manual Testing

Browser-specific behavior, responsive layouts, accessibility, native dialogs, and clipboard permissions are verified manually.

## 5. Test Directory Structure

```text
src/tests/
├── hooks/
│   ├── useLocalStorage.test.ts
│   ├── useTheme.test.ts
│   └── useClipboard.test.ts
├── contexts/
│   └── snippet.context.test.tsx
├── components/
│   ├── snippetCard.test.tsx
│   └── snippetForm.test.tsx
├── pages/
│   ├── home.test.tsx
│   └── snippetEditor.test.tsx
├── fixtures.ts
└── setup.ts
```

## 6. Automated Test Suites

### 6.1 useLocalStorage

| ID | Test case |
| --- | --- |
| LS-01 | Initializes with the default value. |
| LS-02 | Restores an existing stored value. |
| LS-03 | Updates state and LocalStorage. |
| LS-04 | Handles invalid JSON data. |

### 6.2 useTheme

| ID | Test case |
| --- | --- |
| TH-01 | Uses the default light theme. |
| TH-02 | Restores the saved theme. |
| TH-03 | Toggles from light to dark. |
| TH-04 | Toggles from dark to light. |
| TH-05 | Persists the selected theme. |

### 6.3 useClipboard

| ID | Test case |
| --- | --- |
| CB-01 | Initializes with idle status. |
| CB-02 | Handles successful clipboard operations. |
| CB-03 | Handles failed clipboard operations. |
| CB-04 | Resets feedback after two seconds. |
| CB-05 | Restarts the feedback timer when copying again. |

### 6.4 Snippet Context

| ID | Test case |
| --- | --- |
| CT-01 | Initializes an empty snippet collection. |
| CT-02 | Creates a snippet with an ID and timestamps. |
| CT-03 | Retrieves a snippet by ID. |
| CT-04 | Handles an invalid snippet ID. |
| CT-05 | Updates an existing snippet. |
| CT-06 | Deletes an existing snippet. |
| CT-07 | Persists newly created snippets. |

### 6.5 SnippetCard

| ID | Test case |
| --- | --- |
| SC-01 | Renders snippet information. |
| SC-02 | Renders source code. |
| SC-03 | Renders snippet tags. |
| SC-04 | Generates the correct details link. |
| SC-05 | Hides an empty description. |
| SC-06 | Hides empty tags. |
| SC-07 | Copies source code and displays feedback. |

### 6.6 SnippetForm

| ID | Test case |
| --- | --- |
| SF-01 | Initializes empty fields. |
| SF-02 | Validates required fields. |
| SF-03 | Rejects whitespace-only required fields. |
| SF-04 | Submits valid snippet data. |
| SF-05 | Removes duplicate and empty tags. |
| SF-06 | Preserves source code whitespace. |
| SF-07 | Populates existing snippet values. |
| SF-08 | Cancels without submitting. |

### 6.7 HomePage

| ID | Test case |
| --- | --- |
| HP-01 | Displays the empty collection state. |
| HP-02 | Displays existing snippets. |
| HP-03 | Searches by title. |
| HP-04 | Searches by description. |
| HP-05 | Searches by source code. |
| HP-06 | Searches by tags. |
| HP-07 | Filters by language. |
| HP-08 | Filters by category. |
| HP-09 | Combines search and filters. |
| HP-10 | Sorts by newest first. |
| HP-11 | Sorts by oldest first. |
| HP-12 | Sorts by recently updated. |
| HP-13 | Sorts by title A–Z. |
| HP-14 | Sorts by title Z–A. |
| HP-15 | Displays the no-results state. |
| HP-16 | Resets search, filters, and sorting. |
| HP-17 | Updates the displayed result count. |
| HP-18 | Preserves stored data during filtering and sorting. |

### 6.8 SnippetEditorPage

| ID | Test case |
| --- | --- |
| SE-01 | Renders the creation page. |
| SE-02 | Populates existing values in edit mode. |
| SE-03 | Creates a snippet and returns home. |
| SE-04 | Updates a snippet and returns home. |
| SE-05 | Prevents invalid submissions. |
| SE-06 | Handles invalid snippet IDs. |
| SE-07 | Cancels creation without saving. |
| SE-08 | Cancels editing without saving. |

## 7. Business Rules

The application follows these rules:

- Every snippet has a unique identifier.
- Title, language, category, and source code are required.
- Required fields cannot contain only whitespace.
- Description and tags are optional.
- Source code indentation and line breaks are preserved.
- Empty and duplicate tags are removed.
- A snippet's identifier and creation timestamp remain unchanged after editing.
- Editing updates the modification timestamp.
- Viewing and copying snippets do not modify timestamps.
- Search is case-insensitive.
- Language and category filters can be combined with search.
- Filtering and sorting do not modify persisted snippet data.
- Invalid snippet IDs are handled gracefully.
- Cancelling an operation does not save changes.

## 8. Automated Testing Summary

| Test suite | Planned tests |
| --- | ---: |
| useLocalStorage | 4 |
| useTheme | 5 |
| useClipboard | 5 |
| Snippet Context | 7 |
| SnippetCard | 7 |
| SnippetForm | 8 |
| HomePage | 18 |
| SnippetEditorPage | 8 |
| **Total** | **62** |

## 9. Manual Verification

| Area | Verification |
| --- | --- |
| Navigation | Application routes, fallback pages, and invalid IDs |
| Snippet management | Creation, editing, deletion, and cancellation |
| Validation | Required fields and invalid input |
| Search | Case-insensitive matching across supported properties |
| Filtering | Individual and combined filters |
| Sorting | All five sorting options |
| Clipboard | Actual clipboard access and feedback |
| Persistence | Data and theme restoration after refreshing |
| Theme | Light and dark mode appearance |
| Responsive layout | Mobile, tablet, and desktop layouts |
| Accessibility | Keyboard navigation, labels, focus, and dialogs |
| Production | HTTPS, static assets, routing, and page refreshes |

## 10. Final Verification Results

| Verification | Result |
| --- | --- |
| Automated test suites | 8/8 passed |
| Automated tests | 62/62 passed |
| ESLint | Passed |
| TypeScript | Passed |
| Manual verification | Passed |
| Production build | Passed |
| Production smoke tests | Passed |

Update these results using the actual verification output before publishing the release.

## 11. Testing Limitations

- Automated clipboard tests use mocked browser APIs.
- jsdom does not fully reproduce browser layout and rendering.
- Responsive styling and native dialog behavior require browser verification.
- Automated tests cover core functionality but do not represent exhaustive code coverage.
- LocalStorage data is specific to the browser and website origin.
