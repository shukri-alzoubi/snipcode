import type { ReactNode } from "react";

interface Props {
    icon?:string
    title: string
    description:string
    children?:ReactNode
    className?:string
}

function EmptyState({
    icon = 'bi-folder2-open',
    title,
    description,
    children,
    className
} : Props) {
    return ( <div className={`card empty-state ${className}`}>
        <div className="empty-state-icon">
            <i className={`bi ${icon}`} aria-hidden="true"></i>
        </div>

        <h3>{title}</h3>

        <p>{description}</p>

        {children}
    </div> );
}

export default EmptyState;