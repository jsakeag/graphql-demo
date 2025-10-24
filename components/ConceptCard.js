'use client';

import React from 'react';
import { Book, Code, Zap } from 'lucide-react';

const iconMap = {
  Book: Book,
  Code: Code,
  Zap: Zap
};

export default function ConceptCard({ concept, isSelected, onClick }) {
  const IconComponent = iconMap[concept.icon] || Code;
  
  return (
    <div
      onClick={onClick}
      className={`bg-slate-800 rounded-lg p-6 cursor-pointer transition-all hover:scale-105 hover:shadow-xl ${
        isSelected ? 'ring-2 ring-purple-500' : ''
      }`}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="text-purple-400">
          <IconComponent className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-semibold">{concept.title}</h3>
      </div>
      <p className="text-gray-400 text-sm">{concept.description}</p>
    </div>
  );
}