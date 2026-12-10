import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Input.module.css";

export function Input({
    type = "text",
    className,
    ...props
}: ComponentProps<"input">) {
    return (
        <input
            type={type}
            className={clsx(styles.control, className)}
            {...props}
        />
    );
}

export function Textarea({
    rows = 4,
    className,
    ...props
}: ComponentProps<"textarea">) {
    return (
        <textarea
            rows={rows}
            className={clsx(styles.control, className)}
            {...props}
        />
    );
}

export function Select({ className, ...props }: ComponentProps<"select">) {
    return <select className={clsx(styles.control, className)} {...props} />;
}
