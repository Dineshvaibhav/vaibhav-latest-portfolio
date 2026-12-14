import React, { useEffect, useState } from 'react';
import './DarkMode.css';

const DarkMode = () => {
    const [isDark, setIsDark] = useState(() => {
        try {
            const saved = localStorage.getItem('theme');
            return saved !== 'light';
        } catch {
            return true;
        }
    });

    useEffect(() => {
        const body = document.body;
        if (isDark) {
            body.classList.remove('light');
            body.classList.add('dark');
        } else {
            body.classList.remove('dark');
            body.classList.add('light');
        }
        try {
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        } catch {
            // Ignore storage restrictions
        }
    }, [isDark]);

    const switchTheme = () => {
        setIsDark((prev) => !prev);
    };

    return (
        <div>
            <button
                type="button"
                className={isDark ? 'clicked' : ''}
                id="darkMode"
                onClick={switchTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-pressed={isDark}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
                <span><i className="fas fa-sun" aria-hidden="true"></i></span>
                <span><i className="fas fa-moon" aria-hidden="true"></i></span>
            </button>
        </div>
    );
};

export default React.memo(DarkMode);
