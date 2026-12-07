import clsx from "clsx";
import type { ComponentProps } from "react";
import type { CommonProps } from "../common";
import styles from "./Button.module.css";

type ButtonProps = ComponentProps<"button"> & CommonProps;

export function Button({ theme, className, ...props }: ButtonProps) {
    return (
        <button
            data-theme={theme}
            className={clsx(styles.button, className)}
            {...props}
        />
    );
}
