import { Karigar, Machine } from '../types/loom';

export const INITIAL_KARIGARS: Karigar[] = [
  { id: 'k1', name: 'રમેશ', ratePerMeter: 2.5, totalMeters: 420, advance: 500 },
  { id: 'k2', name: 'સુરેશ', ratePerMeter: 2.5, totalMeters: 380, advance: 0 },
  { id: 'k3', name: 'મહેશ', ratePerMeter: 2.75, totalMeters: 510, advance: 1000 },
  { id: 'k4', name: 'વિજય', ratePerMeter: 2.5, totalMeters: 290, advance: 200 },
];

export const INITIAL_MACHINES: Machine[] = [
  { id: 'm51', number: '51', beamRemaining: 1450, karigarIds: ['k1', 'k2'] },
  { id: 'm52', number: '52', beamRemaining: 980, karigarIds: ['k2', 'k3'] },
  { id: 'm53', number: '53', beamRemaining: 2100, karigarIds: ['k1', 'k4'] },
  { id: 'm54', number: '54', beamRemaining: 620, karigarIds: ['k3', 'k4'] },
];
