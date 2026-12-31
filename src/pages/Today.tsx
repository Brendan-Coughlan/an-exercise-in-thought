import "./Today.css"
import { getDailyPrompt } from "../features/prompts/promptService";
import { useState } from "react";

export default function Today() {
  const [response, setResponse] = useState("");
  const prompt = getDailyPrompt(new Date());

  const wordCount = response.trim() ? response.trim().split(/\s+/).length : 0;

  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <section className="page today-page">
      <div className="daily-prompt">
        <p className="prompt-date">{date}</p>

        <p className="prompt-label">
          Daily Exercise · {prompt.id.toString().padStart(3, "0")}
        </p>

        <h1 className="prompt-question">
          {prompt.question}
        </h1>

        <div className="prompt-categories">
          <span className="category-tag">Technology</span>
          <span className="category-tag">Philosophy</span>
          <span className="category-tag">Society</span>
        </div>
      </div>

      <div className="writing-area">
        <textarea
          className="writing-editor"
          aria-label="Your response"
          placeholder="Begin writing your thoughts..."
          value={response}
          onChange={(e) => setResponse(e.target.value)}
        />

        <div className="writing-toolbar">
          <span className="metadata">
            {wordCount} {wordCount === 1 ? "word" : "words"}
          </span>

          <button
            className="button button-primary"
            disabled
          >
            Save response
          </button>
        </div>
      </div>

      <p className="writing-note">
        Take your time. There is no single correct answer.
      </p>
    </section>
  );
}