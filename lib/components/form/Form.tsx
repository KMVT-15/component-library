import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Form.module.css";

export function Form({ className, ...props }: ComponentProps<"form">) {
    return <form className={clsx(styles.form, className)} {...props} />;
}
