export interface Credential {
  id: number;
  title: string;
  issuer: string;
  date: string;
  type: 'employment' | 'education';
  verified: boolean;
  skills: string[];
}

export type TabType = 'wallet' | 'share';