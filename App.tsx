import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ChatPanel from './components/ChatPanel';
import RightPanel from './components/RightPanel';
import { C4Level, ChatMessage } from './types';
import { encodePlantUML } from './utils/plantUMLEncoder';
import { generateDiagramCode } from './services/geminiService';

function App() {
  const [c4Level, setC4Level] = useState<C4Level>(C4Level.Context);
  const [plantUMLCode, setPlantUMLCode] = useState<string>('');
  const [diagramUrl, setDiagramUrl] = useState<string>('');
  const [prompt, setPrompt] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const updateDiagramUrl = useCallback(async (code: string) => {
    if (code) {
      try {
        const encoded = await encodePlantUML(code);
        if (encoded) {
          setDiagramUrl(`https://www.plantuml.com/plantuml/svg/${encoded}`);
        } else if (code.trim() === '') {
          setDiagramUrl('');
        }
      } catch (e) {
        console.error("Error encoding/updating diagram", e);
        setError("Could not render the diagram from the generated code.");
      }
    } else {
      setDiagramUrl('');
    }
  }, []);

  useEffect(() => {
    updateDiagramUrl(plantUMLCode);
  }, [plantUMLCode, updateDiagramUrl]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt || isLoading) return;

    setIsLoading(true);
    setError(null);
    const userMessage: ChatMessage = { role: 'user', content: prompt };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    

    try {
      const newCode = await generateDiagramCode(prompt, c4Level, plantUMLCode, newMessages);
      setPlantUMLCode(newCode);
      setPrompt(''); 
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8 flex flex-col md:flex-row gap-6">
        <div className="md:w-1/2 lg:w-5/12 flex flex-col md:h-[calc(100vh-100px)] min-h-[70vh]">
          <ChatPanel
            c4Level={c4Level}
            onLevelChange={setC4Level}
            messages={messages}
            prompt={prompt}
            onPromptChange={setPrompt}
            onSubmit={handleSubmit}
            isLoading={isLoading}
            error={error}
          />
        </div>
        <div className="md:w-1/2 lg:w-7/12 flex flex-col md:h-[calc(100vh-100px)] min-h-[70vh]">
          <RightPanel 
            diagramUrl={diagramUrl}
            plantUMLCode={plantUMLCode}
            onCodeChange={setPlantUMLCode}
            isLoading={isLoading}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
