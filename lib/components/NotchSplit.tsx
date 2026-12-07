import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./NotchSplit.module.css";

// The K mark's notch (brand guide page 15), keyed by the photo edge it sits on. Flipped, it points forward like an arrow
const NOTCH_PATHS = {
    left: "M0 0H50L4 46Q0 50 4 54L50 100H0Z",
    right: "M50 0L4 46Q0 50 4 54L50 100Z",
};

const FLIPPED_NOTCH_PATHS = {
    left: "M0 0L46 46Q50 50 46 54L0 100Z",
    right: "M50 0H0L46 46Q50 50 46 54L0 100H50Z",
};

type NotchSplitImageProps = ComponentProps<"div"> & {
    position?: "left" | "right";
    flip?: boolean;
};

export function NotchSplit({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.split, className)} {...props} />;
}

function NotchSplitContents({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.contents, className)} {...props} />;
}

function NotchSplitImage({
    position = "right",
    flip = false,
    className,
    children,
    ...props
}: NotchSplitImageProps) {
    const isOnLeft = position === "left";
    const notchEdge = isOnLeft ? "right" : "left";
    const notchPaths = flip ? FLIPPED_NOTCH_PATHS : NOTCH_PATHS;

    return (
        <div
            className={clsx(
                styles.image,
                isOnLeft && styles.imageOnLeft,
                className,
            )}
            {...props}
        >
            {children}
            <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 50 100"
                preserveAspectRatio="none"
                className={styles.notch}
            >
                <path d={notchPaths[notchEdge]} />
            </svg>
        </div>
    );
}

NotchSplit.Contents = NotchSplitContents;
NotchSplit.Image = NotchSplitImage;
