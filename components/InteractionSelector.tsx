import React from 'react';
import type { Interaction } from '../types';
import { ArrowUpTrayIcon, HeartIcon } from './icons';

interface InteractionSelectorProps {
  selectedInteraction: Interaction;
  onSelect: (interaction: Interaction) => void;
}

const interactions: { type: Interaction; label: string; icon: React.FC<React.SVGProps<SVGSVGElement>> }[] = [
  { type: 'hug', label: 'Abraçando', icon: HeartIcon },
  { type: 'carry', label: 'Carregando no colo', icon: ArrowUpTrayIcon },
];

export const InteractionSelector: React.FC<InteractionSelectorProps> = ({ selectedInteraction, onSelect }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {interactions.map(({ type, label, icon: Icon }) => (
        <button
          key={type}
          onClick={() => onSelect(type)}
          className={`flex flex-col items-center justify-center text-center p-4 rounded-lg border-2 transition-all duration-300 ease-in-out transform focus:outline-none focus:ring-4 focus:ring-purple-500/50
            ${selectedInteraction === type ? 'border-purple-500 bg-purple-500/10 scale-105' : 'border-gray-600 bg-gray-700/50 hover:border-purple-400 hover:scale-105'}`}
        >
          <Icon className="w-8 h-8 mb-2" />
          <span className="font-semibold">{label}</span>
        </button>
      ))}
    </div>
  );
};