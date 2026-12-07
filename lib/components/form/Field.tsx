import clsx from "clsx";
import type { ComponentProps } from "react";
import styles from "./Field.module.css";

type FieldLabelProps = ComponentProps<"span"> & {
    required?: boolean;
};

type FieldsetLegendProps = ComponentProps<"legend"> & {
    required?: boolean;
};

// Screen readers already hear "required" from the control's own attribute
function RequiredMark() {
    return (
        <span className={styles.required} aria-hidden="true">
            {" "}
            (required)
        </span>
    );
}

export function Field({ className, ...props }: ComponentProps<"label">) {
    return <label className={clsx(styles.field, className)} {...props} />;
}

function FieldLabel({
    required = false,
    className,
    children,
    ...props
}: FieldLabelProps) {
    return (
        <span className={clsx(styles.label, className)} {...props}>
            {children}
            {required && <RequiredMark />}
        </span>
    );
}

export function Fieldset({ className, ...props }: ComponentProps<"fieldset">) {
    return <fieldset className={clsx(styles.fieldset, className)} {...props} />;
}

function FieldsetLegend({
    required = false,
    className,
    children,
    ...props
}: FieldsetLegendProps) {
    return (
        <legend
            className={clsx(styles.label, styles.legend, className)}
            {...props}
        >
            {children}
            {required && <RequiredMark />}
        </legend>
    );
}

Field.Label = FieldLabel;
Fieldset.Legend = FieldsetLegend;
