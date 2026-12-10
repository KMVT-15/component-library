import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Button.module.css";

type ButtonLook = {
    variant?: "primary" | "secondary" | "danger" | "text";
    size?: "medium" | "small";
};

type ButtonProps = ButtonLook &
    (
        | (ComponentProps<"button"> & { href?: undefined })
        | (ComponentProps<"a"> & { href: string })
    );

export function Button({
    variant = "primary",
    size = "medium",
    className,
    ...props
}: ButtonProps) {
    const classes = clsx(
        styles.button,
        styles[size],
        styles[variant],
        className,
    );

    if (props.href !== undefined) {
        return <a className={classes} {...props} />;
    }

    return <button type="button" className={classes} {...props} />;
}
