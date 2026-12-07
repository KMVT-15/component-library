import clsx from "clsx";
import type { ComponentProps } from "react";
import type { Theme } from "../../theme";
import styles from "./Segment.module.css";

type SegmentProps = ComponentProps<"section"> & {
    theme?: Theme;
};

export function Segment({
    theme = "white",
    className,
    ...props
}: SegmentProps) {
    return (
        <section
            data-theme={theme}
            className={clsx(styles.segment, className)}
            {...props}
        />
    );
}

function SegmentContent({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.content, className)} {...props} />;
}

Segment.Content = SegmentContent;
