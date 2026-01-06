// Cấu hình toàn bộ ứng dụng
export const APP_CONFIG = {
  // Đặt là true để dùng dữ liệu giả lập (Demo UI)
  // Đặt là false để gọi API tới Backend thật
  USE_MOCK_DATA: true, 
  
  // Địa chỉ Backend API của bạn (Node.js/Python server)
  API_BASE_URL: 'http://localhost:3000/api',
  
  // Thời gian tự động làm mới log (ms)
  REFRESH_INTERVAL: 10000,
};