interface Props {
    className?: string
    onToggleSidebar?: () => void;
}

function Navbar({ className, onToggleSidebar }: Props) {
    return (<header className={`navbar ${className}`}>
        <div className="navbar-start">
            <button
                className="navbar-toggle"
                type="button"
                aria-label="Toggle sidebar"
                onClick={onToggleSidebar}>
                <i className="bi bi-list"></i>
            </button>

            <span className="navbar-title">Workspace</span>
        </div>

        <div className="navbar-end">
            <button className="navbar-button" type="button" aria-label="Toggle theme">
                <i className="bi bi-moon" aria-hidden="true"></i>
            </button>
        </div>
    </header>);
}

export default Navbar;