export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* BRAND */}
        <div className="footer-section">
          <h3>VK-Certificates Platform</h3>
          <p>
            A secure digital platform to generate, download, and verify
            event certificates online.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/verify">Verify Certificate</a></li>
            <li><a href="/admin-login">Admin Login</a></li>
            <li><a href="/student-login">Student Login</a></li>
          </ul>
        </div>

        {/* TRUST */}
        <div className="footer-section">
          <h4>Trust & Security</h4>
          <p>
            ✔ Each certificate has a unique ID  
            <br />
            ✔ Public verification supported  
            <br />
            ✔ Paperless & eco-friendly
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} VK-Certificates Platform | All Rights Reserved
      </div>
    </footer>
  );
}