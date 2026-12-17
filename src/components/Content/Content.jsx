import React from 'react';
import './Content.css';
import ParticleHeaderBg from '../ParticlesBg/ParticlesHeader/ParticleHeaderBg';
import Typewriter from '../Typewriter/Typewriter';

/* ReactScroll */
import { Link } from 'react-scroll';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const HERO_ROLES = [
    'Full-Stack Web Developer',
    'AI Solutions Builder',
    'Business Development Associate',
];

const Content = () => (
    <div className="contenido">
        <ParticleHeaderBg />
        <section className="inicio" id="inicio">
            <div className="titulo">
                <p data-aos="fade-up" data-aos-delay="100">
                    <FormattedMessage
                        id='greeting'
                        defaultMessage='Hello'
                    />
                </p>
                <h1 data-aos="fade-up" data-aos-delay="150">
                    <FormattedMessage
                        id='name'
                        defaultMessage='Dinesh Vaibhav'
                    />
                </h1>
                <p className="hero-role" data-aos="fade-up" data-aos-delay="200">
                    <Typewriter
                        items={HERO_ROLES}
                        typeSpeed={38}
                        deleteSpeed={20}
                        pauseMs={1100}
                        nextItemDelayMs={180}
                    />
                </p>

                <div className="redes-sociales">
                    <a href="mailto:vaibhavdinesh54@gmail.com" aria-label="Mail" data-aos="fade-up" data-aos-delay="250"><i className="fas fa-envelope"></i></a>
                    <a href="https://github.com/Dineshvaibhav" target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-aos="fade-up" data-aos-delay="300"><i className="fab fa-github"></i></a>
                    <a href="https://www.linkedin.com/in/dinesh-vaibhav-s/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-aos="fade-up" data-aos-delay="350"><i className="fab fa-linkedin"></i></a>
                    <a href="https://www.instagram.com/dineshvaibhav6" target="_blank" rel="noopener noreferrer" aria-label="Instagram" data-aos="fade-up" data-aos-delay="400"><i className="fab fa-instagram"></i></a>
                </div>
                <div className="wrapper">
                    <a className="button" href="mailto:dineshvaibhav@gmail.com" data-aos="fade-up" data-aos-delay="250">
                        <div className="icon">
                            <i className="fas fa-envelope"></i>
                        </div>
                        <span>Mail</span>
                    </a>
                    <a className="button" href="https://github.com/Dineshvaibhav" target="_blank" rel="noopener noreferrer" data-aos="fade-up" data-aos-delay="300">
                        <div className="icon">
                            <i className="fab fa-github"></i>
                        </div>
                        <span>GitHub</span>
                    </a>
                    <a className="button" href="https://www.linkedin.com/in/dineshvaibhav/" target="_blank" rel="noopener noreferrer" data-aos="fade-up" data-aos-delay="350">
                        <div className="icon">
                            <i className="fab fa-linkedin"></i>
                        </div>
                        <span>LinkedIn</span>
                    </a>
                    <a className="button" href="https://www.instagram.com/dineshvaibhav/" target="_blank" rel="noopener noreferrer" data-aos="fade-up" data-aos-delay="400">
                        <div className="icon">
                            <i className="fab fa-instagram"></i>
                        </div>
                        <span>Instagram</span>
                    </a>
                </div>

                <Link className="scroll-down-link" to="sobre-mi" href="#sobre-mi" aria-label="Scroll to About section">
                    <div className="scroll-down"></div>
                </Link>
            </div>
        </section>
    </div>
);

export default React.memo(Content);
