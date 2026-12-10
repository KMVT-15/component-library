import clsx from "clsx";
import type { ComponentProps } from "react";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

type HeaderLinkProps = ComponentProps<"a"> & {
    current?: boolean;
};

export function Header({
    "aria-label": ariaLabel = "Main",
    className,
    ...props
}: ComponentProps<"nav">) {
    return (
        <header className={styles.header}>
            <nav
                aria-label={ariaLabel}
                className={clsx(styles.bar, className)}
                {...props}
            />
        </header>
    );
}

function HeaderLogo({
    href = "/",
    "aria-label": ariaLabel = "KMVT 15 home",
    className,
    ...props
}: ComponentProps<"a">) {
    return (
        <a
            href={href}
            aria-label={ariaLabel}
            className={clsx(styles.logo, className)}
            {...props}
        >
            <Logo aria-hidden="true" className={styles.logoArt} />
        </a>
    );
}

function HeaderLink({ current = false, className, ...props }: HeaderLinkProps) {
    return (
        <a
            aria-current={current ? "page" : undefined}
            className={clsx(styles.link, className)}
            {...props}
        />
    );
}

Header.Logo = HeaderLogo;
Header.Link = HeaderLink;
