import { useState, type SubmitEvent } from "react";
import type { SnippetInput } from "../../models/snippet.model";

interface Props {
    initialValues?: SnippetInput
    onSubmit: (snippet: SnippetInput) => void
    onCancel: () => void
    submitLabel?: string
    className?: string
}

function SnippetForm({
    initialValues,
    onSubmit,
    onCancel,
    submitLabel = 'Create Snippet',
    className = '',
}: Props) {

    const [form, setForm] = useState<SnippetInput>(
        initialValues ?? {
            title: '',
            description: '',
            language: '',
            category: '',
            code: '',
            tags: [],
        }
    )

    const [errors, setErrors] = useState<
        Partial<Record<keyof SnippetInput, string>>
    >({})

    const [tagsInput, setTagsInput] = useState(
        initialValues?.tags.join(', ') ?? ''
    )

    function updateField(
        field: keyof Omit<SnippetInput, 'tags'>,
        value: string
    ) {
        setForm(prev => ({
            ...prev,
            [field]: value
        }))

        setErrors(prev => ({
            ...prev,
            [field]: undefined
        }))
    }

    function validate() {
        const newErrors: typeof errors = {}

        if (!form.title.trim()) {
            newErrors.title = 'Title is required.'
        }

        if (!form.language.trim()) {
            newErrors.language = 'Language is required.'
        }

        if (!form.category.trim()) {
            newErrors.category = 'Category is required.'
        }

        if (!form.code.trim()) {
            newErrors.code = 'Code is required.'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!validate()) return;

        const tags = [...new Set(
            tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
        )]

        onSubmit({
            ...form,
            title: form.title.trim(),
            description: form.description.trim(),
            language: form.language.trim(),
            category: form.language.trim(),
            tags,
        })
    }


    return (<form
        className={`card form snippet-form ${className}`}
        onSubmit={handleSubmit}
        noValidate>
        <h2>Snippet Information</h2>

        <div className="form-group">
            <label htmlFor="title" className="label">Title *</label>

            <input
                id="input"
                type="text"
                className={`input ${errors.title ? 'is-invalid' : ''}`}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'title-error' : undefined}
                placeholder="Enter snippet title"
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                required
            />

            {errors.title && (
                <small id="title-error" className="form-error" role="alert">
                    {errors.title}
                </small>
            )}
        </div>

        <div className="form-group">
            <label htmlFor="description" className="label">Description</label>

            <textarea
                id="description"
                className="textarea"
                placeholder="Describe your snippet"
                rows={3}
                value={form.description}
                onChange={(e) => updateField('description', e.target.value)}
            />
        </div>

        <div className="snippet-form-row">
            <div className="form-group">
                <label htmlFor="language" className="label">
                    Language *
                </label>

                <input
                    id="language"
                    type="text"
                    className={`input ${errors.language ? 'is-invalid' : ''}`}
                    aria-invalid={Boolean(errors.language)}
                    aria-describedby={errors.language ? 'language-error' : undefined}
                    placeholder="e.g. JavaScript"
                    value={form.language}
                    onChange={(e) => updateField('language', e.target.value)}
                    required
                />

                {errors.language && (
                    <small id="language-error" className="form-error" role="alert">
                        {errors.language}
                    </small>
                )}
            </div>

            <div className="form-group">
                <label htmlFor="category" className="label">
                    Category *
                </label>

                <input
                    id="category"
                    type="text"
                    className={`input ${errors.category ? 'is-invalid' : ''}`}
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={errors.category ? 'category-error' : undefined}
                    placeholder="e.g. Utilities"
                    value={form.category}
                    onChange={(e) => updateField('category', e.target.value)}
                    required
                />

                {errors.category && (
                    <small id="category-error" className="form-error" role="alert">
                        {errors.category}
                    </small>
                )}
            </div>
        </div>

        <div className="form-group">
            <label htmlFor="code" className="label">
                Code *
            </label>

            <textarea
                id="code"
                className={`input snippet-form-code ${errors.code ? 'is-invalid' : ''}`}
                aria-invalid={Boolean(errors.code)}
                aria-describedby={errors.code ? 'code-error' : undefined}
                placeholder="Paste your code here..."
                value={form.code}
                onChange={e => updateField('code', e.target.value)}
                spellCheck={false}
                required
            />

            {errors.code && (
                <small id="code-error" className="form-error" role="alert">
                    {errors.code}
                </small>
            )}
        </div>

        <div className="form-group">
            <label htmlFor="tags" className="label">
                Tags
            </label>

            <input
                id="tags"
                type="text"
                className="input"
                placeholder="react, javascript, helper"
                value={tagsInput}
                onChange={e => setTagsInput(e.target.value)}
                aria-describedby="tags-help"
            />

            <small id="tags-help">
                Separate tags using commas.
            </small>
        </div>

        <div className="form-actions snippet-form-actions">
            <button
                type="button"
                className="btn btn-body"
                onClick={onCancel}
            >
                Cancel
            </button>

            <button
                type="submit"
                className="btn btn-primary"
            >
                <i className="bi bi-check-lg" aria-hidden="true" />
                {submitLabel}
            </button>
        </div>

    </form>);
}

export default SnippetForm;