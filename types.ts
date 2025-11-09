export enum C4Level {
  Context = "Context (Level 1)",
  Container = "Container (Level 2)",
  Component = "Component (Level 3)",
  Code = "Code (Level 4)",
}

export interface ChatMessage {
  role: 'user';
  content: string;
}
