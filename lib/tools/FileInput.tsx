import clsx from "clsx";
import type { ComponentProps } from "react";
import { FileDrop } from "./FileDrop";
import styles from "./FileInput.module.css";

type FileInputProps = Omit<ComponentProps<"input">, "type"> & {
    variant?: "button" | "drop";
};

export function FileInput({
    variant = "button",
    className,
    ...props
}: FileInputProps) {
    const isDrop = variant === "drop";
    if (isDrop) {
        return <FileDrop className={className} {...props} />;
    }

    return (
        <input
            type="file"
            className={clsx(styles.button, className)}
            {...props}
        />
    );
}
