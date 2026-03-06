import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <h1>Online Event E-Certificate System</h1>
        <p>
          Generate • Download • Verify certificates digitally  
          <br />
          Secure • Fast • Paperless
        </p>

        <div className="hero-buttons">
          <Link to="/verify" className="btn-primary">
            Verify Certificate
          </Link>

          <Link to="/admin/login" className="btn-secondary">
            Admin Login
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Why Choose This System?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>🎓 College Friendly</h3>
            <p>
              Designed specially for colleges and universities
              to manage multiple events easily.
            </p>
          </div>

          <div className="feature-card">
            <h3>🔐 Secure & Authentic</h3>
            <p>
              Each certificate has a unique ID that can be
              publicly verified.
            </p>
          </div>

          <div className="feature-card">
            <h3>📄 One Template</h3>
            <p>
              Use a single certificate template for all events
              with dynamic data replacement.
            </p>
          </div>

          <div className="feature-card">
            <h3>⚡ Fast & Digital</h3>
            <p>
              No printing, no manual distribution —
              instant PDF certificates.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps">
        <h2>How It Works</h2>

        <div className="step-list">
          <div className="step">1️⃣ Admin creates an event</div>
          <div className="step">2️⃣ Participants are added</div>
          <div className="step">3️⃣ Certificates are generated</div>
          <div className="step">4️⃣ Students download PDFs</div>
          <div className="step">5️⃣ Anyone can verify online</div>
        </div>
      </section>

      {/* TRUST / STATS */}
      <section className="stats">
        <div>
          <h3>100%</h3>
          <p>Digital Process</p>
        </div>
        <div>
          <h3>0%</h3>
          <p>Fake Certificates</p>
        </div>
        <div>
          <h3>24×7</h3>
          <p>Public Verification</p>
        </div>
      </section>
    </div>
  );
}