import clsx from "clsx";
import type { ComponentProps } from "react";
import type { Tone } from "./tone";
import styles from "./Badge.module.css";

type BadgeProps = ComponentProps<"span"> & {
    tone?: Tone;
};

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
    return (
        <span
            className={clsx(styles.badge, styles[tone], className)}
            {...props}
        />
    );
}
