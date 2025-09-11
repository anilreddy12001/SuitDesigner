export interface SuitCustomization {
  fabric: {
    color: string;
    pattern: string;
    material: string;
  };
  lining: {
    color: string;
    pattern: string;
  };
  buttons: {
    color: string;
    style: string;
    count: number;
  };
  lapel: {
    type: string;
    width: string;
  };
  vents: string;
  pockets: string;
  fit: string;
  accessories: {
    pocketSquare: boolean;
    tie: boolean;
    cufflinks: boolean;
    boutonniere: boolean;
  };
  measurements: {
    chest: string;
    waist: string;
    shoulders: string;
    sleeves: string;
    length: string;
  };
}

export interface ColorOption {
  name: string;
  value: string;
  hex: string;
}

export interface StyleOption {
  value: string;
  label: string;
  description?: string;
}