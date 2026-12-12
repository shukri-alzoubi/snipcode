import { Link } from 'react-router-dom'
import EmptyState from '../components/feedback/emptyState.component'
import SnippetCard from '../components/snippets/snippetCard.component'
import useSnippets from '../hooks/useSnippets'
import { useState } from 'react';

export default function HomePage() {

    const { snippets } = useSnippets();

    const [search, setSearch] = useState('');
    const [language, setLanguage] = useState('');
    const [category, setCategory] = useState('');
    const [sort, setSort] = useState('');

    const languages = [
        ...new Set(snippets.map((snippet) => snippet.language))
    ].sort();

    const categories = [
        ...new Set(snippets.map((snippet) => snippet.category))
    ].sort();

    const query = search.trim().toLowerCase();
    const filteredSnippets = snippets.filter((snippet) => {
        const matchesSearch =
            snippet.title.toLowerCase().includes(query) ||
            snippet.description.toLowerCase().includes(query) ||
            snippet.code.toLowerCase().includes(query) ||
            snippet.tags.some((tag) => tag.toLowerCase().includes(query));


        const matchesLanguage = !language || snippet.language === language;

        const matchesCategory = !category || snippet.category === category;

        return matchesSearch && matchesLanguage && matchesCategory;
    })

    const sortedSnippets = filteredSnippets.sort((a, b) => {
        switch (sort) {
            case 'oldest':
                return a.createdAt - b.createdAt;
            case 'updated':
                return b.updatedAt - a.updatedAt;
            case 'az':
                return a.title.localeCompare(b.title);
            case 'za':
                return b.title.localeCompare(a.title);
            default:
                return b.createdAt - a.createdAt;
        }
    })

    function resetFilters() {
        setSearch('');
        setLanguage('');
        setCategory('');
        setSort('newest');
    }

    const hasActiveFilters = Boolean(query || language || category);

    const canReset = hasActiveFilters || sort !== 'newest'

    return (<div className='flex flex-col gap-3'>
        <header className='flex justify-between align-center'>
            <div>
                <h3>All Snippets</h3>
                <p>Manage your personal code collection</p>
            </div>

            <div>
                <Link to="/snippets/new" className="btn btn-primary">
                    <i className="bi bi-plus-lg"></i>
                    New snippet
                </Link>
            </div>
        </header>

        <div className="snippet-search">
            <i className="bi bi-search snippet-search-icon" aria-hidden="true"></i>

            <input
                type="search"
                className="input"
                placeholder="Search snippets..."
                aria-label='Search snippets'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {search && <button
                className='snippet-search-clear'
                aria-label='Clear Search'
                onClick={() => setSearch('')}
            >
                <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>}
        </div>

        <div className="snippet-filters">
            <select
                className='select'
                aria-label='Filter by language'
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
            >
                <option value="">Language</option>
                {languages.map((lang) => <option key={lang} value={lang}>{lang}</option>)}
            </select>

            <select
                className='select'
                aria-label='Filter by category'
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="">Category</option>
                {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
            </select>

            <select
                className="select"
                aria-label="Sort snippets"
                value={sort}
                onChange={e => setSort(e.target.value)}
            >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="updated">Recently updated</option>
                <option value="az">Title A–Z</option>
                <option value="za">Title Z–A</option>
            </select>

            <button
                type="button"
                className="btn btn-body whitespace-nowrap"
                onClick={resetFilters}
                disabled={!canReset}
            >
                <i className="bi bi-arrow-counterclockwise" aria-hidden="true" />
                Reset
            </button>
        </div>

        <section className="snippet-list space-y-4">
            <small aria-live="polite" className='block mb-3'>
                {hasActiveFilters
                    ? `${sortedSnippets.length} of ${snippets.length} snippets`
                    : `${snippets.length} ${snippets.length === 1
                        ? 'snippet'
                        : 'snippets'}`}
            </small>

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
                sortedSnippets.length === 0 ? (
                    <EmptyState
                        icon="bi-search"
                        title="No results found"
                        description="Try changing your search or filter criteria."
                    >
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={resetFilters}
                        >
                            <i
                                className="bi bi-arrow-counterclockwise"
                                aria-hidden="true"
                            />
                            Reset filters
                        </button>
                    </EmptyState>
                ) :
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                        {filteredSnippets.map((snippet) =>
                            <SnippetCard
                                key={snippet.id}
                                snippet={snippet}
                            />)}
                    </div>
            }
        </section>
    </div>)
}