import { useContext } from 'react'
import { SnippetContext } from '../contexts/snippet.context'

export default function useSnippets() {
    const context = useContext(SnippetContext)

    if (!context) {
        throw new Error(
            'useSnippets must be used within SnippetProvider'
        )
    }

    return context
}