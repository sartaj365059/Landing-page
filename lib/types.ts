export type Lead = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  practiceType: string;
  claimVolume: string;
  painPoints: string[];
  message?: string;
  calendarPreference?: string;
};

export type Service = {
  slug: string;
  name: string;
  summary: string;
  outcomes: string[];
};
