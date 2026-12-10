import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Choice.module.css";

type ChoiceProps = Omit<ComponentProps<"input">, "type">;

function Choice({
    type,
    className,
    children,
    ...props
}: ChoiceProps & { type: "checkbox" | "radio" }) {
    return (
        <label className={clsx(styles.choice, className)}>
            <input type={type} className={styles.input} {...props} />
            {children}
        </label>
    );
}

export function Checkbox(props: ChoiceProps) {
    return <Choice type="checkbox" {...props} />;
}

export function Radio(props: ChoiceProps) {
    return <Choice type="radio" {...props} />;
}
