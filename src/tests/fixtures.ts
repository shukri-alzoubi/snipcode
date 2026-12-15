import type { Snippet, SnippetInput } from "../models/snippet.model";

export const snippetInput: SnippetInput = {
    title: 'Format Date',
    description: 'Convert timestamps into readable dates.',
    language: 'TypeScript',
    category: 'Utilities',
    code: 'new Date(timestamp).toLocaleDateString()',
    tags: ['date', 'helper']
}

export const sampleSnippets: Snippet[] = [
    {
        ...snippetInput,
        id: '1',
        createdAt: 1000,
        updatedAt: 1000
    },
    {
        id: '2',
        title: 'Center Element',
        description: 'Center content using Flexbox.',
        language: 'CSS',
        category: 'Styling',
        code: 'display: flex;',
        tags: ['flexbox', 'layout'],
        createdAt: 2000,
        updatedAt: 2000
    },
    {
        id: '3',
        title: 'Fetch API',
        description: 'Retrieve data from an API.',
        language: 'JavaScript',
        category: 'Utilities',
        code: 'await fetch(url)',
        tags: ['async', 'api'],
        createdAt: 3000,
        updatedAt: 3000
    }
]