import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import imdbIcon from '../assets/imdb-icon.jpg';

const NavBar = () => {
    const [shrink, setShrink] = useState(false);
    const lastScrollY = useRef(window.scrollY);
    const ticking = useRef(false);

    useEffect(() => {
        const handleScroll = () => {
            const current = window.scrollY;
            if (!ticking.current) {
                window.requestAnimationFrame(() => {
                    // If user scrolls up (current < last) and we've scrolled past a small offset, shrink
                    if (current < lastScrollY.current && current > 50) {
                        setShrink(true);
                    } else {
                        setShrink(false);
                    }
                    lastScrollY.current = current;
                    ticking.current = false;
                });
                ticking.current = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${shrink ? 'navbar-shrink' : ''}`}>
            <div className="navbar-content container">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <img src={imdbIcon} alt="IMDB Logo" className="navbar-logo" />
                    <span className="navbar-title">IMDB Project</span>
                </div>
                <div className="navbar-links">
                    <Link to="/">Home</Link>
                    <Link to="/movies">Movies</Link>
                    <Link to="/about">About</Link>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;