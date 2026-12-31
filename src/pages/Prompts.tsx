import "./Prompts.css";
import { getAllPrompts } from "../features/prompts/promptService";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Prompts() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const prompts = getAllPrompts();

  const categories = [...new Set(prompts.flatMap((prompt) => prompt.categories))].sort();

  const filteredPrompts = prompts.filter((prompt) => {
    const matchesSearch = prompt.question
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" ||
      prompt.categories.some((value) => value === category);

    return matchesSearch && matchesCategory;
  });
  return (
    <section className="page prompts-page">
      <header className="page-header">
        <h1 className="page-title">Explore prompts</h1>

        <p className="page-description">
          Questions to challenge your assumptions and
          broaden your perspective.
        </p>
      </header>

      <div className="prompt-filters">
        <input
          type="search"
          className="prompt-search"
          aria-label="Search prompts"
          placeholder="Search prompts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="category-filter"
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() +
                category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <p className="metadata">
        {filteredPrompts.length} prompts
      </p>

      <ul className="prompt-list">
        {filteredPrompts.map((prompt) => (
          <li key={prompt.id} className="prompt-list-item">
            <Link
              to={`/prompts/${prompt.id}`}
              className="prompt-list-link"
            >
              <span className="prompt-number">
                {String(prompt.id).padStart(3, "0")}
              </span>

              <div className="prompt-list-content">
                <h2>{prompt.question}</h2>

                <div className="prompt-categories">
                  {prompt.categories.map((category) => (
                    <span
                      key={category}
                      className="category-tag"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>

      {filteredPrompts.length === 0 && (
        <p className="page-description">
          No matching prompts found.
        </p>
      )}
    </section>
  );
}