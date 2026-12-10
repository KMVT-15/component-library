import clsx from "clsx";
import type { ComponentProps } from "react";
import type { Tone } from "./tone";
import styles from "./Item.module.css";

type ItemProps = ComponentProps<"div"> & {
    tone?: Tone;
};

type ItemTitleProps = ComponentProps<"h3"> & {
    level?: 2 | 3 | 4;
};

export function Item({ tone, className, ...props }: ItemProps) {
    const hasTone = tone !== undefined;

    return (
        <div
            className={clsx(
                styles.item,
                hasTone && styles.toned,
                hasTone && styles[tone],
                className,
            )}
            {...props}
        />
    );
}

function ItemTitle({ level = 3, className, ...props }: ItemTitleProps) {
    const HeadingTag = `h${level}` as const;

    return <HeadingTag className={clsx(styles.title, className)} {...props} />;
}

function ItemMeta({ className, ...props }: ComponentProps<"p">) {
    return <p className={clsx(styles.meta, className)} {...props} />;
}

function ItemActions({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.actions, className)} {...props} />;
}

Item.Title = ItemTitle;
Item.Meta = ItemMeta;
Item.Actions = ItemActions;
