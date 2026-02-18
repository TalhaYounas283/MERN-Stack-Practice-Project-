import { Link } from "react-router-dom";
import type { NavigationProps } from "../../Interface/Interface";
import { baseStyles, variants } from "../../Interface/Interface";


export function Navigation({ to, label, variant = "primary" }: NavigationProps) {
    return (
        <>
        <Link key={to} to={to} className={`${baseStyles} ${variants[variant]}`}>
            {label}
        </Link>
        </>
    );
}