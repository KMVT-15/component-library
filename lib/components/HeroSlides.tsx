"use client";

import clsx from "clsx";
import {
    Children,
    useEffect,
    useRef,
    useState,
    type FocusEvent,
    type ReactNode,
} from "react";
import styles from "./Hero.module.css";

const SLIDE_INTERVAL_MS = 6000;

type HeroSlidesProps = {
    label: string;
    className?: string;
    children: ReactNode;
};

// Focusing a control holds the slide, and changing slide by hand stops it moving on: with no pause button, that's how people stop it
export function HeroSlides({ label, className, children }: HeroSlidesProps) {
    const slides = Children.toArray(children);
    const trackRef = useRef<HTMLDivElement>(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isHeld, setIsHeld] = useState(false);
    const hasManySlides = slides.length > 1;

    const goTo = (index: number) => {
        const track = trackRef.current;
        if (!track) {
            return;
        }
        const wrappedIndex = (index + slides.length) % slides.length;
        track.scrollTo({ left: wrappedIndex * track.clientWidth });
    };

    const choose = (index: number) => {
        setIsPlaying(false);
        goTo(index);
    };

    useEffect(() => {
        const prefersReducedMotion = matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        const shouldMoveOn =
            hasManySlides && isPlaying && !isHeld && !prefersReducedMotion;
        if (!shouldMoveOn) {
            return;
        }

        const timer = setTimeout(
            () => goTo(currentSlide + 1),
            SLIDE_INTERVAL_MS,
        );
        return () => clearTimeout(timer);
    });

    const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
        const isFocusLeaving = !event.currentTarget.contains(
            event.relatedTarget,
        );
        if (isFocusLeaving) {
            setIsHeld(false);
        }
    };

    const handleScroll = () => {
        const track = trackRef.current;
        if (!track) {
            return;
        }
        setCurrentSlide(Math.round(track.scrollLeft / track.clientWidth));
    };

    return (
        <div
            role="region"
            aria-roledescription="carousel"
            aria-label={label}
            className={clsx(styles.slides, className)}
            onFocus={() => setIsHeld(true)}
            onBlur={handleBlur}
        >
            <div
                ref={trackRef}
                aria-live={isPlaying ? "off" : "polite"}
                // shortcut: any touch stops it, a vertical page scroll too; tell swipes apart if that stops it too often
                onTouchStart={() => setIsPlaying(false)}
                onScroll={handleScroll}
                className={styles.track}
            >
                {slides.map((slide, i) => (
                    <div
                        key={i}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${i + 1} of ${slides.length}`}
                        aria-hidden={i !== currentSlide || undefined}
                        className={styles.slide}
                    >
                        {slide}
                    </div>
                ))}
            </div>

            {hasManySlides && (
                <>
                    <button
                        type="button"
                        aria-label="Previous photo"
                        onClick={() => choose(currentSlide - 1)}
                        className={clsx(styles.arrow, styles.previous)}
                    >
                        <ChevronIcon />
                    </button>
                    <button
                        type="button"
                        aria-label="Next photo"
                        onClick={() => choose(currentSlide + 1)}
                        className={clsx(styles.arrow, styles.next)}
                    >
                        <ChevronIcon />
                    </button>
                    <ul role="list" className={styles.dots}>
                        {slides.map((_, i) => (
                            <li key={i}>
                                <button
                                    type="button"
                                    aria-label={`Show photo ${i + 1}`}
                                    aria-current={
                                        i === currentSlide || undefined
                                    }
                                    onClick={() => choose(i)}
                                    className={styles.dot}
                                />
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </div>
    );
}

function ChevronIcon() {
    return (
        <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16">
            <path d="M10 3 5 8l5 5" />
        </svg>
    );
}
