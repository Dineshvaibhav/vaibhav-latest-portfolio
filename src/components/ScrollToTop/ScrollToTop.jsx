import React, { useEffect, useState } from 'react';
import './ScrollToTop.css';

const ScrollToTop = () => {
    const [backToTopButton, setBackToTopButton] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setBackToTopButton(window.scrollY > 100);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollUp = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <div className='App'>
            {backToTopButton && (
                <button
                    type="button"
                    className='cm-up'
                    onClick={scrollUp}
                    aria-label="Scroll back to top"
                    title="Back to top"
                >
                    <span className="cm-icon">
                        <i className="fas fa-chevron-up" aria-hidden="true"></i>
                    </span>
                </button>
            )}
        </div>
    );
};

export default React.memo(ScrollToTop);
