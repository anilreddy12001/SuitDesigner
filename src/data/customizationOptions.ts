import { ColorOption, StyleOption } from '../types/suit';

export const fabricColors: ColorOption[] = [
  { name: 'Charcoal', value: 'charcoal', hex: '#36454F' },
  { name: 'Navy Blue', value: 'navy', hex: '#1B2951' },
  { name: 'Midnight Black', value: 'black', hex: '#1C1C1C' },
  { name: 'Steel Gray', value: 'steel', hex: '#71797E' },
  { name: 'Chocolate Brown', value: 'brown', hex: '#3C2415' },
  { name: 'Forest Green', value: 'forest', hex: '#2F4F2F' },
  { name: 'Burgundy', value: 'burgundy', hex: '#722F37' },
  { name: 'Royal Blue', value: 'royal', hex: '#002366' },
  { name: 'Slate Blue', value: 'slate', hex: '#6A5ACD' },
  { name: 'Camel', value: 'camel', hex: '#C19A6B' },
  { name: 'Olive', value: 'olive', hex: '#556B2F' },
  { name: 'Deep Purple', value: 'purple', hex: '#301934' }
];

export const liningColors: ColorOption[] = [
  { name: 'Classic Red', value: 'red', hex: '#DC143C' },
  { name: 'Royal Blue', value: 'blue', hex: '#4169E1' },
  { name: 'Emerald Green', value: 'green', hex: '#50C878' },
  { name: 'Golden Yellow', value: 'gold', hex: '#FFD700' },
  { name: 'Deep Purple', value: 'purple', hex: '#663399' },
  { name: 'Charcoal Gray', value: 'gray', hex: '#36454F' },
  { name: 'Ivory White', value: 'ivory', hex: '#FFFFF0' },
  { name: 'Burgundy Wine', value: 'burgundy', hex: '#722F37' },
  { name: 'Teal Blue', value: 'teal', hex: '#008080' },
  { name: 'Orange Sunset', value: 'orange', hex: '#FF4500' },
  { name: 'Silver Gray', value: 'silver', hex: '#C0C0C0' },
  { name: 'Copper Bronze', value: 'copper', hex: '#B87333' }
];

export const buttonColors: ColorOption[] = [
  { name: 'Horn Natural', value: 'horn', hex: '#F5E6D3' },
  { name: 'Mother of Pearl', value: 'pearl', hex: '#FFEEF5' },
  { name: 'Black Onyx', value: 'black', hex: '#36454F' },
  { name: 'Silver Metal', value: 'silver', hex: '#C0C0C0' },
  { name: 'Gold Brass', value: 'gold', hex: '#B8860B' },
  { name: 'Dark Wood', value: 'wood', hex: '#654321' },
  { name: 'Navy Blue', value: 'navy', hex: '#1B2951' },
  { name: 'Burgundy Red', value: 'burgundy', hex: '#722F37' },
  { name: 'Forest Green', value: 'green', hex: '#2F4F2F' },
  { name: 'Copper Metal', value: 'copper', hex: '#B87333' },
  { name: 'Ivory Bone', value: 'ivory', hex: '#FFFFF0' },
  { name: 'Charcoal Gray', value: 'charcoal', hex: '#36454F' }
];

export const lapelTypes: StyleOption[] = [
  { value: 'notched', label: 'Notched Lapel', description: 'Classic and versatile' },
  { value: 'peaked', label: 'Peaked Lapel', description: 'Formal and sophisticated' },
  { value: 'shawl', label: 'Shawl Lapel', description: 'Elegant for evening wear' }
];

export const ventStyles: StyleOption[] = [
  { value: 'none', label: 'No Vents', description: 'Clean, formal look' },
  { value: 'single', label: 'Single Vent', description: 'Traditional British style' },
  { value: 'double', label: 'Double Vents', description: 'Modern, comfortable fit' }
];

export const pocketStyles: StyleOption[] = [
  { value: 'flapped', label: 'Flapped Pockets', description: 'Classic business style' },
  { value: 'welted', label: 'Welted Pockets', description: 'Sleek and formal' },
  { value: 'patch', label: 'Patch Pockets', description: 'Casual and relaxed' },
  { value: 'ticket', label: 'Ticket Pocket', description: 'Traditional detail' }
];

export const fitOptions: StyleOption[] = [
  { value: 'slim', label: 'Slim Fit', description: 'Modern, tailored silhouette' },
  { value: 'regular', label: 'Regular Fit', description: 'Classic, comfortable fit' },
  { value: 'modern', label: 'Modern Fit', description: 'Contemporary cut' }
];