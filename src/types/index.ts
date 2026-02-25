export interface PrData {
  title: string;
  type: 'feature' | 'bugfix' | 'refactor' | 'docs' | 'chore';
  ticketLink: string;
  summary: string;
  testingSteps: string;
  requiresConfigUpdate: boolean;
  requiresDbMigration: boolean;
}

export const initialPrData: PrData = {
  title: '',
  type: 'feature',
  ticketLink: '',
  summary: '',
  testingSteps: '',
  requiresConfigUpdate: false,
  requiresDbMigration: false,
};
