import React, { useState } from 'react';
import './App.css';

function App() {
  const [showSurprise, setShowSurprise] = useState(false);

  return (
    <div className="app-container">
      {!showSurprise ? (
        <div className="site">
          <header className="site-header">
            <div className="header-inner">
              <div className="logo-block">
                <svg className="seal-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#d4af37" strokeWidth="3" />
                  <circle cx="50" cy="50" r="36" fill="none" stroke="#d4af37" strokeWidth="1.5" />
                  <path d="M50 20 L62 45 L88 48 L68 65 L74 90 L50 76 L26 90 L32 65 L12 48 L38 45 Z" fill="#d4af37" />
                </svg>
                <div>
                  <div className="country-name">Republic of Gapla</div>
                  <div className="dept-name">Ministry of Citizenship and Immigration</div>
                </div>
              </div>
              <div className="ref-block">
                <span className="ref-label">Reference Number</span>
                <span className="ref-value">GAP-2026-004471</span>
              </div>
            </div>
          </header>

          <nav className="site-nav">
            <span>Application Status</span>
            <span>Citizenship Benefits</span>
            <span>Required Documents</span>
            <span>Contact Office</span>
          </nav>

          <main className="site-main">
            <div className="status-banner">
              <span className="status-dot" />
              Application Status: Approved
            </div>

            <h1>Notice of Citizenship Approval</h1>
            <p className="intro-text">
              Following a thorough review of your application by the National Citizenship
              Board, we are pleased to inform you that your request has been approved.
              You have officially been granted full citizenship of the Republic of Gapla,
              effective as of the date of this notice.
            </p>

            <section className="info-grid">
              <div className="info-card">
                <h3>Applicant Status</h3>
                <p>Approved — Full Citizenship</p>
              </div>
              <div className="info-card">
                <h3>Processing Office</h3>
                <p>Central Bureau, Gapla City</p>
              </div>
              <div className="info-card">
                <h3>Document Delivery</h3>
                <p>3–5 business days</p>
              </div>
              <div className="info-card">
                <h3>Citizenship Class</h3>
                <p>Category A — Standard</p>
              </div>
            </section>

            <section className="benefits-section">
              <h2>Summary of Citizenship Benefits</h2>
              <ul className="benefits-list">
                <li>Right to hold a Gapla passport and travel under its protection</li>
                <li>Eligibility to vote and stand for office in national elections</li>
                <li>Access to national healthcare and social services</li>
                <li>Right of residence in all territories of the Republic</li>
              </ul>
            </section>

            <section className="next-steps">
              <h2>Next Steps</h2>
              <p>
                To proceed with the issuance of your official documentation, please review
                and confirm the details of your application below.
              </p>
              <button className="next-button" onClick={() => setShowSurprise(true)}>
                View Citizenship Details
              </button>
            </section>
          </main>

          <footer className="site-footer">
            Ministry of Citizenship and Immigration — Republic of Gapla
          </footer>
        </div>
      ) : (
        <div className="site">
          <header className="site-header alert-header">
            <div className="header-inner">
              <div className="logo-block">
                <svg className="seal-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff" strokeWidth="3" />
                  <circle cx="50" cy="50" r="36" fill="none" stroke="#ffffff" strokeWidth="1.5" />
                  <path d="M50 20 L62 45 L88 48 L68 65 L74 90 L50 76 L26 90 L32 65 L12 48 L38 45 Z" fill="#ffffff" />
                </svg>
                <div>
                  <div className="country-name">Republic of Gapla</div>
                  <div className="dept-name">Ministry of Citizenship and Immigration</div>
                </div>
              </div>
            </div>
          </header>

          <main className="site-main surprise-main">
            <img src="/imagine.png" alt="reaction" className="surprise-image" />
            <h1 className="surprise-text">Ba Mihnea, ce credeai ba baiatule?</h1>
            <h2 className="surprise-subtext">De unde ma, Gapla?</h2>
          </main>

          <footer className="site-footer">
            Ministry of Citizenship and Immigration — Republic of Gapla
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;