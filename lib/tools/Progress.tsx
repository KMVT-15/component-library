import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Progress.module.css";

export function Progress({ className, ...props }: ComponentProps<"progress">) {
    return <progress className={clsx(styles.progress, className)} {...props} />;
}
