import clsx from "clsx";
import type { LucideIcon, LucideProps } from "lucide-react";
import styles from "./Icon.module.css";

type IconProps = Omit<LucideProps, "size" | "strokeWidth" | "color"> & {
    icon: LucideIcon;
};

export function Icon({ icon: IconArt, className, ...props }: IconProps) {
    return <IconArt className={clsx(styles.icon, className)} {...props} />;
}
