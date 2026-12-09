import { Link } from 'react-router-dom'
import EmptyState from '../components/feedback/emptyState.component'
import SnippetCard from '../components/snippets/snippetCard.component'
import useSnippets from '../hooks/useSnippets'

export default function HomePage() {

    const {snippets} = useSnippets();

    return (<div className='flex flex-col gap-3'>
        <header className='flex justify-between align-center'>
            <div>
                <h3>All Snippets</h3>
                <p>Manage your personal code collection</p>
            </div>

            <div>
                <button className="btn btn-primary">
                    <i className="bi bi-plus-lg"></i>
                    New snippet
                </button>
            </div>
        </header>

        <section className="snippet-list space-y-4">
            <p className="snippets-count">{snippets.length} snippets</p>

            {snippets.length === 0 ?
                <EmptyState
                    title='No snippets yet'
                    description='Create your first snippet to start building your code collection.'
                >
                    <Link to="/snippets/new" className="btn btn-primary">
                        <i className="bi bi-plus-lg" aria-hidden="true" />
                        Create snippet
                    </Link>
                </EmptyState> :
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {snippets.map((snippet) =>
                        <SnippetCard
                            key={snippet.id}
                            snippet={snippet}
                        />)}
                </div>
            }
        </section>
    </div>)
}