import React from 'react';
import MensajeIngles from './../language/en.json';
import { IntlProvider } from 'react-intl';

const langContext = React.createContext();

const LangProvider = ({ children }) => {
    return (
        <langContext.Provider value={{ locale: 'en-US' }}>
            <IntlProvider locale="en-US" messages={MensajeIngles}>
                {children}
            </IntlProvider>
        </langContext.Provider>
    );
};

export { LangProvider, langContext };
