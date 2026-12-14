
import { describe, it, expect, vi } from 'vitest'
import {
    render,
    screen,
    fireEvent
} from '@testing-library/react'

import SnippetForm from '../../components/snippets/snippetForm.component'
import { snippetInput } from '../fixtures'

function getFormFields(container: HTMLElement) {
    return {
        title: container.querySelector('#title') as HTMLInputElement,
        description: container.querySelector('#description') as HTMLTextAreaElement,
        language: container.querySelector('#language') as HTMLInputElement,
        category: container.querySelector('#category') as HTMLInputElement,
        code: container.querySelector('#code') as HTMLTextAreaElement,
        tags: container.querySelector('#tags') as HTMLInputElement,
    }
}

describe('SnippetForm', () => {

    // --- CHECK IF STARTS WITH EMPTY FIELDS ---
    it('renders empty fields by default', () => {
        const { container } = render(<SnippetForm onSubmit={vi.fn()} onCancel={vi.fn()} />);
        const formFields = getFormFields(container);

        expect(formFields.title.value).toBe('');
        expect(formFields.description.value).toBe('');
        expect(formFields.language.value).toBe('');
        expect(formFields.category.value).toBe('');
        expect(formFields.code.value).toBe('');
        expect(formFields.tags.value).toBe('');
    })

    // --- CHACK FORM VALIDATION ---
    it('validates required fields', () => {
        const onSubmit = vi.fn()
        render(<SnippetForm onSubmit={onSubmit} onCancel={vi.fn()} />);
        fireEvent.click(screen.getByRole('button', { name: 'Create Snippet' }));

        expect(screen.getByText('Title is required.')).toBeTruthy();
        expect(screen.getByText('Language is required.')).toBeTruthy();
        expect(screen.getByText('Category is required.')).toBeTruthy();
        expect(screen.getByText('Code is required.')).toBeTruthy();
        expect(onSubmit).not.toHaveBeenCalled();
    })

    // --- CHECK WHITE SPACE ---
    it('rejects whitespace-only required fields', () => {
        const onSubmit = vi.fn();

        const { container } = render(<SnippetForm onSubmit={onSubmit} onCancel={vi.fn()} />);
        const formFields = getFormFields(container);

        fireEvent.change(formFields.title, { target: { value: '   ' } });
        fireEvent.change(formFields.language, { target: { value: '   ' } });
        fireEvent.change(formFields.category, { target: { value: '   ' } });
        fireEvent.change(formFields.code, { target: { value: '   ' } });

        fireEvent.click(screen.getByRole('button', { name: 'Create Snippet' }));

        expect(screen.getAllByRole('alert')).toHaveLength(4);
        expect(onSubmit).not.toHaveBeenCalled();
    })

    // --- CHECK VALID FORM SUBMITS --- 
    it('submits valid snippet data', () => {
        const onSubmit = vi.fn();

        const { container } = render(<SnippetForm onSubmit={onSubmit} onCancel={vi.fn()} />);
        const formFields = getFormFields(container);

        fireEvent.change(formFields.title, { target: { value: snippetInput.title } });
        fireEvent.change(formFields.description, { target: { value: snippetInput.description } });
        fireEvent.change(formFields.language, { target: { value: snippetInput.language } });
        fireEvent.change(formFields.category, { target: { value: snippetInput.category } });
        fireEvent.change(formFields.code, { target: { value: snippetInput.code } });
        fireEvent.change(formFields.tags, { target: { value: snippetInput.tags.join(', ') } });

        fireEvent.click(screen.getByRole('button', { name: 'Create Snippet' }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith(snippetInput);
    })

    // --- CHECK DUPLICATE TAGS HANDLING ---
    it('removes duplicate and empty tags', () => {
        const onSubmit = vi.fn();

        render(<SnippetForm
            initialValues={snippetInput}
            onSubmit={onSubmit}
            onCancel={vi.fn()} />);

        fireEvent.change(screen.getByLabelText(/^Tags/i), {
            target: { value: 'date, helper, date, , helper, ' }
        });

        fireEvent.click(screen.getByRole('button', { name: 'Create Snippet' }));

        expect(onSubmit).toHaveBeenCalledWith({
            ...snippetInput,
            tags: ['date', 'helper']
        });
    })

    // --- CHECK SOURCE CODE WHITE SPACE PRESERVATION ---
    it('preserves source code whitespace', () => {
        const onSubmit = vi.fn();

        const code = '  function greet() {\n    return "Hello"\n}\n';

        render(<SnippetForm
            initialValues={snippetInput}
            onSubmit={onSubmit}
            onCancel={vi.fn()} />);

        fireEvent.change(screen.getByLabelText(/^Code/i), { target: { value: code } });
        fireEvent.click(screen.getByRole('button', { name: 'Create Snippet' }));

        expect(onSubmit).toHaveBeenCalledWith({
            ...snippetInput,
            code
        });
    })

    // 
    it('populates existing values when editing', () => {
        const {container} = render(
            <SnippetForm
                initialValues={snippetInput}
                submitLabel="Save changes"
                onSubmit={vi.fn()}
                onCancel={vi.fn()}
            />
        );

        const formFields = getFormFields(container);

        expect(formFields.title.value).toBe(snippetInput.title);
        expect(formFields.description.value).toBe(snippetInput.description);
        expect(formFields.language.value).toBe(snippetInput.language);
        expect(formFields.category.value).toBe(snippetInput.category);
        expect(formFields.code.value).toBe(snippetInput.code);
        expect(formFields.tags.value).toBe(snippetInput.tags.join(', '));

        expect(screen.getByRole('button', { name: 'Save changes' })).toBeTruthy();
    })

    it('cancels without submitting', () => {
        const onSubmit = vi.fn();
        const onCancel = vi.fn();

        render(<SnippetForm onSubmit={onSubmit} onCancel={onCancel} />);

        fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

        expect(onCancel).toHaveBeenCalledTimes(1);
        expect(onSubmit).not.toHaveBeenCalled();
    })
})
