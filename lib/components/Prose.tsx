import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Prose.module.css";

type ProseProps = ComponentProps<"div"> & {
    align?: "left" | "center" | "right";
};

export function Prose({ align = "left", className, ...props }: ProseProps) {
    return (
        <div
            className={clsx(styles.prose, styles[align], className)}
            {...props}
        />
    );
}
