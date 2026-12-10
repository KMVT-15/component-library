import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Page.module.css";

type PageProps = ComponentProps<"main"> & {
    width?: "wide" | "narrow";
};

export function Page({ width = "wide", className, ...props }: PageProps) {
    return (
        <main
            className={clsx(styles.page, styles[width], className)}
            {...props}
        />
    );
}

function PageHeader({ className, ...props }: ComponentProps<"header">) {
    return <header className={clsx(styles.header, className)} {...props} />;
}

function PageLabel({ className, ...props }: ComponentProps<"p">) {
    return <p className={clsx(styles.label, className)} {...props} />;
}

function PageTitle({ className, ...props }: ComponentProps<"h1">) {
    return <h1 className={clsx(styles.title, className)} {...props} />;
}

function PageActions({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.actions, className)} {...props} />;
}

Page.Header = PageHeader;
Page.Label = PageLabel;
Page.Title = PageTitle;
Page.Actions = PageActions;
