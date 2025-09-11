import React from 'react';
import { ChevronDown } from 'lucide-react';
import { StyleOption } from '../types/suit';

interface StyleSelectorProps {
  label: string;
  options: StyleOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({
  label,
  options,
  selectedValue,
  onSelect,
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700">{label}</label>
      <div className="relative">
        <select
          value={selectedValue}
          onChange={(e) => onSelect(e.target.value)}
          className="w-full appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
      <p className="text-xs text-gray-500">
        {options.find(o => o.value === selectedValue)?.description}
      </p>
    </div>
  );
};