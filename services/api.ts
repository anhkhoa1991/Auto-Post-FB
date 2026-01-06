import { APP_CONFIG } from '../config';
import { CampaignConfig, FacebookPage, DriveFolder, ActivityLog } from '../types';

// Helper for Fetch API
const request = async <T>(endpoint: string, options?: RequestInit): Promise<T> => {
  const url = `${APP_CONFIG.API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
};

// --- API Service Implementation ---

export const getCampaigns = async (): Promise<CampaignConfig[]> => {
  return request<CampaignConfig[]>('/campaigns');
};

export const saveCampaign = async (campaign: CampaignConfig): Promise<CampaignConfig> => {
  return request<CampaignConfig>('/campaigns', {
    method: 'POST',
    body: JSON.stringify(campaign),
  });
};

export const getLogs = async (): Promise<ActivityLog[]> => {
  return request<ActivityLog[]>('/logs');
};

// Auth & Connections (Real Backend logic typically handles the exchange)
export const loginFacebook = async (): Promise<FacebookPage[]> => {
  // In a real app, you might send the access token to the backend here
  // or trigger a backend-initiated OAuth flow.
  // This is a simplified example assuming the backend returns the pages.
  return request<FacebookPage[]>('/auth/facebook/pages');
};

export const loginGoogleDrive = async (): Promise<DriveFolder[]> => {
  return request<DriveFolder[]>('/auth/google/folders');
};
