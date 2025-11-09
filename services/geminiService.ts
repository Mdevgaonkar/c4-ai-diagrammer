import { GoogleGenAI } from "@google/genai";
import { C4Level, ChatMessage } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateDiagramCode = async (
  prompt: string,
  c4level: C4Level,
  currentCode: string,
  chatHistory: ChatMessage[]
): Promise<string> => {

  const historyText = chatHistory.map(m => `User: ${m.content}`).join('\n');

  const fullPrompt = `
You are an expert system architect specializing in C4 modeling. 
Your task is to generate C4-PlantUML code based on user descriptions from a conversation.
You MUST only output the PlantUML code block, without any surrounding text, explanations, or markdown fences like \`\`\`plantuml ... \`\`\`.
Adhere strictly to the C4-PlantUML syntax. Ensure you include the correct C4 stdlib import for the requested level. For example, for a Container diagram, use "!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Container.puml".

The user wants a "${c4level}" diagram.

Here is the conversation history so far:
${historyText}

Here is the current C4-PlantUML code:
\`\`\`plantuml
${currentCode}
\`\`\`

Based on the current code and conversation history, update the diagram with the latest user request: "${prompt}"

If the current code is empty or the user asks to start over, create a new diagram from scratch based on the request.
Only output the final, complete C4-PlantUML code.
If updating, intelligently merge the new request into the existing diagram structure.
`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: fullPrompt,
    });
    const text = response.text;
    
    // Clean up the response to ensure it's valid PlantUML code
    let code = text.replace(/^```plantuml\n?/, '').replace(/```$/, '').trim();
    if (!code.startsWith('@startuml')) {
        code = `@startuml\n${code}`;
    }
    if (!code.endsWith('@enduml')) {
        code = `${code}\n@enduml`;
    }
    return code;

  } catch (error) {
    console.error("Error generating diagram code:", error);
    throw new Error("Failed to generate diagram from AI. Please check your API key and try again.");
  }
};
