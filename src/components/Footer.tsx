import { Link } from "react-router-dom";

import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-identity">
          <p className="footer-copyright">
            © {year} An Exercise in Thought
          </p>

          <p className="footer-attribution">
            A project by{" "}
            <a href="https://corvianlabs.io">
              Corvian Labs
            </a>
          </p>
        </div>

        <nav
          className="footer-nav"
          aria-label="Footer navigation"
        >
          <Link to="/about">About</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/feedback">Feedback</Link>
        </nav>
      </div>
    </footer>
  );
}