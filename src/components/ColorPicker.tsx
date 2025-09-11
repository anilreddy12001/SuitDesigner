import React from 'react';
import { ColorOption } from '../types/suit';

interface ColorPickerProps {
  label: string;
  colors: ColorOption[];
  selectedColor: string;
  onColorSelect: (color: string) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  label,
  colors,
  selectedColor,
  onColorSelect,
}) => {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-gray-700">{label}</label>
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
        {colors.map((color) => (
          <button
            key={color.value}
            className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 transition-all duration-200 hover:scale-110 hover:shadow-lg ${
              selectedColor === color.value
                ? 'border-blue-500 ring-2 ring-blue-200 scale-105'
                : 'border-gray-300 hover:border-gray-400'
            }`}
            style={{ backgroundColor: color.hex }}
            onClick={() => onColorSelect(color.value)}
            title={color.name}
          />
        ))}
      </div>
      <p className="text-xs text-gray-500">
        Selected: {colors.find(c => c.value === selectedColor)?.name}
      </p>
    </div>
  );
};