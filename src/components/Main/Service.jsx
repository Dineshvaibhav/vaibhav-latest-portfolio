import React from 'react';
import '../../pages/Service/ServicesPage.css';
import { Link } from 'react-router-dom';
import { ButtomGet } from '../ButtomGet/ButtomGet';
import ServiceCards from './ServiceCards';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const Service = () => (
    <section className="servicios" id="servicios">
        <h2 className="heading">
            <FormattedMessage
                id='services'
                defaultMessage='Services'
            />
        </h2>
        <ServiceCards />
        <div className='portafolio-btn'>
            <Link to="/service">
                <ButtomGet />
            </Link>
        </div>
    </section>
);

export default React.memo(Service);
