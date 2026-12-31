import promptData from "../../data/prompts.json";
import type { Prompt, PromptCategory } from "./promptTypes";

const prompts = promptData as Prompt[];

export function getAllPrompts(): Prompt[] {
    return [...prompts];
}

export function getPromptById(id: number): Prompt | undefined {
    return prompts.find((prompt) => prompt.id === id);
}

export function getPromptsByCategory(
    category: PromptCategory
): Prompt[] {
    return prompts.filter((prompt) =>
        prompt.categories.includes(category)
    );
}

export function getRandomPrompt(): Prompt | undefined {
    const index = Math.floor(Math.random() * prompts.length);

    return prompts[index];
}

export function getDailyPrompt(date: Date): Prompt {
    const index = date.getDate() % prompts.length;

    return prompts[index];
}