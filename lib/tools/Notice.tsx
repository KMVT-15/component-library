import clsx from "clsx";
import type { ComponentProps } from "react";
import type { Tone } from "./tone";
import styles from "./Notice.module.css";

type NoticeProps = ComponentProps<"div"> & {
    tone?: Tone;
};

export function Notice({
    tone = "neutral",
    role,
    className,
    ...props
}: NoticeProps) {
    const toneRole = tone === "danger" ? "alert" : "status";

    return (
        <div
            role={role ?? toneRole}
            className={clsx(styles.notice, styles[tone], className)}
            {...props}
        />
    );
}
