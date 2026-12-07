"use client";

import clsx from "clsx";
import {
    useEffect,
    useId,
    useRef,
    useState,
    type ComponentProps,
    type FocusEvent,
    type KeyboardEvent,
    type PointerEvent as ReactPointerEvent,
    type ReactNode,
    type RefObject,
} from "react";
import styles from "./Nav.module.css";

const DESKTOP_QUERY = "(min-width: 768px)";

// A short delay before closing lets the pointer cross the gap to the panel
const HOVER_CLOSE_DELAY_MS = 150;

type NavItemProps = ComponentProps<"a"> & {
    current?: boolean;
};

type NavDropdownProps = {
    label: ReactNode;
    current?: boolean;
    className?: string;
    children: ReactNode;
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

function NavItems({ className, ...props }: ComponentProps<"ul">) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const listId = useId();

    useOutsidePress(menuRef, isMenuOpen, () => setIsMenuOpen(false));

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key !== "Escape" || !isMenuOpen) {
            return;
        }
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
    };

    return (
        <div ref={menuRef} onKeyDown={handleKeyDown}>
            <button
                ref={menuButtonRef}
                type="button"
                aria-expanded={isMenuOpen}
                aria-controls={listId}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={styles.menuButton}
            >
                <MenuIcon isOpen={isMenuOpen} />
                Menu
            </button>
            <ul
                id={listId}
                role="list"
                className={clsx(
                    styles.list,
                    isMenuOpen && styles.open,
                    className,
                )}
                {...props}
            />
        </div>
    );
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

function NavDropdown({
    label,
    current = false,
    className,
    children,
}: NavDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLLIElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const closeTimer = useRef<number | undefined>(undefined);
    const lastPointerType = useRef<string | null>(null);
    const panelId = useId();

    useOutsidePress(dropdownRef, isOpen, () => setIsOpen(false));
    useEffect(() => () => window.clearTimeout(closeTimer.current), []);

    const handlePointerEnter = (event: ReactPointerEvent) => {
        if (!isMouseOnDesktop(event)) {
            return;
        }
        window.clearTimeout(closeTimer.current);
        setIsOpen(true);
    };

    const handlePointerLeave = (event: ReactPointerEvent) => {
        if (!isMouseOnDesktop(event)) {
            return;
        }
        closeTimer.current = window.setTimeout(
            () => setIsOpen(false),
            HOVER_CLOSE_DELAY_MS,
        );
    };

    // A mouse click on a dropdown that hovering already opened keeps it open
    const handleClick = () => {
        const wasOpenedByHover =
            lastPointerType.current === "mouse" && isDesktop();
        setIsOpen(wasOpenedByHover || !isOpen);
        lastPointerType.current = null;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key !== "Escape" || !isOpen) {
            return;
        }
        event.stopPropagation();
        setIsOpen(false);
        buttonRef.current?.focus();
    };

    const handleBlur = (event: FocusEvent<HTMLLIElement>) => {
        const isFocusStillInside = event.currentTarget.contains(
            event.relatedTarget,
        );
        if (isFocusStillInside) {
            return;
        }
        setIsOpen(false);
    };

    return (
        <li
            ref={dropdownRef}
            className={clsx(styles.dropdown, className)}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
        >
            <button
                ref={buttonRef}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onPointerDown={(event) => {
                    lastPointerType.current = event.pointerType;
                }}
                onClick={handleClick}
                className={clsx(styles.link, current && styles.current)}
            >
                {label}
                <ChevronIcon />
            </button>
            <ul
                id={panelId}
                role="list"
                hidden={!isOpen}
                className={styles.panel}
            >
                {children}
            </ul>
        </li>
    );
}

function useOutsidePress(
    elementRef: RefObject<HTMLElement | null>,
    isOpen: boolean,
    close: () => void,
) {
    useEffect(() => {
        if (!isOpen) {
            return;
        }

        function handlePointerDown(event: PointerEvent) {
            const isInside = elementRef.current?.contains(event.target as Node);
            if (isInside) {
                return;
            }
            close();
        }

        document.addEventListener("pointerdown", handlePointerDown);
        return () =>
            document.removeEventListener("pointerdown", handlePointerDown);
    }, [elementRef, isOpen, close]);
}

function isDesktop() {
    return window.matchMedia(DESKTOP_QUERY).matches;
}

function isMouseOnDesktop(event: ReactPointerEvent) {
    return event.pointerType === "mouse" && isDesktop();
}

function MenuIcon({ isOpen }: { isOpen: boolean }) {
    const closePath = "M6 6l12 12M18 6 6 18";
    const openPath = "M4 7h16M4 12h16M4 17h16";

    return (
        <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className={styles.menuIcon}
        >
            <path d={isOpen ? closePath : openPath} />
        </svg>
    );
}

function ChevronIcon() {
    return (
        <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.chevron}
        >
            <path d="m4 6 4 4 4-4" />
        </svg>
    );
}

Nav.Logo = NavLogo;
Nav.Items = NavItems;
Nav.Item = NavItem;
Nav.Dropdown = NavDropdown;
