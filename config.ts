// Helper an toàn để đọc biến môi trường trong nhiều môi trường build khác nhau (Vite, Webpack, v.v.)
const getEnv = (key: string, defaultValue: string) => {
  // 1. Thử đọc từ import.meta.env (Vite Standard)
  // @ts-ignore
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
    // @ts-ignore
    return import.meta.env[key];
  }
  
  // 2. Thử đọc từ process.env (Node/CRA/Webpack Standard)
  // @ts-ignore
  if (typeof process !== 'undefined' && process.env) {
    // @ts-ignore
    if (process.env[key]) return process.env[key];
    // Create React App prefix fallback
    // @ts-ignore
    if (process.env[`REACT_APP_${key}`]) return process.env[`REACT_APP_${key}`];
  }

  return defaultValue;
};

// Cấu hình toàn bộ ứng dụng
export const APP_CONFIG = {
  // Đặt là 'true' hoặc 'false' trong Environment Variables
  // Nếu chưa cấu hình gì, mặc định sẽ là 'true' (Chạy Demo)
  USE_MOCK_DATA: getEnv('VITE_USE_MOCK_DATA', 'true') === 'true',
  
  // Địa chỉ Backend API của bạn
  // Ví dụ: https://my-backend-api.onrender.com/api
  API_BASE_URL: getEnv('VITE_API_BASE_URL', 'http://localhost:3000/api'),
  
  // Thời gian tự động làm mới log (ms)
  REFRESH_INTERVAL: 10000,
};