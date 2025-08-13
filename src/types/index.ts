// src/types/index.ts

export interface BuyerProfile {
  id: string;
  name: string;
  avatarUrl: string;
  location: string;
  industriesOfInterest: string[];
  investmentCapacity: {
    min: number;
    max: number;
  };
  bio: string;
  professionalBackground: string[];
}

// We will use these types in a future step for the "Deal Room"
export interface DealStep {
  id: number;
  title: string;
  status: 'complete' | 'current' | 'upcoming';
  description: string;
}

export interface FinancialDocument {
  id: string;
  name: string;
  uploadDate: string;
  analysisSummary?: string; // For our AI feature
}