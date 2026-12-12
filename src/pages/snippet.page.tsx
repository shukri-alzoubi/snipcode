import { Link, useNavigate, useParams } from 'react-router-dom'
import useSnippets from '../hooks/useSnippets';
import EmptyState from '../components/feedback/emptyState.component';
import { useState } from 'react';
import ConfirmModal from '../components/modals/confirmModal.component';
import useClipboard from '../hooks/useClipboard';

function SnippetPage() {
    const navigate = useNavigate();
    const { id } = useParams()
    const { status, copy } = useClipboard();

    const {
        getSnippet,
        deleteSnippet,
    } = useSnippets();

    const snippet = id ? getSnippet(id) : undefined;

    const [showDeleteModal, setShowDeleteModal] = useState(false);

    function handleDelete() {
        if (!snippet) return;
        deleteSnippet(snippet.id);
        navigate('/', { replace: true });
    }

    if (!snippet) {
        return (<EmptyState
            icon='bi-file-earmark-x'
            title='Snippet not found'
            description='The requested snippet does not exist'
        >
            <Link to='/' className='btn btn-primary'>
                Back to snippets
            </Link>
        </EmptyState>)
    }

    return (<section className='snippet-page'>
        <Link to="/" className='snippet-editor-back'>
            <i className="bi bi-arrow-left" aria-hidden="true"></i>
            Back to snippets
        </Link>

        <header className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className='min-w-0'>
                <h1 className='wrap-break-word'>{snippet.title}</h1>
                <p className='text-muted mt-1'>Snippet details</p>
            </div>

            <div className="flex items-center flex-wrap gap-2 shrink-0">
                <Link
                    to={`/snippets/${snippet.id}/edit`}
                    className="btn btn-primary"
                >
                    <i className="bi bi-pencil" aria-hidden="true"></i>
                    Edit
                </Link>

                <button
                    type="button"
                    className="btn btn-error"
                    onClick={() => setShowDeleteModal(true)}
                >
                    <i className="bi bi-trash" aria-hidden="true"></i>
                    Delete
                </button>
            </div>
        </header>

        <div className="card snippet-details">
            <div className="snippet-card-meta">
                <span className="badge badge-primary">
                    {snippet.language}
                </span>
                <span className="badge badge-secondary">
                    {snippet.category}
                </span>
            </div>

            {snippet.description.trim() && (<div className='snippet-section'>
                <h3>Description</h3>
                <p className="snippet-description">{snippet.description}</p>
            </div>)}

            <div className="snippet-section">
                <div className="snippet-section-header">
                    <h3>Source code</h3>

                    <button
                        type="button"
                        className={`btn btn-body btn-sm btn-copy ${status}`}
                        onClick={() => copy(snippet.code)}
                        aria-live="polite"
                    >
                        <i
                            className={`bi ${status === 'copied'
                                ? 'bi-check-lg'
                                : status === 'error'
                                    ? 'bi-exclamation-circle'
                                    : 'bi-copy'
                                }`}
                            aria-hidden="true"
                        />

                        {status === 'copied'
                            ? 'Copied!'
                            : status === 'error'
                                ? 'Failed'
                                : 'Copy code'}
                    </button>
                </div>

                <pre className="snippet-code">
                    <code>{snippet.code}</code>
                </pre>
            </div>

            <div className="snippet-section">
                <h3>Tags</h3>

                <div className="snippet-card-tags">
                    {snippet.tags.map((tag, index) =>
                    (<span key={`${tag}-${index}`} className='badge badge-body'>
                        #{tag}
                    </span>))}
                </div>
            </div>

            <footer className='snippet-timestamps'>
                <div>
                    <small>Created at</small>
                    <p>{new Date(snippet.createdAt).toLocaleString()}</p>
                </div>

                <div>
                    <small>Last updated</small>
                    <p>{new Date(snippet.updatedAt).toLocaleString()}</p>
                </div>
            </footer>
        </div>

        <ConfirmModal
            open={showDeleteModal}
            title="Delete snippet?"
            description={`Are you sure you want to delete "${snippet.title}"? This action cannot be undone.`}
            confirmLabel="Delete snippet"
            onConfirm={handleDelete}
            onCancel={() => setShowDeleteModal(false)}
        />
    </section>)
}

export default SnippetPage;