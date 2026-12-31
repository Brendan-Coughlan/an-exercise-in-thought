import { getDailyPrompt } from "../features/prompts/promptService";

export default function Today() {
  return (
    <section>
      <h1>Today's Exercise</h1>
      <p>Take a moment to think, reflect, and write.</p>
      <p>{getDailyPrompt(new Date()).question}</p>
    </section>
  );
}