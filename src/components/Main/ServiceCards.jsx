import React from 'react';
import { FormattedMessage } from 'react-intl';

const SERVICES = [
    {
        id: 'ui-ux-design',
        iconClass: 'fas fa-drafting-compass',
        titleId: 'service-design',
        titleDefault: 'UI/UX & Web Design',
        descriptionId: 'service-design-info',
        descriptionDefault: 'Designing clean, responsive, and user-centered web interfaces with strong visual hierarchy and smooth interactions.',
        delay: 200,
    },
    {
        id: 'fullstack-development',
        iconClass: 'fas fa-laptop-code',
        titleId: 'service-development',
        titleDefault: 'Full-Stack Web Development',
        descriptionId: 'service-development-info',
        descriptionDefault: 'Building fast, scalable web applications from front-end React interfaces to Node.js and Express back-end APIs.',
        delay: 300,
    },
    {
        id: 'ai-solutions',
        iconClass: 'fas fa-robot',
        titleId: 'service-ai',
        titleDefault: 'AI Solutions & Integrations',
        descriptionId: 'service-ai-info',
        descriptionDefault: 'Developing practical AI-powered features, autonomous workflows, and smart assistants tailored to real user needs.',
        delay: 400,
    },
    {
        id: 'product-strategy',
        iconClass: 'fas fa-chart-line',
        titleId: 'service-strategy',
        titleDefault: 'Product & Business Strategy',
        descriptionId: 'service-strategy-info',
        descriptionDefault: 'Bridging technical execution with business development thinking to turn ideas into impactful, market-ready products.',
        delay: 500,
    },
];

const ServiceCards = () => (
    <div className="row">
        {SERVICES.map((service) => (
            <div
                className="columns"
                key={service.id}
                data-aos="fade-up"
                data-aos-delay={service.delay}
            >
                <i className={service.iconClass} aria-hidden="true"></i>
                <h3>
                    <FormattedMessage
                        id={service.titleId}
                        defaultMessage={service.titleDefault}
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id={service.descriptionId}
                        defaultMessage={service.descriptionDefault}
                    />
                </p>
            </div>
        ))}
    </div>
);

export default React.memo(ServiceCards);
