import React from "react";
import './Header.css';
/* ReactScroll */
import { Link } from 'react-scroll';

/* React router */
import { NavLink } from 'react-router-dom';

/* DarkMode */
import DarkMode from '../DarkMode/DarkMode';

/* Language */
import { FormattedMessage } from "react-intl";
import { useHeaderNav } from './useHeaderNav';

const Header = () => {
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
                <Link
                    activeClass="active-link"
                    to="inicio"
                    spy={true}
                    smooth={true}
                    duration={500}
                    offset={-100}
                    href="#inicio"
                    onClick={closeMenu}
                >
                    <FormattedMessage
                        id='home'
                        defaultMessage='Home'
                    />
                </Link>
                <Link
                    activeClass="active-link"
                    to="sobre-mi"
                    spy={true}
                    smooth={true}
                    duration={500}
                    offset={-100}
                    href="#sobre-mi"
                    onClick={closeMenu}
                >
                    <FormattedMessage
                        id='about'
                        defaultMessage='About me'
                    />
                </Link>
                <Link
                    activeClass="active-link"
                    to="servicios"
                    spy={true}
                    smooth={true}
                    duration={500}
                    offset={-100}
                    href="#servicios"
                    onClick={closeMenu}
                >
                    <FormattedMessage
                        id='services'
                        defaultMessage='Services'
                    />
                </Link>
                <Link
                    activeClass="active-link"
                    to="proyectos"
                    spy={true}
                    smooth={true}
                    duration={500}
                    offset={-100}
                    href="#proyectos"
                    onClick={closeMenu}
                >
                    <FormattedMessage
                        id='projects'
                        defaultMessage='Projects'
                    />
                </Link>
                <Link
                    activeClass="active-link"
                    to="contactos"
                    spy={true}
                    smooth={true}
                    duration={500}
                    offset={-100}
                    href="#contactos"
                    onClick={closeMenu}
                >
                    <FormattedMessage
                        id='contact'
                        defaultMessage='Contact'
                    />
                </Link>
            </nav>
            <div className="switch" id="switch">
                <DarkMode />
            </div>
        </header>
    );
};

export default React.memo(Header);
