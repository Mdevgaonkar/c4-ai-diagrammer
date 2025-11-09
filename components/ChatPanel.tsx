import React, { useEffect, useRef } from 'react';
import { C4Level, ChatMessage } from '../types';
import { UserIcon } from './icons/UserIcon';
import { RobotIcon } from './icons/RobotIcon';

interface ChatPanelProps {
  c4Level: C4Level;
  onLevelChange: (level: C4Level) => void;
  messages: ChatMessage[];
  prompt: string;
  onPromptChange: (prompt: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  error: string | null;
}

const ChatPanel: React.FC<ChatPanelProps> = ({
  c4Level,
  onLevelChange,
  messages,
  prompt,
  onPromptChange,
  onSubmit,
  isLoading,
  error,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);


  return (
    <div className="flex flex-col h-full bg-gray-800/50 border border-gray-700/50 rounded-lg overflow-hidden">
      <div className="p-4 border-b border-gray-700">
        <label htmlFor="c4level" className="block text-sm font-medium text-gray-300 mb-2">
          C4 Diagram Level
        </label>
        <select
          id="c4level"
          value={c4Level}
          onChange={(e) => onLevelChange(e.target.value as C4Level)}
          className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-cyan-500 focus:border-cyan-500"
          disabled={isLoading}
        >
          {Object.values(C4Level).map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-grow p-4 overflow-y-auto">
        {messages.length === 0 ? (
           <div className="flex flex-col items-center justify-center h-full text-gray-500 text-center">
            <RobotIcon className="w-16 h-16 mb-4"/>
            <h3 className="text-xl font-semibold">Welcome to C4 AI Diagrammer</h3>
            <p className="mt-2 max-w-sm">Start by describing your system in the chat box below. For example: "Create a context diagram for an e-commerce system."</p>
           </div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className="flex items-start gap-3 mb-6 animate-fade-in">
              <div className="bg-gray-700 rounded-full p-2">
                <UserIcon className="w-6 h-6 text-gray-300 flex-shrink-0" />
              </div>
              <div className="bg-gray-700/60 p-4 rounded-lg text-gray-200 prose prose-invert prose-p:my-0 max-w-full">
                <p>{msg.content}</p>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-700 bg-gray-800">
        {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-md mb-3 text-sm">{error}</div>}
        <form onSubmit={onSubmit}>
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => onPromptChange(e.target.value)}
              placeholder="Describe your system or desired changes..."
              className="flex-grow bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:ring-cyan-500 focus:border-cyan-500 disabled:opacity-50"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !prompt}
              className="bg-cyan-600 text-white font-bold py-2 px-4 rounded-md hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors flex items-center"
            >
              {isLoading ? (
                 <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating
                 </>
              ) : "Generate"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatPanel;
