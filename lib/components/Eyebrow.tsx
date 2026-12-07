import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Eyebrow.module.css";

export function Eyebrow({ className, ...props }: ComponentProps<"p">) {
    return <p className={clsx(styles.eyebrow, className)} {...props} />;
}
