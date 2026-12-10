import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./InputGroup.module.css";

export function InputGroup({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.group, className)} {...props} />;
}

function InputGroupText({ className, ...props }: ComponentProps<"span">) {
    return <span className={clsx(styles.text, className)} {...props} />;
}

InputGroup.Text = InputGroupText;
