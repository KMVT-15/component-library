import clsx from "clsx";
import type { ComponentProps } from "react";
import type { Theme } from "../theme";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ComponentProps<"button"> & {
    theme?: Theme;
    variant?: ButtonVariant;
};

type ButtonLinkProps = ComponentProps<"a"> & {
    theme?: Theme;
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
