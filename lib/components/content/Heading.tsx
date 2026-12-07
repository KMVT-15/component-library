import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Heading.module.css";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingSize = "display" | "h1" | "h2" | "h3";

type HeadingProps = ComponentProps<"h2"> & {
    level?: HeadingLevel;
    size?: HeadingSize;
};

// The brand has three heading sizes, so h4 to h6 share the h3 style
const DEFAULT_SIZES: Record<HeadingLevel, HeadingSize> = {
    1: "h1",
    2: "h2",
    3: "h3",
    4: "h3",
    5: "h3",
    6: "h3",
};

export function Heading({
    level = 2,
    size = DEFAULT_SIZES[level],
    className,
    ...props
}: HeadingProps) {
    const HeadingTag = `h${level}` as const;

    return (
        <HeadingTag
            className={clsx(styles.heading, styles[size], className)}
            {...props}
        />
    );
}
