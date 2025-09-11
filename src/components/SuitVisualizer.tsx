import React from 'react';
import { SuitCustomization } from '../types/suit';
import { fabricColors, liningColors, buttonColors } from '../data/customizationOptions';

interface SuitVisualizerProps {
  customization: SuitCustomization;
}

export const SuitVisualizer: React.FC<SuitVisualizerProps> = ({ customization }) => {
  const getFabricColor = () => fabricColors.find(c => c.value === customization.fabric.color)?.hex || '#36454F';
  const getLiningColor = () => liningColors.find(c => c.value === customization.lining.color)?.hex || '#DC143C';
  const getButtonColor = () => buttonColors.find(c => c.value === customization.buttons.color)?.hex || '#F5E6D3';

  return (
    <div className="h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 sm:p-8">
      <div className="relative">
        {/* Suit Jacket */}
        <svg
          width="250"
          height="350"
          viewBox="0 0 300 400"
          className="drop-shadow-2xl w-full max-w-xs sm:max-w-sm lg:max-w-md"
        >
          {/* Jacket Body */}
          <path
            d="M75 80 L75 350 L225 350 L225 80 L200 60 L175 70 L150 65 L125 70 L100 60 Z"
            fill={getFabricColor()}
            stroke="#2D3748"
            strokeWidth="1"
          />
          
          {/* Left Lapel */}
          <path
            d="M75 80 L100 60 L125 70 L110 100 L85 120 Z"
            fill={getFabricColor()}
            stroke="#2D3748"
            strokeWidth="1"
          />
          
          {/* Right Lapel */}
          <path
            d="M225 80 L200 60 L175 70 L190 100 L215 120 Z"
            fill={getFabricColor()}
            stroke="#2D3748"
            strokeWidth="1"
          />

          {/* Lining (visible at lapel) */}
          <path
            d="M100 70 L125 75 L120 95 L105 90 Z"
            fill={getLiningColor()}
            opacity="0.8"
          />
          <path
            d="M200 70 L175 75 L180 95 L195 90 Z"
            fill={getLiningColor()}
            opacity="0.8"
          />

          {/* Buttons */}
          <circle cx="140" cy="150" r="4" fill={getButtonColor()} stroke="#2D3748" strokeWidth="0.5" />
          <circle cx="140" cy="180" r="4" fill={getButtonColor()} stroke="#2D3748" strokeWidth="0.5" />
          {customization.buttons.count === 3 && (
            <circle cx="140" cy="210" r="4" fill={getButtonColor()} stroke="#2D3748" strokeWidth="0.5" />
          )}

          {/* Breast Pocket */}
          <rect
            x="160"
            y="110"
            width="40"
            height="3"
            fill="none"
            stroke="#2D3748"
            strokeWidth="1"
          />

          {/* Side Pockets */}
          {customization.pockets === 'flapped' && (
            <>
              <rect x="90" y="220" width="35" height="25" fill={getFabricColor()} stroke="#2D3748" strokeWidth="1" />
              <rect x="175" y="220" width="35" height="25" fill={getFabricColor()} stroke="#2D3748" strokeWidth="1" />
            </>
          )}
          {customization.pockets === 'welted' && (
            <>
              <rect x="90" y="230" width="35" height="2" fill="none" stroke="#2D3748" strokeWidth="1" />
              <rect x="175" y="230" width="35" height="2" fill="none" stroke="#2D3748" strokeWidth="1" />
            </>
          )}

          {/* Vents */}
          {customization.vents === 'single' && (
            <line x1="150" y1="320" x2="150" y2="350" stroke="#2D3748" strokeWidth="1" />
          )}
          {customization.vents === 'double' && (
            <>
              <line x1="120" y1="320" x2="120" y2="350" stroke="#2D3748" strokeWidth="1" />
              <line x1="180" y1="320" x2="180" y2="350" stroke="#2D3748" strokeWidth="1" />
            </>
          )}

          {/* Accessories */}
          {customization.accessories.pocketSquare && (
            <rect
              x="162"
              y="105"
              width="36"
              height="8"
              fill="#E53E3E"
              opacity="0.8"
              rx="1"
            />
          )}
        </svg>

        {/* Accessories Overlay */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-4">
          {customization.accessories.tie && (
            <div className="w-6 h-16 bg-gradient-to-b from-red-600 to-red-800 rounded-sm shadow-md" />
          )}
          {customization.accessories.cufflinks && (
            <div className="flex space-x-1">
              <div className="w-3 h-3 bg-gold-400 rounded-full shadow-sm" />
              <div className="w-3 h-3 bg-gold-400 rounded-full shadow-sm" />
            </div>
          )}
        </div>
      </div>
      
      {/* Style Information */}
      <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 bg-white/90 backdrop-blur-sm p-3 sm:p-4 rounded-lg shadow-lg max-w-xs">
        <h3 className="font-semibold text-gray-800 mb-2">Current Style</h3>
        <div className="text-xs sm:text-sm text-gray-600 space-y-1">
          <p><span className="font-medium">Fit:</span> {customization.fit}</p>
          <p><span className="font-medium">Lapel:</span> {customization.lapel.type}</p>
          <p><span className="font-medium">Vents:</span> {customization.vents}</p>
          <p><span className="font-medium">Buttons:</span> {customization.buttons.count}</p>
        </div>
      </div>
    </div>
  );
};