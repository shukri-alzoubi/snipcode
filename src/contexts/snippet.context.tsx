import { createContext } from 'react'
import type { ReactNode } from 'react'
import type { Snippet, SnippetInput } from '../models/snippet.model'
import useLocalStorage from '../hooks/useLocalStorage'

interface SnippetContextType {
    snippets: Snippet[]
    getSnippet: (id: string) => Snippet | undefined
    addSnippet: (input: SnippetInput) => Snippet
    updateSnippet: (id: string, input: SnippetInput) => void
    deleteSnippet: (id: string) => void
}

// eslint-disable-next-line react-refresh/only-export-components
export const SnippetContext =
    createContext<SnippetContextType | null>(null)

export function SnippetProvider({ children }: { children: ReactNode }) {
    const [snippets, setSnippets] =
        useLocalStorage<Snippet[]>('snippets', [])

    function getSnippet(id: string) {
        return snippets.find(snippet => snippet.id === id)
    }

    function addSnippet(input: SnippetInput) {
        const timestamp = Date.now()

        const snippet: Snippet = {
            ...input,
            id: crypto.randomUUID(),
            createdAt: timestamp,
            updatedAt: timestamp
        }

        setSnippets(prev => [...prev, snippet])

        return snippet
    }

    function updateSnippet(id: string, input: SnippetInput) {
        const timestamp = Date.now()

        setSnippets(prev =>
            prev.map(snippet =>
                snippet.id === id
                    ? {
                        ...snippet,
                        ...input,
                        id: snippet.id,
                        createdAt: snippet.createdAt,
                        updatedAt: timestamp
                    }
                    : snippet
            )
        )
    }

    function deleteSnippet(id: string) {
        setSnippets(prev =>
            prev.filter(snippet => snippet.id !== id)
        )
    }

    return (
        <SnippetContext.Provider value={{
            snippets,
            getSnippet,
            addSnippet,
            updateSnippet,
            deleteSnippet
        }}>
            {children}
        </SnippetContext.Provider>
    )
}