import React, { useState, useEffect } from 'react';
import '../../pages/Contact/ContactPage.css';
import Typewriter from '../Typewriter/Typewriter';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const CONTACT_CHANNELS = ['Mail', 'GitHub', 'LinkedIn', 'Instagram'];
const EMAIL_ADDRESS = 'dineshvaibhav@gmail.com';

const Contact = () => {
    const [statusMsg, setStatusMsg] = useState('');
    const [copiedEmail, setCopiedEmail] = useState(false);

    useEffect(() => {
        if (!statusMsg) return;
        const timer = setTimeout(() => setStatusMsg(''), 2600);
        return () => clearTimeout(timer);
    }, [statusMsg]);

    const handleChannelClick = (label) => {
        setStatusMsg(`Opening ${label}...`);
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL_ADDRESS);
            setCopiedEmail(true);
            setStatusMsg(`Copied ${EMAIL_ADDRESS} to clipboard!`);
            setTimeout(() => setCopiedEmail(false), 2200);
        } catch {
            setStatusMsg(`Email: ${EMAIL_ADDRESS}`);
        }
    };

    return (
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
                <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    data-aos="zoom-in"
                    aria-label="Mail"
                    onClick={() => handleChannelClick('Mail')}
                >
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
                <a
                    href="https://github.com/Dineshvaibhav"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-aos="zoom-in"
                    aria-label="GitHub"
                    onClick={() => handleChannelClick('GitHub')}
                >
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
                <a
                    href="https://www.linkedin.com/in/dineshvaibhav/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-aos="zoom-in"
                    aria-label="LinkedIn"
                    onClick={() => handleChannelClick('LinkedIn')}
                >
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
                <a
                    href="https://www.instagram.com/dineshvaibhav/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-aos="zoom-in"
                    aria-label="Instagram"
                    onClick={() => handleChannelClick('Instagram')}
                >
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

            <div style={{ textAlign: 'center', marginTop: '2.4rem' }}>
                <button
                    type="button"
                    className="custom-btn btn-codigo"
                    onClick={handleCopyEmail}
                >
                    {copiedEmail ? 'Email Copied!' : `Copy ${EMAIL_ADDRESS}`}
                </button>
            </div>

            {statusMsg && (
                <div style={{ textAlign: 'center', marginTop: '1.6rem' }} role="status" aria-live="polite">
                    <span className="ui-feedback-pill ui-feedback-pill--success">{statusMsg}</span>
                </div>
            )}
        </section>
    );
};

export default React.memo(Contact);