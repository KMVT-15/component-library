"use client";

import clsx from "clsx";
import { Upload } from "lucide-react";
import { useState, type ChangeEvent, type ComponentProps } from "react";
import { Icon } from "./Icon";
import styles from "./FileInput.module.css";

function formatSize(bytes: number) {
    const megabytes = bytes / 1_000_000;
    if (megabytes >= 1) {
        return `${megabytes.toFixed(1)} MB`;
    }

    return `${Math.ceil(bytes / 1000)} KB`;
}

export function FileDrop({
    className,
    multiple,
    onChange,
    ...props
}: Omit<ComponentProps<"input">, "type">) {
    const [isDragging, setIsDragging] = useState(false);
    const [chosenFiles, setChosenFiles] = useState<File[]>([]);

    const prompt = multiple
        ? "Drop files here, or click to choose"
        : "Drop a file here, or click to choose";

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setIsDragging(false);
        setChosenFiles(Array.from(event.target.files ?? []));
        onChange?.(event);
    };

    return (
        <div
            className={clsx(
                styles.drop,
                isDragging && styles.dragging,
                className,
            )}
        >
            <input
                {...props}
                type="file"
                multiple={multiple}
                className={styles.dropInput}
                onChange={handleChange}
                onDragEnter={() => setIsDragging(true)}
                onDragLeave={() => setIsDragging(false)}
                onDrop={() => setIsDragging(false)}
            />
            <Icon icon={Upload} className={styles.dropIcon} />
            <span className={styles.prompt}>{prompt}</span>
            <ul className={styles.files} aria-live="polite">
                {chosenFiles.map((file) => (
                    <li key={`${file.name}-${file.lastModified}`}>
                        {file.name}{" "}
                        <span className={styles.size}>
                            {formatSize(file.size)}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
