import { Link } from "react-router-dom";
import type { Snippet } from "../../models/snippet.model";
import useClipboard from "../../hooks/useClipboard";

interface Props {
    snippet: Snippet
    className?: string
}

function SnippetCard({
    snippet,
    className,
}: Props) {

    const {status, copy} = useClipboard();

    return (<article className={`card snippet-card ${className}`}>
        <div className="snippet-card-meta">
            <span className="badge badge-primary">{snippet.language}</span>
            <span className="badge badge-secondary">{snippet.category}</span>
        </div>

        <h3>{snippet.title}</h3>

        {snippet.description.trim() && (
            <p className="snippet-card-description">
                {snippet.description}
            </p>
        )}

        <pre className="snippet-card-code">
            <code>{snippet.code}</code>
        </pre>

        {snippet.tags.length > 0 && (
            <div className="snippet-card-tags">
                {snippet.tags.map((tag, index) => (
                    <span
                        key={`${tag}-${index}`}
                        className="badge badge-body"
                    >
                        #{tag}
                    </span>
                ))}
            </div>
        )}

        <footer className="snippet-card-footer">
            <small>
                <i className="bi bi-clock" aria-hidden="true" />
                {' '}
                {new Date(snippet.updatedAt).toLocaleDateString()}
            </small>

            <div className="snippet-card-actions">
                <button 
                type="button"
                className={`btn btn-body btn-copy ${status}`}
                onClick={() => copy(snippet.code)}
                >
                    <i className={`bi ${
                        status === 'copied' ? 'bi-check-lg'
                        :status === 'error' ? 'bi-exclamation-circle'
                        : 'bi-copy'
                    }`}></i>

                    {status === 'copied' ? 'Copied!' : status === 'error' ? 'Failed' : 'Copy'}
                </button>
            </div>

            <Link
                to={`/snippets/${snippet.id}`}
                className="btn btn-primary"
            >
                Details
                <i className="bi bi-arrow-right" aria-hidden="true" />
            </Link>
        </footer>
    </article>);
}

export default SnippetCard;