import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Row.module.css";

export function Row({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.row, className)} {...props} />;
}
