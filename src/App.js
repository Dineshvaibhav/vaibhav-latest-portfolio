import React, { useState, useEffect } from 'react';
import {
    Route,
    Routes,
} from "react-router-dom";
import './App.css';

/* Pages */
import Home from "./pages/Home/HomePage";
import About from "./pages/About/AboutPage";
import Services from "./pages/Service/ServicesPage";
import Project from "./pages/Project/ProjectPage";
import ContactPage from "./pages/Contact/ContactPage";

import RouterScrollTop from "./components/ScrollToTop/RouterScrollTop";

function App() {
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setLoading(false);
        }, 4000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <RouterScrollTop />
            {
                loading ?
                    <div className='loading-pag'>
                        <div className="loader">
                            <span>Dinesh Vaibhav</span>
                            <span>Dinesh Vaibhav</span>
                        </div>
                    </div>
                    :
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/service" element={<Services />} />
                        <Route path="/project" element={<Project />} />
                        <Route path="/contact" element={<ContactPage />} />
                    </Routes>
            }
        </>
    );
}

export default App;
