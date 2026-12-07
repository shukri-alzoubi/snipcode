import Logo from "./logo.component";

interface Props {
    className?: string
    isOpen?: boolean
    onBackdropClick?: () => void
}



function Sidebar({ className, isOpen = false, onBackdropClick }: Props) {
    return (<>
        {isOpen && (
            <div
                className="sidebar-backdrop"
                onClick={onBackdropClick}
                aria-hidden="true"
            />
        )}
        <aside className={`sidebar ${isOpen ? 'open' : ''} ${className}`}>
            <Logo />

            <nav className="sidebar-nav">
                <small>Workspace</small>
                <a href="/" className="sidebar-link active">
                    <i className="bi bi-grid"></i>
                    All Snippets
                </a>

                <a href="/snippets/new" className="sidebar-link">
                    <i className="bi bi-plus-circle"></i>
                    New Snippet
                </a>
            </nav>

            <footer className="sidebar-footer">
                SnipCode v1.0.0
            </footer>
        </aside>
    </>);
}

export default Sidebar;