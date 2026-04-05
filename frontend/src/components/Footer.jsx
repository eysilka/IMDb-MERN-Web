import React from "react";

const Footer = () => (
    <footer>
        <div className="container text-center" style={{ paddingTop: 20, paddingBottom: 24 }}>
            <h2 style={{ marginBottom: 8 }}>IMDb</h2>
            <p style={{ marginBottom: 12 }} className="small-muted">245 Main Street, Suite 500, Los Angeles, CA 90064, USA</p>
            <a href="https://www.imdb.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                Visit IMDb
            </a>
            <div style={{ marginTop: 18 }} className="small-muted">&copy; {new Date().getFullYear()} IMDb. All rights reserved.</div>
        </div>
    </footer>
);

export default Footer;