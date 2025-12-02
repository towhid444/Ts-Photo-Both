import React from 'react';
import { Profession } from '../types';
import { CheckCircle2 } from 'lucide-react';

interface ProfessionSelectorProps {
  professions: Profession[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const ProfessionSelector: React.FC<ProfessionSelectorProps> = ({ professions, selectedId, onSelect }) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-700 mb-3">
        ২. পেশা নির্বাচন করুন (Select Profession)
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {professions.map((prof) => (
          <button
            key={prof.id}
            onClick={() => onSelect(prof.id)}
            className={`relative p-3 rounded-xl border text-left transition-all duration-200 flex flex-col items-center gap-2 hover:shadow-md ${
              selectedId === prof.id
                ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600'
                : 'border-slate-200 bg-white hover:border-indigo-300'
            }`}
          >
            <span className="text-3xl">{prof.icon}</span>
            <span className={`text-sm font-medium text-center ${selectedId === prof.id ? 'text-indigo-900' : 'text-slate-700'}`}>
              {prof.title.split('(')[0]}
            </span>
            {selectedId === prof.id && (
              <div className="absolute top-1 right-1 text-indigo-600">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
