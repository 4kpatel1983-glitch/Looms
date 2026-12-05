export type TabKey = 'entry' | 'khata' | 'history';

export interface Karigar {
  id: string;
  name: string;
  ratePerMeter: number;
  totalMeters: number;
  advance: number;
}

export interface Machine {
  id: string;
  number: string;
  beamRemaining: number;
  karigarIds: string[];
}

export interface TakaEntryLine {
  karigarId: string;
  karigarName: string;
  meters: number;
}

export interface CompletedTaka {
  id: string;
  machineNumber: string;
  lines: TakaEntryLine[];
  totalMeters: number;
  createdAt: string;
}
