import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import useSnippets from "../../hooks/useSnippets";
import { SnippetProvider } from "../../contexts/snippet.context";
import { act } from "react";
import { sampleSnippets, snippetInput } from "../fixtures";

describe('SnippetProvider', () => {

    // --- CHECK INITIAL SNIPPETS ---
    it('starts with an empty collection', () => {
        const { result } = renderHook(() => useSnippets(), { wrapper: SnippetProvider });
        expect(result.current.snippets).toHaveLength(0);
    })

    // --- CHECK SNIPPET CREATION ---
    it('creates a new snippet', () => {
        const { result } = renderHook(() => useSnippets(), { wrapper: SnippetProvider });
        act(() => { result.current.addSnippet(snippetInput) });
        expect(result.current.snippets).toHaveLength(1);

        const snippet = result.current.snippets[0];
        expect(snippet).toMatchObject(snippetInput);
        expect(snippet.id).toBeTruthy();
        expect(typeof snippet.createdAt).toBe('number');
        expect(snippet.updatedAt).toBe(snippet.createdAt);
    })

    // --- CHECK RETRIEVING A SNIPPET ---
    it('retrieves a snippet by ID', () => {
        localStorage.setItem('snippets', JSON.stringify(sampleSnippets));
        const { result } = renderHook(() => useSnippets(), { wrapper: SnippetProvider });
        expect(result.current.getSnippet('1')).toEqual(sampleSnippets[0]);
    })

    // --- CHECK NONE EXSISTING SNIPPETS ---
    it('returns undefined dor an invalid ID', () => {
        const { result } = renderHook(() => useSnippets(), { wrapper: SnippetProvider });
        expect(result.current.getSnippet('invalid')).toBeUndefined();
    })

    // --- CHECK SNIPPET UPDATING ---
    it('update an existing snippet', () => {
        localStorage.setItem('snippets', JSON.stringify(sampleSnippets));
        const { result } = renderHook(() => useSnippets(), { wrapper: SnippetProvider });

        act(() => {
            result.current.updateSnippet('1',
                { ...snippetInput, title: 'Update Format Date' }
            )
        });

        const snippet = result.current.getSnippet('1');
        expect(result.current.snippets).toHaveLength(3);
        expect(snippet?.title).toBe('Update Format Date');
        expect(snippet?.id).toBe('1');
        expect(snippet?.createdAt).toBe(1000);
        expect(snippet?.updatedAt).toBeGreaterThan(1000);
    })

    // --- CHECK SNIPPET DELETION ---
    it('deletes an existing snippet', () => {
        localStorage.setItem('snippets', JSON.stringify(sampleSnippets));
        const { result } = renderHook(() => useSnippets(), { wrapper: SnippetProvider });

        act(() => { result.current.deleteSnippet('1'); });
        expect(result.current.snippets).toHaveLength(2);
        expect(result.current.getSnippet('1')).toBeUndefined();
        expect(result.current.snippets).toEqual(
            sampleSnippets.filter(snippet => snippet.id !== '1')
        );

    })

    // --- CHECK SNIPPETS PERSISTENT ---
    it('persists newly created snippets', () => {
        const { result } = renderHook(() => useSnippets(), { wrapper: SnippetProvider });
        act(() => { result.current.addSnippet(snippetInput); });
        const stored = JSON.parse(localStorage.getItem('snippets') ?? '[]');
        expect(stored).toHaveLength(1);
        expect(stored).toEqual(result.current.snippets);

    })
})