import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Stats.module.css";

export function Stats({ className, ...props }: ComponentProps<"dl">) {
    return <dl className={clsx(styles.stats, className)} {...props} />;
}

function StatsItem({ className, ...props }: ComponentProps<"div">) {
    return <div className={clsx(styles.item, className)} {...props} />;
}

function StatsLabel({ className, ...props }: ComponentProps<"dt">) {
    return <dt className={clsx(styles.label, className)} {...props} />;
}

function StatsValue({ className, ...props }: ComponentProps<"dd">) {
    return <dd className={clsx(styles.value, className)} {...props} />;
}

Stats.Item = StatsItem;
Stats.Label = StatsLabel;
Stats.Value = StatsValue;
