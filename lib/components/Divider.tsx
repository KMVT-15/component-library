import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Divider.module.css";

export function Divider({ className, ...props }: ComponentProps<"hr">) {
    return <hr className={clsx(styles.divider, className)} {...props} />;
}
