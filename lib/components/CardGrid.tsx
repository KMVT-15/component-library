import clsx from "clsx";
import { Children, type ComponentProps } from "react";
import styles from "./CardGrid.module.css";

type CardColumns = 1 | 2 | 3 | 4;

type CardGridProps = ComponentProps<"ul"> & {
    columns?: CardColumns;
};

const COLUMN_CLASSES = {
    1: styles.columns1,
    2: styles.columns2,
    3: styles.columns3,
    4: styles.columns4,
};

function columnsFor(cardCount: number): CardColumns {
    if (cardCount === 2) {
        return 2;
    }
    if (cardCount % 4 === 0) {
        return 4;
    }
    return 3;
}

export function CardGrid({
    columns,
    className,
    children,
    ...props
}: CardGridProps) {
    const columnCount = columns ?? columnsFor(Children.count(children));

    return (
        <ul
            role="list"
            className={clsx(
                styles.grid,
                COLUMN_CLASSES[columnCount],
                className,
            )}
            {...props}
        >
            {children}
        </ul>
    );
}
