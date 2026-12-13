import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import SnippetCard from "../../components/snippets/snippetCard.component";
import { sampleSnippets } from "../fixtures";

describe('SnippetCard', () => {
    afterEach(() => { vi.unstubAllGlobals() });

    // --- CHECK CARD INFORMATION ---
    it('renders snippet information', () => {
        render(<MemoryRouter><SnippetCard snippet={sampleSnippets[0]} /></MemoryRouter>);
        expect(screen.getByText('Format Date')).toBeTruthy();
        expect(screen.getByText('TypeScript')).toBeTruthy();
        expect(screen.getByText('Utilities')).toBeTruthy();
        expect(screen.getByText(sampleSnippets[0].description)).toBeTruthy();
    })

    // --- CHECK SOURCE CODE ---
    it('renders the source code', () => {
        render(<MemoryRouter><SnippetCard snippet={sampleSnippets[0]} /></MemoryRouter>);
        expect(screen.getByText(sampleSnippets[0].code)).toBeTruthy();
    })

    // --- CHECK TAGS ---
    it('renders all snippet tags', () => {
        render(<MemoryRouter><SnippetCard snippet={sampleSnippets[0]} /></MemoryRouter>);
        sampleSnippets[0].tags.forEach((tag) => {
            expect(screen.getByText(`#${tag}`)).toBeTruthy();
        });
    })

    // --- CHECK DETAILS PAGE LINK ---
    it('links to the correct details page', () => {
        render(<MemoryRouter><SnippetCard snippet={sampleSnippets[0]} /></MemoryRouter>);
        const link = screen.getByRole('link', { name: 'Details' });
        expect(link.getAttribute('href')).toBe('/snippets/1');
    })

    // --- CHECK EMPTY DESCRIPTION ---
    it('hides the description when empty', () => {
        const { container } = render(<MemoryRouter>
            <SnippetCard snippet={{ ...sampleSnippets[0], description: '' }} />
        </MemoryRouter>);

        expect(container.querySelector('.snippet-card-description')).toBeNull();
    })

    // --- CHECK EMPTY TAGS ---
    it('hides the tags when empty', () => {
        const { container } = render(<MemoryRouter>
            <SnippetCard snippet={{ ...sampleSnippets[0], tags: [] }} />
        </MemoryRouter>);

        expect(container.querySelector('.snippet-card-tags')).toBeNull();
    })

    it('copies source code and displays feedback', async () => {
        const writeText = vi.fn().mockResolvedValue(undefined);
        vi.stubGlobal('navigator', { clipboard: { writeText } });

        render(<MemoryRouter><SnippetCard snippet={sampleSnippets[0]} /></MemoryRouter>);

        fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
        expect(await screen.findByRole('button', { name: 'Copied!' })).toBeTruthy();
        expect(writeText).toHaveBeenCalledWith(sampleSnippets[0].code);

    })
})