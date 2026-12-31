export type PromptCategory =
    | "philosophy"
    | "ethics"
    | "society"
    | "technology"
    | "science"
    | "politics"
    | "education"
    | "psychology"
    | "personal"
    | "culture";

export interface Prompt {
    id: number;
    question: string;
    categories: PromptCategory[];
}