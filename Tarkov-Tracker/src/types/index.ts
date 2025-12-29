export type GameEdition = 'Standard' | 'Left Behind' | 'Prepare for Escape' | 'Unheard';

export interface Requirement {
  type: 'item' | 'trader_level' | 'skill';
  value: string | number;
  count: number;
}

export interface HideoutModule {
  id: string;
  name: string;
  level: number;
  requirements: Requirement[];
  image?: string;
}

export interface Item {
  id: string;
  name: string;
  shortName: string;
  wikiLink?: string;
  icon?: string;
}

export interface Quest {
    id: string;
    name: string;
    trader: string;
    requirements: Requirement[];
}