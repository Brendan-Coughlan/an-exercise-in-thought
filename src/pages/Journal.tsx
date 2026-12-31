import "./Journal.css";
import { Link } from "react-router-dom";

export default function Journal() {
  return (
    <section className="page journal-page">
      <header className="page-header">
        <h1 className="page-title">Your journal</h1>

        <p className="page-description">
          A record of your thoughts over time.
        </p>
      </header>

      <div className="journal-stats">
        <div className="journal-stat">
          <span className="stat-value">0</span>
          <span className="stat-label">Entries</span>
        </div>

        <div className="journal-stat">
          <span className="stat-value">0</span>
          <span className="stat-label">Words written</span>
        </div>
      </div>

      <div className="journal-empty">
        <h2>A blank page awaits.</h2>

        <p>
          Your written responses will appear here.
          Begin with today's exercise.
        </p>

        <Link to="/" className="button button-primary">
          Start writing
        </Link>
      </div>

      <aside className="journal-account-note">
        <p>
          Create an account to keep your journal backed
          up and access it from other devices.
        </p>

        <Link to="/register">Create an account</Link>
      </aside>
    </section>
  );
}