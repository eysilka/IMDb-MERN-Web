import React from 'react';

const About = () => {
  return (
    <main className="container">
      <div className="add-form">
        <h1 style={{ marginBottom: 8 }}>About This Project</h1>
        <p className="small-muted" style={{ marginBottom: 12 }}>A small IMDb-style demo app built for learning purposes. It demonstrates a React frontend (Vite) communicating with an Express + Sequelize backend.</p>

        <div style={{ display: 'grid', gap: 8 }}>
          <div>
            <strong>Features:</strong>
            <ul style={{ marginTop: 6 }}>
              <li>List, add, update, and delete shows</li>
              <li>Client-side routing with `react-router-dom`</li>
              <li>API calls using axios instance</li>
            </ul>
          </div>

          <div>
            <strong>Contact</strong>
            <p className="small-muted">Questions or feedback? Open an issue or reach out via the repo.</p>
          </div>

          <div>
            <strong>Credits</strong>
            <p className="small-muted">Built with React, Vite, Express, Sequelize, and MySQL.</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
