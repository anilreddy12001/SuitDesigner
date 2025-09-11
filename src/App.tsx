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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="flex-1 flex flex-col max-w-full">
        {/* Header */}
        <header className="bg-white shadow-sm border-b flex-shrink-0">
          <div className="px-4 sm:px-6 py-3 sm:py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Bespoke Suit Designer</h1>
                <p className="text-sm sm:text-base text-gray-600 hidden sm:block">Design your perfect custom suit with real-time visualization</p>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                Customize
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex flex-col lg:flex-row min-h-0">
          {/* Suit Visualizer - Left Side */}
          <div className="flex-1 bg-white shadow-sm order-2 lg:order-1 min-h-[50vh] lg:min-h-0">
            <SuitVisualizer customization={customization} />
          </div>

          {/* Customization Panel - Right Side */}
          <div className={`w-full lg:w-96 border-t lg:border-t-0 lg:border-l shadow-sm order-1 lg:order-2 flex-shrink-0 ${
            isMobileMenuOpen ? 'block' : 'hidden lg:block'
          }`}>
            <CustomizationPanel
              customization={customization}
              onCustomizationChange={handleCustomizationChange}
              onAddToCart={handleAddToCart}
              isAddingToCart={isAddingToCart}
              onMobileClose={() => setIsMobileMenuOpen(false)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;