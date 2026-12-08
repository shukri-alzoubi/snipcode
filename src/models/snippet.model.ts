export interface Snippet {
    id: string
    title: string
    description: string
    code: string
    language: string
    category: string
    tags: string[]
    createdAt: number
    updatedAt: number
}

export type SnippetInput = Omit<
    Snippet,
    'id' | 'createdAt' | 'updatedAt'
>