import React, { useState } from 'react';
import DiagramPanel from './DiagramPanel';
import CodeEditor from './CodeEditor';
import { DiagramIcon } from './icons/DiagramIcon';
import { CodeIcon } from './icons/CodeIcon';

interface RightPanelProps {
  diagramUrl: string;
  plantUMLCode: string;
  onCodeChange: (code: string) => void;
  isLoading: boolean;
}

type ActiveTab = 'diagram' | 'code';

const RightPanel: React.FC<RightPanelProps> = ({ diagramUrl, plantUMLCode, onCodeChange, isLoading }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('diagram');

  const tabButtonClasses = (tab: ActiveTab) => 
    `flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${
      activeTab === tab 
      ? 'border-cyan-400 text-cyan-400' 
      : 'border-transparent text-gray-400 hover:text-white hover:border-gray-500'
    }`;

  return (
    <div className="flex flex-col h-full bg-gray-800/50 border border-gray-700/50 rounded-lg overflow-hidden">
      <div className="flex border-b border-gray-700 px-4">
        <button className={tabButtonClasses('diagram')} onClick={() => setActiveTab('diagram')}>
          <DiagramIcon className="w-5 h-5" />
          Diagram
        </button>
        <button className={tabButtonClasses('code')} onClick={() => setActiveTab('code')}>
          <CodeIcon className="w-5 h-5" />
          Code
        </button>
      </div>
      <div className="flex-grow relative">
        {activeTab === 'diagram' && (
          <div className="absolute inset-0">
            <DiagramPanel diagramUrl={diagramUrl} isLoading={isLoading} />
          </div>
        )}
        {activeTab === 'code' && (
          <div className="absolute inset-0 p-4">
             <CodeEditor code={plantUMLCode} onCodeChange={onCodeChange} disabled={isLoading} />
          </div>
        )}
      </div>
    </div>
  );
};

export default RightPanel;
