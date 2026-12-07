import clsx from "clsx";
import type { ComponentProps } from "react";
import type { CommonProps } from "../common";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ComponentProps<"button"> &
    CommonProps & {
        variant?: ButtonVariant;
    };

type ButtonLinkProps = ComponentProps<"a"> &
    CommonProps & {
        variant?: ButtonVariant;
    };

export function Button({
    theme = "purple",
    variant = "primary",
    className,
    ...props
}: ButtonProps) {
    return (
        <button
            data-theme={theme}
            className={clsx(styles.button, styles[variant], className)}
            {...props}
        />
    );
}

export function ButtonLink({
    theme = "purple",
    variant = "primary",
    className,
    ...props
}: ButtonLinkProps) {
    return (
        <a
            data-theme={theme}
            className={clsx(styles.button, styles[variant], className)}
            {...props}
        />
    );
}
