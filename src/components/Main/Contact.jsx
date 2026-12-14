import React from 'react';
import '../../pages/Contact/ContactPage.css';
import Typewriter from '../Typewriter/Typewriter';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const CONTACT_CHANNELS = ['Mail', 'GitHub', 'LinkedIn', 'Instagram'];

const Contact = () => (
    <section className="contactos" id="contactos">
        <h2 className="heading">
            <FormattedMessage
                id='contact'
                defaultMessage='Contact'
            />
        </h2>
        <h3 className="titulo" data-aos="fade-left" data-aos-delay="300">
            <FormattedMessage
                id='contact-info'
                defaultMessage='Contact me by: '
            />
            <b className="site-contacto">
                <Typewriter
                    items={CONTACT_CHANNELS}
                    typeSpeed={45}
                    deleteSpeed={25}
                    pauseMs={1200}
                    nextItemDelayMs={200}
                />
            </b>
        </h3>

        <div className="icons">
            <a href="mailto:dineshvaibhav@gmail.com" data-aos="zoom-in" aria-label="Mail">
                <div className="layer">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span className="fab fas fa-envelope"></span>
                </div>
                <div className="text">
                    Mail
                </div>
            </a>
            <a href="https://github.com/Dineshvaibhav" target="_blank" rel="noopener noreferrer" data-aos="zoom-in" aria-label="GitHub">
                <div className="layer">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span className="fab fa-github-square"></span>
                </div>
                <div className="text">
                    GitHub
                </div>
            </a>
            <a href="https://www.linkedin.com/in/dineshvaibhav/" target="_blank" rel="noopener noreferrer" data-aos="zoom-in" aria-label="LinkedIn">
                <div className="layer">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span className="fab fa-linkedin-in"></span>
                </div>
                <div className="text">
                    LinkedIn
                </div>
            </a>
            <a href="https://www.instagram.com/dineshvaibhav/" target="_blank" rel="noopener noreferrer" data-aos="zoom-in" aria-label="Instagram">
                <div className="layer">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span className="fab fa-instagram"></span>
                </div>
                <div className="text">
                    Instagram
                </div>
            </a>
        </div>
    </section>
);

export default React.memo(Contact);
