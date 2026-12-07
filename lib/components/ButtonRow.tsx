import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./ButtonRow.module.css";

export function ButtonRow({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.buttonRow, className)} {...props} />;
}
