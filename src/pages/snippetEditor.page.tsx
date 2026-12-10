import { Link, useNavigate, useParams } from 'react-router-dom'
import SnippetForm from '../components/snippets/snippetForm.component';
import useSnippets from '../hooks/useSnippets';
import type { SnippetInput } from '../models/snippet.model';
import EmptyState from '../components/feedback/emptyState.component';

function SnippetEditorPage() {
    const { id } = useParams()
    const navigate = useNavigate()


    const {
        addSnippet,
        getSnippet,
        updateSnippet,
    } = useSnippets();

    const isEditing = Boolean(id);

    const snippet = id ? getSnippet(id) : undefined

    function handleSubmit(input: SnippetInput) {
        if (isEditing && snippet) {
            updateSnippet(snippet.id, input)
        } else {
            addSnippet(input)
        }

        navigate('/')
    }

    function handleCancel() {
        navigate('/');
    }

    if (isEditing && !snippet) {
        return (
            <EmptyState
                icon="bi-file-earmark-x"
                title="Snippet not found"
                description="The snippet you are trying to edit does not exist."
            >
                <Link to="/" className="btn btn-primary">
                    <i className="bi bi-arrow-left" aria-hidden="true" />
                    Back to snippets
                </Link>
            </EmptyState>
        )
    }

    return (<section className="snippet-editor-page">
        <Link to={isEditing ? `/snippets/${id}` : '/'} className='snippet-editor-back'>
            <i className="bi bi-arrow-left" aria-hidden="true"></i>
            Back to snippets
        </Link>

        <header className="snippet-editor-header">
            <h1>
                {isEditing ? 'Edit snippet' : 'Create snippet'}
            </h1>

            <p>
                {isEditing
                    ? 'Update your existing code snippet.'
                    : 'Add a new snippet to your code collection.'}
            </p>
        </header>

        <SnippetForm
            key={snippet?.id ?? 'new'}
            initialValues={snippet}
            submitLabel={isEditing ? 'Save changes' : 'Create snippet'}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
        />
    </section>)
}

export default SnippetEditorPage;