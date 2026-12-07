import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Center.module.css";

export function Center({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.center, className)} {...props} />;
}
