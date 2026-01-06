import { APP_CONFIG } from '../config';
import * as mockService from './mockService';
import * as apiService from './api';

// Export functions that switch implementation based on config
const useMock = APP_CONFIG.USE_MOCK_DATA;

export const facebookLogin = useMock ? mockService.mockFacebookLogin : apiService.loginFacebook;
export const googleDriveLogin = useMock ? mockService.mockGoogleDriveLogin : apiService.loginGoogleDrive;

// Campaign & Data Management
// Note: mockService might need to be expanded if we want full CRUD in mock mode, 
// but for now we wrap the mock data access.

export const fetchCampaigns = async () => {
  if (useMock) {
    // Return an initial static list for demo
    return [
      {
        id: 'demo-1',
        name: 'Chiến dịch Mẫu',
        pageId: 'p1',
        pageName: 'Fanpage Giải Trí',
        driveFolderId: 'f1',
        driveFolderName: 'Kho Video Hài',
        schedule: {
          days: ['MON', 'WED', 'FRI'],
          times: ['09:00', '20:00']
        },
        active: true
      }
    ];
  }
  return apiService.getCampaigns();
};

export const createCampaign = async (campaign: any) => {
  if (useMock) {
    return campaign; // Just return what was sent
  }
  return apiService.saveCampaign(campaign);
};

export const fetchLogs = async () => {
  if (useMock) {
    return []; // Logs are simulated in App.tsx for mock mode
  }
  return apiService.getLogs();
};
