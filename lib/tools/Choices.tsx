import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Choices.module.css";

type ChoicesProps = ComponentProps<"fieldset"> & {
    legend: string;
};

type ChoicesOptionProps = Omit<ComponentProps<"input">, "type">;

export function Choices({
    legend,
    className,
    children,
    ...props
}: ChoicesProps) {
    return (
        <fieldset className={clsx(styles.choices, className)} {...props}>
            <legend className={styles.legend}>{legend}</legend>
            <div className={styles.options}>{children}</div>
        </fieldset>
    );
}

function ChoicesOption({ className, children, ...props }: ChoicesOptionProps) {
    return (
        <label className={clsx(styles.option, className)}>
            <input type="radio" className={styles.input} {...props} />
            {children}
        </label>
    );
}

Choices.Option = ChoicesOption;
