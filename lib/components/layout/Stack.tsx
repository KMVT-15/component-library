import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Stack.module.css";

export function Stack({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.stack, className)} {...props} />;
}
