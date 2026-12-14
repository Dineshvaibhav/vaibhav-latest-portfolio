import React, { useState, useEffect } from 'react';
import '../../pages/Project/ProjectPage.css';
import { Link } from 'react-router-dom';
import { ButtomGet } from '../ButtomGet/ButtomGet';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

/* Swiper */
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper';

/* Img */
const proyectImg = require.context('../../img', true);

const Project = () => {
    const [activeFeedback, setActiveFeedback] = useState('');

    useEffect(() => {
        if (!activeFeedback) return;
        const timer = setTimeout(() => setActiveFeedback(''), 2600);
        return () => clearTimeout(timer);
    }, [activeFeedback]);

    const handleDemoClick = (projectTitle) => {
        setActiveFeedback(`Opening ${projectTitle} live demo...`);
    };

    return (
        <section className="proyectos" id="proyectos">
            <h2 className="heading">
                <FormattedMessage
                    id='projects'
                    defaultMessage='Projects'
                />
            </h2>

            {activeFeedback && (
                <div style={{ textAlign: 'center', marginBottom: '2rem' }} role="status" aria-live="polite">
                    <span className="ui-feedback-pill">{activeFeedback}</span>
                </div>
            )}

            <div className="proyect-site" data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="2000">
                <Swiper
                    spaceBetween={30}
                    rewind={true}
                    initialSlide={1}
                    slideToClickedSlide={true}
                    grabCursor={true}
                    centeredSlides={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[Pagination, Autoplay]}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                    className='proyectos-slider mySwiper'
                >
                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./proyecto-app-18.png`)}
                            alt='AI Interview Coach'
                        />
                        <div className="content">
                            <h3>AI Interview Coach</h3>
                            <p>
                                <FormattedMessage
                                    id='projects-info-1-p1'
                                    defaultMessage='AI-powered interview preparation platform with guided practice and feedback.'
                                />
                            </p>
                            <p className="tecnologias">
                                React
                                <span> -</span> JavaScript
                                <span> -</span> HTML
                                <span> -</span> CSS
                            </p>
                            <a
                                href="https://ai-interview-coach-ten-mu.vercel.app/"
                                className="custom-btn btn"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => handleDemoClick('AI Interview Coach')}
                            >
                                <span>Live Demo</span>
                            </a>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./proyecto-app-17.png`)}
                            alt='Expense Tracker'
                        />
                        <div className="content">
                            <h3>Expense Tracker</h3>
                            <p>
                                <FormattedMessage
                                    id='projects-info-2-p1'
                                    defaultMessage='Personal finance web app to track expenses, categories, and budgets in real time.'
                                />
                            </p>
                            <p className="tecnologias">
                                React
                                <span> -</span> JavaScript
                                <span> -</span> HTML
                                <span> -</span> CSS
                            </p>
                            <a
                                href="https://expense-tracker-theta-one-16.vercel.app/"
                                className="custom-btn btn"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => handleDemoClick('Expense Tracker')}
                            >
                                <span>Live Demo</span>
                            </a>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide className='caja'>
                        <img
                            src={proyectImg(`./proyecto-app-13.jpg`)}
                            alt='Nova AI Autonomous Platform'
                        />
                        <div className="content">
                            <h3>Nova AI Autonomous Platform</h3>
                            <p>
                                <FormattedMessage
                                    id='projects-info-3-p1'
                                    defaultMessage='Autonomous AI agent and workflow orchestration platform for multi-step automation.'
                                />
                            </p>
                            <p className="tecnologias">
                                JavaScript
                                <span> -</span> TypeScript
                                <span> -</span> Node.js
                                <span> -</span> React
                            </p>
                            <a
                                href="https://nova-ai-autonomous-platform.vercel.app/"
                                className="custom-btn btn"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => handleDemoClick('Nova AI Autonomous Platform')}
                            >
                                <span>Live Demo</span>
                            </a>
                        </div>
                    </SwiperSlide>
                </Swiper>
                <div className="swiper-pagination"></div>
            </div>
            <div className='portafolio-btn'>
                <Link to="/project">
                    <ButtomGet />
                </Link>
            </div>
        </section>
    );
};

export default React.memo(Project);