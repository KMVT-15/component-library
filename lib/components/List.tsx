import clsx from "clsx";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";
import styles from "./List.module.css";

// shortcut: no ref, since one ref type can't fit both <ul> and <ol>; split into two components if a ref is needed
type ListProps = ComponentPropsWithoutRef<"ol"> & {
    ordered?: boolean;
};

export function List({ ordered = false, className, ...props }: ListProps) {
    const ListTag = ordered ? "ol" : "ul";

    return (
        <ListTag
            className={clsx(styles.list, ordered && styles.ordered, className)}
            {...props}
        />
    );
}

function ListItem({ className, ...props }: ComponentProps<"li">) {
    return <li className={clsx(styles.item, className)} {...props} />;
}

List.Item = ListItem;
