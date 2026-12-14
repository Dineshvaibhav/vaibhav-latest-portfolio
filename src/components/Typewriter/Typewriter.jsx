import React, { useEffect, useState } from 'react';
import './Typewriter.css';

/**
 * Lightweight, StrictMode-safe typewriter component with isolated state
 * and automatic timer cleanup so parent sections never re-render.
 */
const Typewriter = ({
    items,
    typeSpeed = 38,
    deleteSpeed = 20,
    pauseMs = 1100,
    nextItemDelayMs = 180,
    className = '',
}) => {
    const [itemIndex, setItemIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(() => (items.length > 0 ? items[0].length : 0));
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (!items || items.length === 0) return undefined;

        const currentText = items[itemIndex % items.length];
        let delay;

        if (!isDeleting && charIndex === currentText.length) {
            delay = pauseMs;
        } else if (isDeleting && charIndex === 0) {
            delay = nextItemDelayMs;
        } else {
            delay = isDeleting ? deleteSpeed : typeSpeed;
        }

        const timerId = window.setTimeout(() => {
            if (!isDeleting) {
                if (charIndex < currentText.length) {
                    setCharIndex((prev) => prev + 1);
                } else {
                    setIsDeleting(true);
                }
            } else if (charIndex > 0) {
                setCharIndex((prev) => prev - 1);
            } else {
                setIsDeleting(false);
                setItemIndex((prev) => (prev + 1) % items.length);
            }
        }, delay);

        return () => window.clearTimeout(timerId);
    }, [items, itemIndex, charIndex, isDeleting, typeSpeed, deleteSpeed, pauseMs, nextItemDelayMs]);

    const currentText = items && items.length > 0 ? items[itemIndex % items.length] : '';
    const displayedText = currentText.slice(0, charIndex);

    return (
        <span className={`typewriter-text ${className}`.trim()}>
            <span aria-live="polite">{displayedText}</span>
            <span className="typewriter-cursor" aria-hidden="true">|</span>
        </span>
    );
};

export default React.memo(Typewriter);
