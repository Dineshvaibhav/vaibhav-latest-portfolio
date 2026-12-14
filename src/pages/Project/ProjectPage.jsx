import React, { useState, useEffect } from 'react';
import './ProjectPage.css';

/* Modal */
import Modal from './Modal';

/* Component */
import HeaderPage from '../../components/Header/HeaderPage';
import Footer from '../../components/Footer/Footer';
import ParticleBackground from '../../components/ParticlesBg/ParticleBackground';
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

/* Img */
const proyectsImg = require.context('../../img', true);

const PROJECTS = [
  {
    id: 'ai-interview-coach',
    title: 'AI Interview Coach',
    image: './proyecto-app-18.png',
    previewImage: './proyecto-app-18-com.png',
    summaryId: 'projects-info-1-p1',
    summaryDefault:
      'AI-powered interview preparation platform designed to help candidates practice technical and behavioral questions.',
    detailsId: 'projects-info-1-p2',
    detailsDefault:
      'Built with an intuitive, responsive UI that streamlines mock interview workflows, question tracking, and structured self-evaluation.',
    linkLabel: 'Live Demo',
    linkUrl: 'https://ai-interview-coach-ten-mu.vercel.app/',
    tech: [
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'JavaScript', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg' },
      { name: 'HTML', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg' },
      { name: 'CSS', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg' },
    ],
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    image: './proyecto-app-17.png',
    previewImage: './proyecto-app-17-com.png',
    summaryId: 'projects-info-2-p1',
    summaryDefault:
      'Personal finance and expense management web application for tracking income, spending categories, and budgets.',
    detailsId: 'projects-info-2-p2',
    detailsDefault:
      'Features clean state-driven transaction updates, clear balance summaries, and a responsive layout built for everyday usability.',
    linkLabel: 'Live Demo',
    linkUrl: 'https://expense-tracker-theta-one-16.vercel.app/',
    tech: [
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'JavaScript', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg' },
      { name: 'HTML', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg' },
      { name: 'CSS', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg' },
    ],
  },
  {
    id: 'nova-ai-autonomous-platform',
    title: 'Nova AI Autonomous Platform',
    image: './proyecto-app-13.jpg',
    previewImage: './proyecto-app-13.jpg',
    summaryId: 'projects-info-3-p1',
    summaryDefault:
      'Autonomous AI platform engineered for intelligent task execution and multi-step workflow orchestration.',
    detailsId: 'projects-info-3-p2',
    detailsDefault:
      'Combines TypeScript and JavaScript across a React front-end and Node.js back-end to power modular, scalable AI automation.',
    linkLabel: 'Live Demo',
    linkUrl: 'https://nova-ai-autonomous-platform.vercel.app/',
    tech: [
      { name: 'JavaScript', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    ],
  },
];

const ProjectPage = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    if (!feedbackMessage) return;
    const timer = setTimeout(() => setFeedbackMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [feedbackMessage]);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    setFeedbackMessage(`Viewing details: ${project.title}`);
  };

  const handleLiveDemoClick = (project) => {
    setFeedbackMessage(`Opening ${project.title} live demo...`);
  };

  const handleCopyLink = async (project) => {
    try {
      await navigator.clipboard.writeText(project.linkUrl);
      setCopiedId(project.id);
      setFeedbackMessage(`Copied ${project.title} URL!`);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setFeedbackMessage('Copy failed — please copy the link manually.');
    }
  };

  return (
    <div>
      <HeaderPage />

      <ParticleBackground />

      <main>
        <section className="proyectos mas-proyect" id="proyectos">
          <h1 className="heading" data-section="Nav" data-value="projects">
            <FormattedMessage id="projects" defaultMessage="Projects" />
          </h1>

          {feedbackMessage && (
            <div style={{ textAlign: 'center', marginBottom: '2rem' }} role="status" aria-live="polite">
              <span className="ui-feedback-pill">{feedbackMessage}</span>
            </div>
          )}
        </section>

        <section className="projects__grid">
          {PROJECTS.map((project) => (
            <article className="projects__item project-card" key={project.id}>
              <button
                type="button"
                className="project-card__thumb"
                onClick={() => handleOpenProject(project)}
                aria-label={`View details for ${project.title}`}
              >
                <img
                  src={proyectsImg(project.image)}
                  alt={project.title}
                  className="projects__img"
                />
              </button>
              <div className="project-card__body">
                <h3>{project.title}</h3>
                <p>
                  <FormattedMessage
                    id={project.summaryId}
                    defaultMessage={project.summaryDefault}
                  />
                </p>
                <p className="project-card__tech">
                  {project.tech.map((item) => item.name).join(' • ')}
                </p>
                <div className="project-card__actions">
                  <a
                    href={project.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="custom-btn btn"
                    onClick={() => handleLiveDemoClick(project)}
                  >
                    <span>{project.linkLabel}</span>
                  </a>
                  <button
                    type="button"
                    className="custom-btn btn-codigo"
                    onClick={() => handleOpenProject(project)}
                  >
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <Modal
        estado={Boolean(selectedProject)}
        cambiarEstado={(nextState) => {
          if (!nextState) setSelectedProject(null);
        }}
      >
        {selectedProject && (
          <div className="content-modal">
            <div className="pw-content">
              <div className="eins-modal-preview">
                <img src={proyectsImg(selectedProject.previewImage)} alt={selectedProject.title} />
              </div>
              <div className="eins-modal-text">
                <p>
                  <strong>{selectedProject.title}</strong>
                </p>
                <p>
                  <FormattedMessage
                    id={selectedProject.summaryId}
                    defaultMessage={selectedProject.summaryDefault}
                  />
                </p>
                <p>
                  <FormattedMessage
                    id={selectedProject.detailsId}
                    defaultMessage={selectedProject.detailsDefault}
                  />
                </p>
                <div className="eins-modal-text-2">
                  <span>{selectedProject.linkLabel}:</span>{' '}
                  <a
                    href={selectedProject.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleLiveDemoClick(selectedProject)}
                  >
                    {selectedProject.linkUrl}
                  </a>
                  <button
                    type="button"
                    className="custom-btn btn-codigo"
                    style={{ marginLeft: '1rem', minHeight: '3.4rem', padding: '0.5rem 1.2rem' }}
                    onClick={() => handleCopyLink(selectedProject)}
                  >
                    {copiedId === selectedProject.id ? 'Copied!' : 'Copy URL'}
                  </button>
                </div>
                <div className="eins-modal-text-3">
                  <span>
                    <FormattedMessage id="projects-tec" defaultMessage="Used technology:" />
                  </span>
                  <div className="eins-modal-tec">
                    {selectedProject.tech.map((item) => (
                      <img key={item.name} src={item.icon} alt={item.name} title={item.name} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ScrollToTop />

      <Footer />
    </div>
  );
};

export default ProjectPage;