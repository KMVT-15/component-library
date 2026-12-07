import clsx from "clsx";
import type { ComponentProps } from "react";
import { NavDropdown, NavItems } from "./NavMenus";
import styles from "./Nav.module.css";

type NavItemProps = ComponentProps<"a"> & {
    current?: boolean;
};

export function Nav({
    "aria-label": ariaLabel = "Main",
    className,
    children,
    ...props
}: ComponentProps<"nav">) {
    return (
        <nav
            data-theme="white"
            aria-label={ariaLabel}
            className={clsx(styles.nav, className)}
            {...props}
        >
            <div className={styles.bar}>{children}</div>
        </nav>
    );
}

function NavLogo({ className, ...props }: ComponentProps<"a">) {
    return <a className={clsx(styles.logo, className)} {...props} />;
}

function NavItem({
    href,
    current = false,
    className,
    children,
    ...props
}: NavItemProps) {
    const isLink = href !== undefined;

    return (
        <li className={clsx(!isLink && styles.custom, className)}>
            {isLink && (
                <a
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className={styles.link}
                    {...props}
                >
                    {children}
                </a>
            )}
            {!isLink && children}
        </li>
    );
}

Nav.Logo = NavLogo;
Nav.Items = NavItems;
Nav.Item = NavItem;
Nav.Dropdown = NavDropdown;
