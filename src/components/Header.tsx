import { Link } from "react-router-dom";
import Navigation from "./Navigation";

import "./Header.css";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="header-brand">
          An Exercise in Thought
        </Link>

        <Navigation />

        <div className="header-actions">
          <Link to="/login" className="sign-in-link">
            Sign in
          </Link>
        </div>
      </div>
    </header>
  );
}