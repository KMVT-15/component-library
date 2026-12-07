import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Figure.module.css";

export function Figure({ className, ...props }: ComponentProps<"figure">) {
    return <figure className={clsx(styles.figure, className)} {...props} />;
}

function FigureCaption({ className, ...props }: ComponentProps<"figcaption">) {
    return (
        <figcaption className={clsx(styles.caption, className)} {...props} />
    );
}

Figure.Caption = FigureCaption;
