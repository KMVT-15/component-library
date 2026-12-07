import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Quote.module.css";

export function Quote({ className, ...props }: ComponentProps<"blockquote">) {
    return <blockquote className={clsx(styles.quote, className)} {...props} />;
}
