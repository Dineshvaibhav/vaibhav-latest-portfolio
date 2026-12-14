import React, { useState } from 'react';
import './AboutPage.css';

/* Component */
import HeaderPage from '../../components/Header/HeaderPage';
import Footer from '../../components/Footer/Footer';
import ParticleBackground from "../../components/ParticlesBg/ParticleBackground";
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';
import cv from '../../cv/cv.pdf';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

/* Img */
import imgabout from '../../img/home.jpg';

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleReadMore = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <div>
      <HeaderPage />

      <ParticleBackground />

      <main>
        <section className="sobre-mi-seccion" id="sobre-mi">
          <div className="sobre-mi-container">
            <div className="sobre-mi-img-container">
              <img src={imgabout} alt="Dinesh Vaibhav" className="sobre-mi-img" />

              <a href={cv} target="_blank" rel="noopener noreferrer" download="Dinesh-Vaibhav-CV.pdf" className="btn-codigo cv buttonDownload">
                <FormattedMessage
                  id='btn-cv'
                  defaultMessage='Download CV'
                />
              </a>
            </div>
            <div className="sobre-mi-info">
              <p>
                <FormattedMessage
                  id='about-info-1'
                  defaultMessage="Hi, I'm Dinesh Vaibhav, a final-year B.Tech Information Technology student with 4 years of hands-on experience in web design and full-stack development. I enjoy turning real-world problems into intuitive, responsive digital products."
                />
              </p>

              <div className={`hide parrafo-active${isExpanded ? ' show' : ''}`}>
                <p>
                  <FormattedMessage
                    id='about-info-2'
                    defaultMessage="My focus lies in building practical AI and web applications—including AI Interview Coach, Expense Tracker, and Nova AI Autonomous Platform—using modern front-end and back-end architectures with React, JavaScript, TypeScript, Node.js, and Express."
                  />
                </p>

                <p>
                  <FormattedMessage
                    id='about-info-3'
                    defaultMessage="Alongside engineering, I bring a business development mindset—combining clean UI/UX craft and reliable technical execution with user value, product strategy, and measurable growth outcomes."
                  />
                </p>
              </div>

              <div className="btn-info">
                <button
                  type="button"
                  className="custom-btn btn-codigo"
                  id="btn-hide"
                  onClick={toggleReadMore}
                >
                  <span>
                    {isExpanded ? (
                      '↑'
                    ) : (
                      <FormattedMessage
                        id='btn-know-more'
                        defaultMessage='Read more'
                      />
                    )}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="skill-seccion">
            <h1 className="heading">Skills</h1>
            <div className="skill-container">
              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img alt="HTML" className="skills-img icon-li" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" title="HTML5" />
                <h2 className="skill-name">HTML</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-1'
                    defaultMessage='4 years of hands-on experience crafting semantic, accessible markup for modern web applications.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-up" data-aos-delay="300">
                <img alt="CSS" className="skills-img icon-li" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" title="CSS3" />
                <h2 className="skill-name">CSS</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-2'
                    defaultMessage='4 years of experience building responsive layouts, animations, and polished UI/UX systems.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-right" data-aos-delay="300">
                <img alt="JavaScript" className="skills-img icon-li" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg" title="JavaScript" />
                <h2 className="skill-name">JavaScript</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-3'
                    defaultMessage='Core language across my front-end and full-stack projects, powering interactive user experiences and API integrations.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img alt="Sass" className="skills-img" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" title="Sass" />
                <h2 className="skill-name">Sass</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-4'
                    defaultMessage='Used to organize scalable, maintainable stylesheets with modular variables, mixins, and clean structure.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-right" data-aos-delay="300">
                <img alt="React" className="skills-img" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" title="React" />
                <h2 className="skill-name">React</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-7'
                    defaultMessage='Primary front-end library for building component-driven SPAs and AI-powered web products.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-up" data-aos-delay="300">
                <img alt="Node.js" className="skills-img" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" title="Node.js" />
                <h2 className="skill-name">Node.js</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-8'
                    defaultMessage='Cross-platform JavaScript runtime I use to build fast, scalable back-end services and automation workflows.'
                  />
                </p>
              </div>
              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img alt="Express" className="skills-img" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" title="Express" />
                <h2 className="skill-name">Express</h2>
                <p className="skill-info">
                  <FormattedMessage
                    id='about-skills-9'
                    defaultMessage='Minimalist Node.js web framework I use to structure REST APIs, routing, and server-side logic.'
                  />
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ScrollToTop />

      <Footer />
    </div>
  );
};

export default About;
