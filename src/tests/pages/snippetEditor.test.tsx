import { fireEvent, render, screen } from "@testing-library/react";
import type { Snippet } from "../../models/snippet.model";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { SnippetProvider } from "../../contexts/snippet.context";
import HomePage from "../../pages/home.page";
import { describe, expect, it } from "vitest";
import SnippetEditorPage from "../../pages/snippetEditor.page";
import { sampleSnippets, snippetInput } from "../fixtures";

function renderEditor(path: string, snippets: Snippet[] = []) {
    localStorage.setItem('snippets', JSON.stringify(snippets));

    return render(<MemoryRouter initialEntries={[path]}>
        <SnippetProvider>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/snippets/new" element={<SnippetEditorPage />} />
                <Route path="/snippets/:id/edit" element={<SnippetEditorPage />} />
            </Routes>
        </SnippetProvider>
    </MemoryRouter>)

}

function getStoredSnippets(): Snippet[] {
    return JSON.parse(localStorage.getItem('snippets') ?? '[]');
}

describe('SnippetEditorPage', () => {

    // --- CHECK CREATE PAGE RENDER ---
    it('renders the create snippet page', () => {
        renderEditor('/snippets/new');
        expect(screen.getByRole('heading', { name: 'Create snippet' })).toBeTruthy();

        const title = screen.getByLabelText(/^Title/i) as HTMLInputElement;
        expect(title.value).toBe('')

    })

    // --- CHECK EDIT PAGE RENDER AND DATA RETRIEVAL ---
    it('renders existing snippet values in edit mode', () => {
        renderEditor('/snippets/1/edit', sampleSnippets);

        expect(screen.getByRole('heading', { name: 'Edit snippet' })).toBeTruthy();

        const title = screen.getByLabelText(/^Title/i) as HTMLInputElement;
        const code = screen.getByLabelText(/^Code/i) as HTMLInputElement;

        expect(title.value).toBe(sampleSnippets[0].title);
        expect(code.value).toBe(sampleSnippets[0].code);
        expect(screen.getByRole('button', { name: 'Save changes' })).toBeTruthy();
    })

    // --- CHECK SNIPPET CREATION AND RE-ROUTING ---
    it('creates a snippet and returns to home', () => {
        renderEditor('/snippets/new');

        fireEvent.change(screen.getByLabelText(/^Title/i), {
            target: { value: snippetInput.title }
        });

        fireEvent.change(screen.getByLabelText(/^Description/i), {
            target: { value: snippetInput.description }
        });

        fireEvent.change(screen.getByLabelText(/^Language/i), {
            target: { value: snippetInput.language }
        });

        fireEvent.change(screen.getByLabelText(/^Category/i), {
            target: { value: snippetInput.category }
        });

        fireEvent.change(screen.getByLabelText(/^Code/i), {
            target: { value: snippetInput.code }
        });

        fireEvent.change(
            screen.getByLabelText(/^Tags/i),
            { target: { value: snippetInput.tags.join(', ') } }
        );

        fireEvent.click(screen.getByRole('button', {name: 'Create snippet'}));

        expect(screen.getByRole('heading', {name: 'All snippets'})).toBeTruthy();
        expect(screen.getByRole('heading', {name: snippetInput.title})).toBeTruthy();

        const stored = getStoredSnippets();

        expect(stored).toHaveLength(1);
        expect(stored[0]).toMatchObject(snippetInput);
        expect(stored[0].id).toBeTruthy();

    })

    // --- CHECK SNIPPET UPDATING AND RE-ROUTING ---
    it('updates existing snippet and returns home', ()=>{
        renderEditor('/snippets/1/edit', sampleSnippets);

        fireEvent.change(screen.getByLabelText(/^Title/i), {target: {value: 'Updated Format Date'}});
        fireEvent.click(screen.getByRole('button', {name: 'Save changes'}));

        expect(screen.getByRole('heading', {name: 'All snippets'})).toBeTruthy();
        expect(screen.getByRole('heading', {name: 'Updated Format Date'})).toBeTruthy();

        const stored = getStoredSnippets();
        const updated = stored.find((snippet) => snippet.id === '1');
        
        expect(stored).toHaveLength(3);
        expect(updated?.title).toBe('Updated Format Date');
        expect(updated?.createdAt).toBe(sampleSnippets[0].createdAt);
        expect(updated?.updatedAt).toBeGreaterThan(sampleSnippets[0].updatedAt);
    })

    //  --- CHECK INVALID SUBMITS ---
    it('prevents invalid submissions', ()=>{
        renderEditor('/snippets/new');

        fireEvent.click(screen.getByRole('button', {name: 'Create snippet'}));
        expect(screen.getByRole('heading', {name: 'Create snippet'})).toBeTruthy();
        expect(screen.queryByRole('heading', {name: 'All snippets'})).toBeNull();
        expect(getStoredSnippets()).toHaveLength(0);
    })

    // --- CHECK INVALID SNIPPET PATH ---
    it('handles an invalid snippet ID', ()=>{
        renderEditor('/snippets/invalid/edit', sampleSnippets);

        expect(screen.getByText('Snippet not found')).toBeTruthy();
        expect(screen.queryByRole('button', {name: 'Save changes'})).toBeNull();
        expect(getStoredSnippets()).toEqual(sampleSnippets);
    })

    // --- CHECK SNIPPET CREATE CANCELATION ---
    it('returns home without saving when creation is canceled', ()=>{
        renderEditor('/snippets/new');

        fireEvent.change(screen.getByLabelText(/^Title/i), {target: {value: 'Unsaved Snippet'}});
        fireEvent.click(screen.getByRole('button', {name: 'Cancel'}));

        expect(screen.getByRole('heading', {name: 'All snippets'})).toBeTruthy();
        expect(screen.getByText('No snippets yet')).toBeTruthy();
        expect(getStoredSnippets()).toHaveLength(0);
    })

    // --- CHECK SIPPET UPDATE CANCELATION ---
    it('returns home without saving when editing is canceled', ()=>{
        renderEditor('/snippets/1/edit', sampleSnippets);

        fireEvent.change(screen.getByLabelText(/^Title/i), {target: {value: 'Unsaved Changes'}});
        fireEvent.click(screen.getByRole('button', {name: 'Cancel'}));

        expect(screen.getByRole('heading', {name: 'All snippets'})).toBeTruthy();
        expect(screen.getByRole('heading', {name: 'Format Date'})).toBeTruthy();
        expect(screen.queryByRole('heading', {name: 'Unsaved Changes'})).toBeNull();
        expect(getStoredSnippets()).toEqual(sampleSnippets);

    })
})