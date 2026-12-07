import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Split.module.css";

type SplitProps = ComponentProps<"div"> & {
    ratio?: "1:1" | "3:2" | "1:2";
    align?: "start" | "center";
    reverse?: boolean;
};

const RATIO_CLASSES = {
    "1:1": styles.ratio1to1,
    "3:2": styles.ratio3to2,
    "1:2": styles.ratio1to2,
};

export function Split({
    ratio = "1:1",
    align = "start",
    reverse = false,
    className,
    ...props
}: SplitProps) {
    return (
        <div
            className={clsx(
                styles.split,
                RATIO_CLASSES[ratio],
                styles[align],
                reverse && styles.reverse,
                className,
            )}
            {...props}
        />
    );
}
