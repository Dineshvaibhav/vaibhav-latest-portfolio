import React from 'react';
import './ContactPage.css';

/* Component */
import HeaderPage from '../../components/Header/HeaderPage';
import Footer from '../../components/Footer/Footer';
import ParticleBackground from '../../components/ParticlesBg/ParticleBackground';
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';
import Contact from '../../components/Main/Contact';

const ContactPage = () => {
  return (
    <div>
      <HeaderPage />

      <ParticleBackground />

      <main className="contact-page">
        <Contact />
      </main>

      <ScrollToTop />

      <Footer />
    </div>
  );
};

export default ContactPage;
