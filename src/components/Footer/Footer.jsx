import React from 'react';
import './Footer.css';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const Footer = () => {
    let fecha = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="site-footer">
                <div className="copyright">
                    <p>
                        <FormattedMessage
                            id='footer-info'
                            defaultMessage='Page created by Dinesh Vaibhav'
                        />
                    </p>
                    <p>&copy; {fecha} Dinesh Vaibhav. All Rights Reserved.</p>
                </div>
                <div className="redes-sociales">
                    <a href="mailto:vaibhavdinesh54@gmail.com" aria-label="Mail"><i className="fas fa-envelope"></i></a>
                    <a href="https://github.com/Dineshvaibhav" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github"></i></a>
                    <a href="https://www.linkedin.com/in/dinesh-vaibhav-s/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
                    <a href="https://www.instagram.com/dineshvaibhav6/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                </div>
            </div>
        </footer>
    );
};

export default React.memo(Footer);
