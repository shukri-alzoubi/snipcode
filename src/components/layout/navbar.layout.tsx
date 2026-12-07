import { useMemo } from "react";
import { matchPath, useLocation } from "react-router-dom";

interface Props {
    className?: string
    onToggleSidebar?: () => void;
}

function Navbar({ className, onToggleSidebar }: Props) {
    const { pathname } = useLocation();

    const activeLinkTitle = useMemo(() => {
        if (pathname === '/') return 'All Snippets';
        if (pathname === '/snippets/new') return 'New Snippet';
        if (matchPath('/snippets/:id/edit', pathname)) return 'Edit Snippet';
        if (matchPath('/snippets/:id', pathname)) return 'Snippet Details';

        return 'Page Not Found'
    }, [pathname])

    return (<header className={`navbar ${className}`}>
        <div className="navbar-start">
            <button
                className="navbar-toggle"
                type="button"
                aria-label="Toggle sidebar"
                onClick={onToggleSidebar}>
                <i className="bi bi-list"></i>
            </button>

            <span className="navbar-title">
                {activeLinkTitle}
            </span>
        </div>

        <div className="navbar-end">
            <button className="navbar-button" type="button" aria-label="Toggle theme">
                <i className="bi bi-moon" aria-hidden="true"></i>
            </button>
        </div>
    </header>);
}

export default Navbar;