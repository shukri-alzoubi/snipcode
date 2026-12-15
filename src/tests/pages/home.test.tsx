import { fireEvent, render, screen } from "@testing-library/react";
import type { Snippet } from "../../models/snippet.model";
import { sampleSnippets } from "../fixtures";
import { MemoryRouter } from "react-router-dom";
import { SnippetProvider } from "../../contexts/snippet.context";
import HomePage from "../../pages/home.page";
import { describe, expect, it } from "vitest";

function renderHome(snippets: Snippet[] = sampleSnippets) {
    localStorage.setItem('snippets', JSON.stringify(snippets));
    return render(<MemoryRouter>
        <SnippetProvider>
            <HomePage />
        </SnippetProvider>
    </MemoryRouter>);
}

function getTitles() {
    return screen.queryAllByRole('heading', { level: 3 }).map((elem) => elem.textContent);
}

describe('HomePage', () => {

    // --- CHECK EMPTY STATE ---
    it('displays an empty state when no snippets exist', () => {
        renderHome([]);
        expect(screen.getByText('No snippets yet')).toBeTruthy();
    })

    // --- CHECK SNIPPETS PERSISTENT ---
    it('displays all stored snippets', () => {
        renderHome();
        expect(getTitles()).toHaveLength(3);
        expect(screen.getByText('Format Date')).toBeTruthy();
        expect(screen.getByText('Center Element')).toBeTruthy();
        expect(screen.getByText('Fetch API')).toBeTruthy();
    })

    // --- CHECK SNIPPET QUERY ---
    it.each([
        ['FORMAT DATE', 'Format Date'],
        ['Center content', 'Center Element'],
        ['await fetch', 'Fetch API'],
        ['helper', 'Format Date']
    ])('searchs for "%s"', (query, expectedTitle) => {
        renderHome();

        fireEvent.change(screen.getByRole('searchbox'),
            { target: { value: query } });
        expect(getTitles()).toEqual([expectedTitle]);
    })

    // --- CHECK LANGUAGE FILTER ---
    it('filters snippets by language', () => {
        renderHome();

        fireEvent.change(
            screen.getByLabelText('Filter by language'),
            { target: { value: 'CSS' } }
        );
        expect(getTitles()).toEqual(['Center Element']);
    })

    // CHECK CATEGORY FILTER ---
    it('filter snippets by category', () => {
        renderHome();

        fireEvent.change(
            screen.getByLabelText('Filter by category'),
            { target: { value: 'Utilities' } }
        );

        expect(getTitles()).toEqual(['Fetch API', 'Format Date']);
    })

    // --- CHECK MULTI FILTER ---
    it('combines search, language and category filters', () => {
        renderHome();

        fireEvent.change(
            screen.getByRole('searchbox'),
            { target: { value: 'date' } }
        );
        fireEvent.change(
            screen.getByLabelText('Filter by language'),
            { target: { value: 'TypeScript' } }
        );
        fireEvent.change(
            screen.getByLabelText('Filter by category'),
            { target: { value: 'Utilities' } }
        );

        expect(getTitles()).toEqual(['Format Date']);

        fireEvent.change(
            screen.getByLabelText('Filter by category'),
            { target: { value: 'Styling' } }
        );

        expect(screen.getByText('No results found')).toBeTruthy();
    })

    // --- CHECK SNIPPET SORTING ---
    it.each([
        ['newest', ['Fetch API', 'Center Element', 'Format Date'],],
        ['oldest', ['Format Date', 'Center Element', 'Fetch API']],
        ['updated', ['Format Date', 'Fetch API', 'Center Element']],
        ['az', ['Center Element', 'Fetch API', 'Format Date']],
        ['za', ['Format Date', 'Fetch API', 'Center Element']]
    ])('sorts snippets by "%s"', (sort, expectedTilte) => {
        const snippets = sampleSnippets
            .map((snippet) => snippet.id === '1' ? { ...snippet, updatedAt: 4000 } : snippet);

        renderHome(snippets);

        fireEvent.change(
            screen.getByLabelText('Sort snippets'),
            { target: { value: sort } }
        );

        expect(getTitles()).toEqual(expectedTilte);
    })

    // --- CHECK EMPTY QUERY MESSAGE ---
    it('displays a no-result state', () => {
        renderHome();

        fireEvent.change(
            screen.getByRole('searchbox'),
            { target: { value: 'invalid-snippet' } }
        );

        expect(screen.getByText('No results found')).toBeTruthy();
    })

    // --- CHECK FILTER RESET ---
    it('resets all controls to their default values', () => {
        renderHome();

        const search = screen.getByRole('searchbox') as HTMLInputElement
        const language = screen.getByLabelText('Filter by language') as HTMLSelectElement;
        const category = screen.getByLabelText('Filter by category') as HTMLSelectElement;
        const sort = screen.getByLabelText('Sort snippets') as HTMLSelectElement;
        
        fireEvent.change(search, {target: { value: 'date' }});
        fireEvent.change(language, {target: { value: 'TypeScript' }});
        fireEvent.change(category, {target: { value: 'Utilities' }});
        fireEvent.change(sort, {target: { value: 'az' }});
        fireEvent.click(
            screen.getByRole('button', {
                name: 'Reset',
            })
        )

        expect(search.value).toBe('')
        expect(language.value).toBe('')
        expect(category.value).toBe('')
        expect(sort.value).toBe('newest')

        expect(getTitles()).toHaveLength(3)
    })

    // --- CHECK SNIPPETS COUNT
    it('updates the displayed result count', () => {
        renderHome()

        expect(screen.getByText('3 snippets')).toBeTruthy()

        fireEvent.change(
            screen.getByLabelText('Filter by language'),
            {target: { value: 'CSS' }}
        )

        expect(screen.getByText('1 of 3 snippets')).toBeTruthy()
    })

    // --- CHECK FILTERING PERSISTENT
    it('does not modify stored snippets when filtering or sorting', () => {
        renderHome()

        const original = localStorage.getItem('snippets')
        fireEvent.change(
            screen.getByLabelText('Sort snippets'),
            {target: { value: 'az' }}
        )

        fireEvent.change(
            screen.getByLabelText('Filter by language'),
            {target: { value: 'CSS' }}
        )

        expect(localStorage.getItem('snippets')).toBe(original)
    })
})