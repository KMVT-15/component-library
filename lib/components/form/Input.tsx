import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Input.module.css";

// These have no text box, so they follow the section instead of being white
const UNBOXED_TYPES = ["file", "range", "color"];

export function Input({
    type = "text",
    className,
    ...props
}: ComponentProps<"input">) {
    const isBoxed = !UNBOXED_TYPES.includes(type);

    return (
        <input
            type={type}
            data-theme={isBoxed ? "white" : undefined}
            className={clsx(styles.control, isBoxed && styles.box, className)}
            {...props}
        />
    );
}

export function Textarea({
    rows = 5,
    className,
    ...props
}: ComponentProps<"textarea">) {
    return (
        <textarea
            rows={rows}
            data-theme="white"
            className={clsx(styles.control, styles.box, className)}
            {...props}
        />
    );
}

export function Select({ className, ...props }: ComponentProps<"select">) {
    return (
        <select
            data-theme="white"
            className={clsx(styles.control, styles.box, className)}
            {...props}
        />
    );
}
