import React from 'react';
import './ServicesPage.css';

/* Component */
import HeaderPage from '../../components/Header/HeaderPage';
import Footer from '../../components/Footer/Footer';
import ParticleBackground from '../../components/ParticlesBg/ParticleBackground';
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';
import ServiceCards from '../../components/Main/ServiceCards';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const Services = () => {
  return (
    <div>
      <HeaderPage />

      <ParticleBackground />

      <main className="service-page">
        <section className="servicios" id="servicios">
          <h1 className="heading">
            <FormattedMessage
              id='services'
              defaultMessage='Services'
            />
          </h1>
          <ServiceCards />
        </section>
      </main>

      <ScrollToTop />

      <Footer />
    </div>
  );
};

export default Services;
