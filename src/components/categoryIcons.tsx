import type { ReactNode } from 'react';
import type { RepairCategory } from '../types/repair';
import {
  BikeIcon,
  CpuIcon,
  GridIcon,
  HomeIcon,
  LayersIcon,
  ScissorsIcon,
} from './Icons';

export const CATEGORY_ICONS: Record<RepairCategory, ReactNode> = {
  All: <GridIcon />,
  Electronics: <CpuIcon />,
  Appliances: <HomeIcon />,
  'Clothing & Shoes': <ScissorsIcon />,
  Bicycles: <BikeIcon />,
  Furniture: <LayersIcon />,
};
