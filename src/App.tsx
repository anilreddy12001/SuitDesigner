import React, { useState } from 'react';
import { SuitCustomization } from './types/suit';
import { SuitVisualizer } from './components/SuitVisualizer';
import { CustomizationPanel } from './components/CustomizationPanel';

const initialCustomization: SuitCustomization = {
  fabric: {
    color: 'navy',
    pattern: 'solid',
    material: 'wool',
  },
  lining: {
    color: 'red',
    pattern: 'solid',
  },
  buttons: {
    color: 'horn',
    style: 'classic',
    count: 2,
  },
  lapel: {
    type: 'notched',
    width: 'standard',
  },
  vents: 'double',
  pockets: 'flapped',
  fit: 'modern',
  accessories: {
    pocketSquare: false,
    tie: false,
    cufflinks: false,
    boutonniere: false,
  },
  measurements: {
    chest: '',
    waist: '',
    shoulders: '',
    sleeves: '',
    length: '',
  },
};

function App() {
  const [customization, setCustomization] = useState<SuitCustomization>(initialCustomization);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const handleCustomizationChange = (updates: Partial<SuitCustomization>) => {
    setCustomization((prev) => ({
      ...prev,
      ...updates,
      // Handle nested object updates properly
      fabric: updates.fabric ? { ...prev.fabric, ...updates.fabric } : prev.fabric,
      lining: updates.lining ? { ...prev.lining, ...updates.lining } : prev.lining,
      buttons: updates.buttons ? { ...prev.buttons, ...updates.buttons } : prev.buttons,
      lapel: updates.lapel ? { ...prev.lapel, ...updates.lapel } : prev.lapel,
      accessories: updates.accessories ? { ...prev.accessories, ...updates.accessories } : prev.accessories,
      measurements: updates.measurements ? { ...prev.measurements, ...updates.measurements } : prev.measurements,
    }));
  };

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Here you would typically send the customization data to your backend
    console.log('Adding to cart:', customization);
    
    setTimeout(() => {
      setIsAddingToCart(false);
    }, 1000);
  };

  return (
    <div className="h-screen bg-gray-100 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-white shadow-sm border-b flex-shrink-0">
        <div className="px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Bespoke Suit Designer</h1>
              <p className="text-sm sm:text-base text-gray-600">Design your perfect custom suit with real-time visualization</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Horizontal Split */}
      <div className="flex-1 flex min-h-0">
        {/* Left Side - Suit Visualizer */}
        <div className="flex-1 bg-white shadow-sm border-r">
          <SuitVisualizer customization={customization} />
        </div>

        {/* Right Side - Customization Panel */}
        <div className="w-80 lg:w-96 bg-white shadow-sm flex-shrink-0">
          <CustomizationPanel
            customization={customization}
            onCustomizationChange={handleCustomizationChange}
            onAddToCart={handleAddToCart}
            isAddingToCart={isAddingToCart}
          />
        </div>
      </div>
    </div>
  );
}

export default App;