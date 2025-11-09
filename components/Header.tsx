
import React from 'react';
import { RobotIcon } from './icons/RobotIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700/50 p-4 sticky top-0 z-10">
      <div className="container mx-auto flex items-center gap-3">
        <RobotIcon className="w-8 h-8 text-cyan-400" />
        <h1 className="text-2xl font-bold text-white">
          C4 AI <span className="text-cyan-400">Diagrammer</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
