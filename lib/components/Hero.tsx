import clsx from "clsx";
import type { ComponentProps } from "react";
import type { Theme } from "../theme";
import { HeroSlides } from "./HeroSlides";
import styles from "./Hero.module.css";

type HeroProps = ComponentProps<"section"> & {
    theme?: Extract<Theme, "purple" | "blue" | "green">;
};

export function Hero({ theme = "purple", className, ...props }: HeroProps) {
    return (
        <section
            data-theme={theme}
            className={clsx(styles.hero, className)}
            {...props}
        />
    );
}

function HeroContent({ className, children, ...props }: ComponentProps<"div">) {
    return (
        <div className={clsx(styles.content, className)} {...props}>
            <div className={styles.inner}>{children}</div>
        </div>
    );
}

Hero.Slides = HeroSlides;
Hero.Content = HeroContent;
