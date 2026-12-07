import { NavLink, matchPath, useLocation } from "react-router-dom";
import Logo from "./logo.component";
import { useMemo } from "react";

interface Props {
    className?: string
    isOpen?: boolean
    onBackdropClick?: () => void
}

function Sidebar({ className, isOpen = false, onBackdropClick }: Props) {

    const { pathname } = useLocation();

    const activeLink = useMemo(() =>
        pathname === '/snippets/new' ? 'new' :
            (pathname === '/' ||
                matchPath('/snippets/:id/edit', pathname) ||
                matchPath('/snippets/:id', pathname)) ? 'all'
                : 'unknown', [pathname])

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
                <NavLink
                    to='/'
                    end
                    className={`sidebar-link ${activeLink === 'all' ? 'active' : ''}`}>
                    <i className="bi bi-grid"></i>
                    All Snippets
                </NavLink>

                <NavLink
                    to='/snippets/new'
                    end
                    className={`sidebar-link ${activeLink === 'new' ? 'active' : ''}`}>
                    <i className="bi bi-plus-circle"></i>
                    New Snippet
                </NavLink>
            </nav>

            <footer className="sidebar-footer">
                SnipCode v1.0.0
            </footer>
        </aside>
    </>);
}

export default Sidebar;