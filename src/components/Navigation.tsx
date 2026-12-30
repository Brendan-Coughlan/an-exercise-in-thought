import { NavLink } from "react-router-dom";

import "./Navigation.css";

const links = [
  { path: "/", label: "Today" },
  { path: "/prompts", label: "Prompts" },
  { path: "/journal", label: "Journal" },
];

export default function Navigation() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <ul className="nav-list">
        {links.map((link) => (
          <li key={link.path} className="nav-item">
            <NavLink
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}