import clsx from "clsx";
import type { ComponentProps } from "react";
import type { CommonProps } from "../common";

type SegmentProps = ComponentProps<"div"> & CommonProps;

export function Segment({ theme, className, ...props }: SegmentProps) {
    return <div className={clsx(className)} {...props} />;
}
