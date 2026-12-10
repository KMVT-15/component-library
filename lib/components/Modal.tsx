"use client";

import clsx from "clsx";
import {
    useEffect,
    useId,
    useRef,
    type ComponentProps,
    type ReactEventHandler,
    type ReactNode,
} from "react";
import { Heading } from "./content/Heading";
import styles from "./Modal.module.css";

type ModalProps = Omit<ComponentProps<"dialog">, "open" | "onClose"> & {
    open: boolean;
    onClose: ReactEventHandler<HTMLDialogElement>;
    heading: ReactNode;
};

export function Modal({
    open,
    heading,
    className,
    children,
    ...props
}: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const headingId = useId();

    // showModal() is what makes it modal: the page behind goes inert and Escape closes it
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) {
            return;
        }
        if (open && !dialog.open) {
            dialog.showModal();
        }
        if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            data-theme="white"
            aria-labelledby={headingId}
            className={clsx(styles.modal, className)}
            {...props}
        >
            <Heading id={headingId} level={2} size="h3">
                {heading}
            </Heading>
            {children}
        </dialog>
    );
}
