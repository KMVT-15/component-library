import clsx from "clsx";
import type { ComponentProps } from "react";
import { Heading } from "./content/Heading";
import styles from "./Accordion.module.css";

type AccordionTitleProps = ComponentProps<"summary"> & {
    level?: ComponentProps<typeof Heading>["level"];
};

export function Accordion({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.accordion, className)} {...props} />;
}

function AccordionItem({ className, ...props }: ComponentProps<"details">) {
    return <details className={clsx(styles.item, className)} {...props} />;
}

function AccordionTitle({
    level = 3,
    className,
    children,
    ...props
}: AccordionTitleProps) {
    return (
        <summary className={clsx(styles.title, className)} {...props}>
            <Heading level={level} size="h3" className={styles.heading}>
                {children}
            </Heading>
            <PlusIcon />
        </summary>
    );
}

function AccordionContent({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.content, className)} {...props} />;
}

function PlusIcon() {
    return (
        <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className={styles.icon}
        >
            <path d="M12 5v14M5 12h14" />
        </svg>
    );
}

Accordion.Item = AccordionItem;
Accordion.Title = AccordionTitle;
Accordion.Content = AccordionContent;
