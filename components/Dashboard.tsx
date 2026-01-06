import React from 'react';
import { 
  Activity, 
  CheckCircle2, 
  Layers, 
  AlertTriangle, 
  MoreHorizontal, 
  Calendar, 
  Folder,
  PlayCircle,
  Facebook
} from 'lucide-react';
import { CampaignConfig, ActivityLog } from '../types';

interface DashboardProps {
  campaigns: CampaignConfig[];
  logs: ActivityLog[];
  onNewConfig: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ campaigns, logs, onNewConfig }) => {
  const activeCampaigns = campaigns.filter(c => c.active).length;
  const totalPosts = logs.filter(l => l.type === 'success').length;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Tổng quan</h2>
          <p className="text-gray-500 mt-1">Quản lý các chiến dịch đăng video tự động lên Facebook.</p>
        </div>
        <button 
          onClick={onNewConfig}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center shadow-sm transition-all"
        >
          <span className="mr-2">+</span> Thêm Cấu Hình
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Tổng chiến dịch</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">{campaigns.length}</p>
          </div>
          <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
            <Layers className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Đang hoạt động</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">{activeCampaigns}</p>
          </div>
          <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
            <Activity className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Bài đã đăng</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">{totalPosts}</p>
          </div>
          <div className="bg-green-100 p-3 rounded-lg text-green-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Lỗi phát hiện</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">{logs.filter(l => l.type === 'error').length}</p>
          </div>
          <div className="bg-red-100 p-3 rounded-lg text-red-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Configurations List */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold text-gray-800">Danh sách Cấu hình</h3>
          {campaigns.length === 0 ? (
            <div className="bg-white p-12 rounded-xl border border-dashed border-gray-300 text-center">
              <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Layers className="text-gray-400 w-8 h-8" />
              </div>
              <p className="text-gray-600 font-medium">Chưa có chiến dịch nào</p>
              <p className="text-gray-400 text-sm mt-1">Tạo cấu hình đăng bài tự động đầu tiên để bắt đầu.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {campaigns.map((campaign) => (
                <div key={campaign.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center text-blue-600">
                        <Facebook className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">{campaign.name}</h4>
                        <p className="text-sm text-gray-500">{campaign.pageName}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${campaign.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {campaign.active ? 'Đang chạy' : 'Tạm dừng'}
                    </span>
                  </div>
                  
                  <div className="mt-6 flex items-center space-x-6 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>{campaign.schedule.days.join(', ')}</span>
                      <span className="text-gray-300">|</span>
                      <span>{campaign.schedule.times.join(', ')}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Folder className="w-4 h-4 text-gray-400" />
                      <span>{campaign.driveFolderName}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
                    <span className="text-xs text-gray-400">Đăng lần cuối: {campaign.lastPosted || 'Chưa có'}</span>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Activity Feed */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 h-full max-h-[600px] flex flex-col">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-bold text-gray-800">Hoạt động gần đây</h3>
            </div>
            <div className="p-5 overflow-y-auto flex-1 space-y-6">
              {logs.length === 0 ? (
                 <p className="text-sm text-gray-400 text-center py-4">Chưa có hoạt động nào...</p>
              ) : (
                logs.slice(0, 10).map((log) => (
                  <div key={log.id} className="flex space-x-3">
                    <div className="mt-0.5">
                      {log.type === 'success' && <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_0_3px_rgba(34,197,94,0.2)]" />}
                      {log.type === 'info' && <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_0_3px_rgba(59,130,246,0.2)]" />}
                      {log.type === 'warning' && <div className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_0_3px_rgba(234,179,8,0.2)]" />}
                      {log.type === 'error' && <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_0_3px_rgba(239,68,68,0.2)]" />}
                    </div>
                    <div>
                      <p className="text-sm text-gray-700 font-medium">{log.message}</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {log.timestamp.toLocaleTimeString()} 
                        {log.campaignName && <span className="text-blue-500 ml-1">· {log.campaignName}</span>}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="p-3 border-t border-gray-100 bg-gray-50 rounded-b-xl">
              <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                <PlayCircle className="w-3 h-3 animate-pulse text-green-500" />
                <span>Hệ thống đang hoạt động</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};