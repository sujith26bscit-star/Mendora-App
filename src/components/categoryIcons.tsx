import type { ReactNode } from 'react';
import type { RepairCategory } from '../types/repair';
import {
  CarIcon,
  CpuIcon,
  DropletIcon,
  GridIcon,
  HammerIcon,
  LayersIcon,
  PlugIcon,
  ZapIcon,
} from './Icons';

export const CATEGORY_ICONS: Record<RepairCategory, ReactNode> = {
  All: <GridIcon className="h-4 w-4" />,
  Electronics: <CpuIcon className="h-4 w-4" />,
  Plumbing: <DropletIcon className="h-4 w-4" />,
  Electrical: <ZapIcon className="h-4 w-4" />,
  Appliances: <PlugIcon className="h-4 w-4" />,
  Vehicles: <CarIcon className="h-4 w-4" />,
  Furniture: <LayersIcon className="h-4 w-4" />,
  'Home Repairs': <HammerIcon className="h-4 w-4" />,
};

export const CATEGORY_DESCRIPTIONS: Record<
  Exclude<RepairCategory, 'All'>,
  string
> = {
  Electronics: 'Phones, laptops & audio',
  Plumbing: 'Leaks, taps & pipes',
  Electrical: 'Wiring, switches & MCBs',
  Appliances: 'Washers, fridges & more',
  Vehicles: 'Bikes, scooters & cars',
  Furniture: 'Chairs, wood & joinery',
  'Home Repairs': 'Doors, cracks & sealing',
};
