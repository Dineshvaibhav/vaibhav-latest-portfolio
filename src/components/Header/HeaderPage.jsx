import React from "react";
import './Header.css';

/* React router */
import { NavLink } from 'react-router-dom';

/* DarkMode */
import DarkMode from '../DarkMode/DarkMode';

/* Language */
import { FormattedMessage } from "react-intl";
import { useHeaderNav } from './useHeaderNav';

const HeaderPage = () => {
    const { isMenuOpen, isScrolled, toggleMenu, closeMenu } = useHeaderNav();

    return (
        <header className={`site-header${isScrolled ? ' activar' : ''}`}>
            <button
                type="button"
                id="menu-btn"
                className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}
                onClick={toggleMenu}
                aria-expanded={isMenuOpen}
                aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            />

            <NavLink className="logo" to="/" onClick={closeMenu}>
                <p>Dinesh <span>Vaibhav</span></p>
            </NavLink>

            <nav className={`navbar${isMenuOpen ? ' activar' : ''}`} aria-label="Main navigation">
                <NavLink to="/" end onClick={closeMenu}>
                    <FormattedMessage
                        id='home'
                        defaultMessage='Home'
                    />
                </NavLink>
                <NavLink to="/about" onClick={closeMenu}>
                    <FormattedMessage
                        id='about'
                        defaultMessage='About me'
                    />
                </NavLink>
                <NavLink to="/service" onClick={closeMenu}>
                    <FormattedMessage
                        id='services'
                        defaultMessage='Services'
                    />
                </NavLink>
                <NavLink to="/project" onClick={closeMenu}>
                    <FormattedMessage
                        id='projects'
                        defaultMessage='Projects'
                    />
                </NavLink>
                <NavLink to="/contact" onClick={closeMenu}>
                    <FormattedMessage
                        id='contact'
                        defaultMessage='Contact'
                    />
                </NavLink>
            </nav>
            <div className="switch" id="switch">
                <DarkMode />
            </div>
        </header>
    );
};

export default React.memo(HeaderPage);
