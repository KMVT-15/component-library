import clsx from "clsx";
import type { ComponentProps } from "react";
import { HeroSlides } from "./HeroSlides";
import styles from "./Hero.module.css";

export function Hero({ className, ...props }: ComponentProps<"section">) {
    return (
        <section
            data-theme="purple"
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
