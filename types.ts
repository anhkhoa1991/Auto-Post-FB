export interface FacebookPage {
  id: string;
  name: string;
  followers: number;
  category: string;
}

export interface DriveFolder {
  id: string;
  name: string;
  fileCount: number;
}

export interface Schedule {
  days: string[]; // 'MON', 'TUE', etc.
  times: string[]; // '09:00', '14:00'
}

export interface CampaignConfig {
  id: string;
  name: string;
  pageId: string | null;
  pageName: string | null;
  driveFolderId: string | null;
  driveFolderName: string | null;
  schedule: Schedule;
  active: boolean;
  lastPosted?: string;
}

export interface ActivityLog {
  id: string;
  timestamp: Date;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  campaignName?: string;
}

export type ViewState = 'dashboard' | 'new-config';