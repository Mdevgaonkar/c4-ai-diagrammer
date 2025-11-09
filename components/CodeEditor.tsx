
import React from 'react';

interface CodeEditorProps {
  code: string;
  onCodeChange: (newCode: string) => void;
  disabled?: boolean;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ code, onCodeChange, disabled = false }) => {
  return (
    <div className="relative h-full">
      <textarea
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        disabled={disabled}
        className="w-full h-full p-4 bg-gray-900 border border-gray-700 rounded-lg text-gray-300 font-mono text-sm resize-none focus:ring-2 focus:ring-cyan-500 focus:outline-none"
        placeholder="Your C4-PlantUML code will appear here..."
        spellCheck="false"
      />
    </div>
  );
};

export default CodeEditor;
