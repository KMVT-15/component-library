import clsx from "clsx";
import type { ComponentProps } from "react";
import { Heading } from "./content/Heading";
import styles from "./Card.module.css";

type CardProps = ComponentProps<"li"> & {
    color?: "gray" | "white";
};

type CardImageProps = ComponentProps<"div"> & {
    ratio?: "16:9" | "4:3" | "1:1" | "4:5";
};

type CardTitleProps = ComponentProps<typeof Heading> & {
    href?: string;
};

const RATIO_CLASSES = {
    "16:9": styles.ratio16x9,
    "4:3": styles.ratio4x3,
    "1:1": styles.ratio1x1,
    "4:5": styles.ratio4x5,
};

export function Card({ color = "gray", className, ...props }: CardProps) {
    return (
        <li
            className={clsx(styles.card, styles[color], className)}
            {...props}
        />
    );
}

function CardImage({ ratio = "16:9", className, ...props }: CardImageProps) {
    return (
        <div
            className={clsx(styles.image, RATIO_CLASSES[ratio], className)}
            {...props}
        />
    );
}

function CardBody({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-theme="white"
            className={clsx(styles.body, className)}
            {...props}
        />
    );
}

function CardTitle({ href, level = 3, children, ...props }: CardTitleProps) {
    const isLink = href !== undefined;

    return (
        <Heading level={level} {...props}>
            {isLink && (
                <a href={href} className={styles.titleLink}>
                    {children}
                </a>
            )}
            {!isLink && children}
        </Heading>
    );
}

Card.Image = CardImage;
Card.Body = CardBody;
Card.Title = CardTitle;
