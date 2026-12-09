"use client";

import clsx from "clsx";
import {
    createContext,
    use,
    useEffect,
    useId,
    useRef,
    useState,
    type ComponentProps,
    type Dispatch,
    type FocusEvent,
    type KeyboardEvent,
    type PointerEvent as ReactPointerEvent,
    type ReactNode,
    type RefObject,
    type SetStateAction,
} from "react";
import styles from "./Nav.module.css";

const DESKTOP_QUERY = "(min-width: 768px)";

// A short delay before closing lets the pointer cross the gap to the panel
const HOVER_CLOSE_DELAY_MS = 150;

type NavDropdownProps = {
    label: ReactNode;
    current?: boolean;
    className?: string;
    children: ReactNode;
};

type OpenDropdown = {
    openDropdownId: string | null;
    setOpenDropdownId: Dispatch<SetStateAction<string | null>>;
};

// Only one dropdown is open at a time, so Nav.Items tracks which one it is
const OpenDropdownContext = createContext<OpenDropdown | null>(null);

export function NavItems({ className, ...props }: ComponentProps<"ul">) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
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
            <OpenDropdownContext value={{ openDropdownId, setOpenDropdownId }}>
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
            </OpenDropdownContext>
        </div>
    );
}

export function NavDropdown({
    label,
    current = false,
    className,
    children,
}: NavDropdownProps) {
    const { openDropdownId, setOpenDropdownId } = useOpenDropdown();
    const dropdownRef = useRef<HTMLLIElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const closeTimer = useRef<number | undefined>(undefined);
    const lastPointerType = useRef<string | null>(null);
    const panelId = useId();
    const isOpen = openDropdownId === panelId;

    const open = () => setOpenDropdownId(panelId);

    // Leaves another dropdown alone if it opened in the meantime
    const close = () =>
        setOpenDropdownId((openId) => (openId === panelId ? null : openId));

    useOutsidePress(dropdownRef, isOpen, close);
    useEffect(() => () => window.clearTimeout(closeTimer.current), []);

    const handlePointerEnter = (event: ReactPointerEvent) => {
        if (!isMouseOnDesktop(event)) {
            return;
        }
        window.clearTimeout(closeTimer.current);
        open();
    };

    const handlePointerLeave = (event: ReactPointerEvent) => {
        if (!isMouseOnDesktop(event)) {
            return;
        }
        closeTimer.current = window.setTimeout(close, HOVER_CLOSE_DELAY_MS);
    };

    // A mouse click on a dropdown that hovering already opened keeps it open
    const handleClick = () => {
        const wasOpenedByHover =
            lastPointerType.current === "mouse" && isDesktop();
        lastPointerType.current = null;
        if (wasOpenedByHover || !isOpen) {
            open();
            return;
        }
        close();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key !== "Escape" || !isOpen) {
            return;
        }
        event.stopPropagation();
        close();
        buttonRef.current?.focus();
    };

    const handleBlur = (event: FocusEvent<HTMLLIElement>) => {
        const isFocusStillInside = event.currentTarget.contains(
            event.relatedTarget,
        );
        if (isFocusStillInside) {
            return;
        }
        close();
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

function useOpenDropdown() {
    const openDropdown = use(OpenDropdownContext);
    if (!openDropdown) {
        throw new Error("Nav.Dropdown must be inside Nav.Items");
    }
    return openDropdown;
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
