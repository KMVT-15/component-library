import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Paragraph.module.css";

type ParagraphProps = ComponentProps<"p"> & {
    size?: "body" | "small";
};

export function Paragraph({
    size = "body",
    className,
    ...props
}: ParagraphProps) {
    const isSmall = size === "small";

    return (
        <p
            className={clsx(
                styles.paragraph,
                isSmall && styles.small,
                className,
            )}
            {...props}
        />
    );
}
