import { getAllPrompts } from "../features/prompts/promptService";

export default function Prompts() {
  return (
    <section>
      <h1>Prompts</h1>
      <p>Explore questions that challenge your thinking.</p>
      <ul>
        {getAllPrompts().map((prompt, index) => (
          <li key={index}>{prompt.id.toString().padStart(3, "0")}: {prompt.question}</li>
        ))}
      </ul>
    </section>
  );
}