import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ConfigWizard } from './components/ConfigWizard';
import { CampaignConfig, ActivityLog, ViewState } from './types';
import { fetchCampaigns, createCampaign, fetchLogs } from './services';
import { APP_CONFIG } from './config';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [campaigns, setCampaigns] = useState<CampaignConfig[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Load Initial Data (Mock or Real)
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const [loadedCampaigns, loadedLogs] = await Promise.all([
          fetchCampaigns(),
          fetchLogs()
        ]);
        setCampaigns(loadedCampaigns);
        setLogs(loadedLogs);
      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // 2. Poll for Logs (Real Mode) OR Simulate Bot (Mock Mode)
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (APP_CONFIG.USE_MOCK_DATA) {
      // --- MOCK MODE: Simulate Bot running in browser ---
      interval = setInterval(() => {
        const activeCampaigns = campaigns.filter(c => c.active);
        if (activeCampaigns.length === 0) return;

        const randomCampaign = activeCampaigns[Math.floor(Math.random() * activeCampaigns.length)];
        const actions = [
          { msg: `Đang kiểm tra lịch đăng: ${randomCampaign.name}`, type: 'info' },
          { msg: `Đã tìm thấy video "video_random_${Math.floor(Math.random()*100)}.mp4"`, type: 'info' },
          { msg: `Đang tải lên Facebook API...`, type: 'info' },
          { msg: `Đã đăng thành công lên ${randomCampaign.pageName}`, type: 'success' },
          { msg: `Không tìm thấy video chờ đăng`, type: 'warning' },
        ];

        const randomAction = actions[Math.floor(Math.random() * actions.length)];
        const newLog: ActivityLog = {
          id: Date.now().toString(),
          timestamp: new Date(),
          message: randomAction.msg,
          type: randomAction.type as any,
          campaignName: randomCampaign.name
        };

        setLogs(prevLogs => [newLog, ...prevLogs].slice(0, 50));
      }, 5000);

    } else {
      // --- REAL MODE: Poll Backend for latest logs ---
      interval = setInterval(async () => {
        try {
          const newLogs = await fetchLogs();
          // Assuming backend returns sorted logs, we might just replace or merge
          setLogs(newLogs); 
        } catch (e) {
          console.error("Error polling logs", e);
        }
      }, APP_CONFIG.REFRESH_INTERVAL);
    }

    return () => clearInterval(interval);
  }, [campaigns]);

  const handleSaveConfig = async (newConfig: CampaignConfig) => {
    try {
      // Save to Backend (or Mock)
      const savedConfig = await createCampaign(newConfig);
      
      setCampaigns([...campaigns, savedConfig]);
      
      const successLog: ActivityLog = {
        id: Date.now().toString(),
        timestamp: new Date(),
        message: `Cấu hình mới "${savedConfig.name}" đã được tạo và kích hoạt.`,
        type: 'success'
      };
      setLogs(prev => [successLog, ...prev]);
      setCurrentView('dashboard');
    } catch (error) {
      alert("Lỗi khi lưu cấu hình: " + error);
    }
  };

  if (isLoading && campaigns.length === 0) {
    return <div className="flex h-screen items-center justify-center text-blue-600">Đang tải dữ liệu...</div>;
  }

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="flex-1 ml-64 overflow-y-auto h-screen">
        {currentView === 'dashboard' ? (
          <Dashboard 
            campaigns={campaigns} 
            logs={logs} 
            onNewConfig={() => setCurrentView('new-config')} 
          />
        ) : (
          <ConfigWizard 
            onCancel={() => setCurrentView('dashboard')}
            onSave={handleSaveConfig}
          />
        )}
      </main>
    </div>
  );
}