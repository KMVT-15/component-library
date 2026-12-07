import clsx from "clsx";
import type { ComponentProps } from "react";
import type { Theme } from "../theme";
import styles from "./NotchCard.module.css";

// The K mark's notch (brand guide page 15); flipped, it points forward like an arrow
const NOTCH_PATH = "M50 0L4 46Q0 50 4 54L50 100Z";
const FLIPPED_NOTCH_PATH = "M50 0H0L46 46Q50 50 46 54L0 100H50Z";

type NotchCardProps = ComponentProps<"div"> & {
    theme?: Theme;
};

type NotchCardImageProps = ComponentProps<"div"> & {
    tint?: "purple" | "blue";
    flip?: boolean;
};

export function NotchCard({
    theme = "purple",
    className,
    ...props
}: NotchCardProps) {
    return (
        <div
            data-theme={theme}
            className={clsx(styles.card, className)}
            {...props}
        />
    );
}

function NotchCardImage({
    tint,
    flip,
    className,
    children,
    ...props
}: NotchCardImageProps) {
    return (
        <div
            className={clsx(styles.image, tint && styles.tinted, className)}
            {...props}
        >
            {children}
            {tint && (
                <div
                    aria-hidden="true"
                    className={clsx(styles.tint, styles[tint])}
                />
            )}
            <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 50 100"
                preserveAspectRatio="none"
                className={styles.notch}
            >
                <path d={flip ? FLIPPED_NOTCH_PATH : NOTCH_PATH} />
            </svg>
        </div>
    );
}

function NotchCardContents({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.contents, className)} {...props} />;
}

NotchCard.Image = NotchCardImage;
NotchCard.Contents = NotchCardContents;
