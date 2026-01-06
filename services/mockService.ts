import { DriveFolder, FacebookPage } from '../types';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockFacebookLogin = async (): Promise<FacebookPage[]> => {
  await delay(1000);
  return [
    { id: 'p1', name: 'My Awesome Page', followers: 12500, category: 'Entertainment' },
    { id: 'p2', name: 'Daily Viral Videos', followers: 45000, category: 'Video Creator' },
    { id: 'p3', name: 'Cooking at Home', followers: 8200, category: 'Food & Drink' },
    { id: 'p4', name: 'Tech Reviews VN', followers: 2100, category: 'Technology' },
  ];
};

export const mockGoogleDriveLogin = async (): Promise<DriveFolder[]> => {
  await delay(1000);
  return [
    { id: 'f1', name: 'Viral Videos 2024', fileCount: 45 },
    { id: 'f2', name: 'Funny Cats Compilation', fileCount: 12 },
    { id: 'f3', name: 'Shorts - Motivation', fileCount: 150 },
    { id: 'f4', name: 'Product Demos', fileCount: 8 },
  ];
};