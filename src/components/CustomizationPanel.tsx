import React from 'react';
import { Palette, Scissors, Ruler, Gift, ShoppingCart } from 'lucide-react';
import { SuitCustomization } from '../types/suit';
import { ColorPicker } from './ColorPicker';
import { StyleSelector } from './StyleSelector';
import { AccessoryToggle } from './AccessoryToggle';
import {
  fabricColors,
  liningColors,
  buttonColors,
  lapelTypes,
  ventStyles,
  pocketStyles,
  fitOptions,
} from '../data/customizationOptions';

interface CustomizationPanelProps {
  customization: SuitCustomization;
  onCustomizationChange: (updates: Partial<SuitCustomization>) => void;
  onAddToCart: () => void;
  isAddingToCart: boolean;
  onMobileClose?: () => void;
}

export const CustomizationPanel: React.FC<CustomizationPanelProps> = ({
  customization,
  onCustomizationChange,
  onAddToCart,
  isAddingToCart,
  onMobileClose,
}) => {
  const basePrice = 1299;
  const calculatePrice = () => {
    let price = basePrice;
    if (customization.accessories.pocketSquare) price += 89;
    if (customization.accessories.tie) price += 129;
    if (customization.accessories.cufflinks) price += 199;
    if (customization.accessories.boutonniere) price += 49;
    return price;
  };

  return (
    <div className="h-full bg-white overflow-y-auto max-h-[50vh] lg:max-h-none">
      <div className="p-4 sm:p-6 space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="text-center relative">
          {onMobileClose && (
            <button
              onClick={onMobileClose}
              className="absolute right-0 top-0 lg:hidden text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Customize Your Suit</h2>
          <p className="text-sm sm:text-base text-gray-600">Create your perfect bespoke suit with our interactive designer</p>
        </div>

        {/* Fabric Section */}
        <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
          <div className="flex items-center mb-4">
            <Palette className="w-5 h-5 text-blue-600 mr-2" />
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Colors & Materials</h3>
          </div>
          
          <div className="space-y-4 sm:space-y-6">
            <ColorPicker
              label="Fabric Color"
              colors={fabricColors}
              selectedColor={customization.fabric.color}
              onColorSelect={(color) =>
                onCustomizationChange({
                  fabric: { ...customization.fabric, color },
                })
              }
            />
            
            <ColorPicker
              label="Lining Color"
              colors={liningColors}
              selectedColor={customization.lining.color}
              onColorSelect={(color) =>
                onCustomizationChange({
                  lining: { ...customization.lining, color },
                })
              }
            />
            
            <ColorPicker
              label="Button Color"
              colors={buttonColors}
              selectedColor={customization.buttons.color}
              onColorSelect={(color) =>
                onCustomizationChange({
                  buttons: { ...customization.buttons, color },
                })
              }
            />
          </div>
        </div>

        {/* Style Section */}
        <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
          <div className="flex items-center mb-4">
            <Scissors className="w-5 h-5 text-blue-600 mr-2" />
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Style Details</h3>
          </div>
          
          <div className="space-y-4 sm:space-y-6">
            <StyleSelector
              label="Fit"
              options={fitOptions}
              selectedValue={customization.fit}
              onSelect={(fit) => onCustomizationChange({ fit })}
            />
            
            <StyleSelector
              label="Lapel Type"
              options={lapelTypes}
              selectedValue={customization.lapel.type}
              onSelect={(type) =>
                onCustomizationChange({
                  lapel: { ...customization.lapel, type },
                })
              }
            />
            
            <StyleSelector
              label="Vent Style"
              options={ventStyles}
              selectedValue={customization.vents}
              onSelect={(vents) => onCustomizationChange({ vents })}
            />
            
            <StyleSelector
              label="Pocket Style"
              options={pocketStyles}
              selectedValue={customization.pockets}
              onSelect={(pockets) => onCustomizationChange({ pockets })}
            />

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Button Count</label>
              <div className="flex space-x-2 sm:space-x-4">
                {[2, 3].map((count) => (
                  <button
                    key={count}
                    className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      customization.buttons.count === count
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                    onClick={() =>
                      onCustomizationChange({
                        buttons: { ...customization.buttons, count },
                      })
                    }
                  >
                    {count} Buttons
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Measurements Section */}
        <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
          <div className="flex items-center mb-4">
            <Ruler className="w-5 h-5 text-blue-600 mr-2" />
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Measurements</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {Object.entries(customization.measurements).map(([key, value]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </label>
                <input
                  type="text"
                  value={value}
                  onChange={(e) =>
                    onCustomizationChange({
                      measurements: {
                        ...customization.measurements,
                        [key]: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter measurement"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Accessories Section */}
        <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
          <div className="flex items-center mb-4">
            <Gift className="w-5 h-5 text-blue-600 mr-2" />
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Accessories</h3>
          </div>
          
          <div className="space-y-2">
            <AccessoryToggle
              label="Pocket Square"
              description="Classic silk pocket square (+$89)"
              enabled={customization.accessories.pocketSquare}
              onToggle={(pocketSquare) =>
                onCustomizationChange({
                  accessories: { ...customization.accessories, pocketSquare },
                })
              }
            />
            <AccessoryToggle
              label="Silk Tie"
              description="Premium silk tie in matching color (+$129)"
              enabled={customization.accessories.tie}
              onToggle={(tie) =>
                onCustomizationChange({
                  accessories: { ...customization.accessories, tie },
                })
              }
            />
            <AccessoryToggle
              label="Cufflinks"
              description="Sterling silver cufflinks (+$199)"
              enabled={customization.accessories.cufflinks}
              onToggle={(cufflinks) =>
                onCustomizationChange({
                  accessories: { ...customization.accessories, cufflinks },
                })
              }
            />
            <AccessoryToggle
              label="Boutonniere"
              description="Fresh flower boutonniere (+$49)"
              enabled={customization.accessories.boutonniere}
              onToggle={(boutonniere) =>
                onCustomizationChange({
                  accessories: { ...customization.accessories, boutonniere },
                })
              }
            />
          </div>
        </div>

        {/* Price and Add to Cart */}
        <div className="bg-blue-50 p-4 sm:p-6 rounded-lg border border-blue-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 space-y-2 sm:space-y-0">
            <div>
              <p className="text-sm text-gray-600">Total Price</p>
              <p className="text-2xl sm:text-3xl font-bold text-blue-600">${calculatePrice().toLocaleString()}</p>
            </div>
            <div className="text-right text-sm text-gray-600">
              <p>Base Suit: ${basePrice.toLocaleString()}</p>
              {calculatePrice() > basePrice && (
                <p>Accessories: +${(calculatePrice() - basePrice).toLocaleString()}</p>
              )}
            </div>
          </div>
          
          <button
            onClick={onAddToCart}
            disabled={isAddingToCart}
            className={`w-full flex items-center justify-center px-4 sm:px-6 py-3 sm:py-4 rounded-lg font-semibold text-white transition-all duration-200 ${
              isAddingToCart
                ? 'bg-green-600 scale-95'
                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg active:scale-95'
            }`}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            {isAddingToCart ? 'Added to Cart!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};