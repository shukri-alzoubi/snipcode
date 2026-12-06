interface LogoProps {
    className?: string
}

export default function Logo({ className = '' }: LogoProps) {
    return (
        <div className={`logo ${className}`}>
            <i className="bi bi-code-slash logo-icon" aria-hidden="true" />
            <span className="logo-text">SnipCode</span>
        </div>
    )
}