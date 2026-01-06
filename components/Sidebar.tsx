import React from 'react';
import { LayoutDashboard, PlusCircle, Facebook } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView }) => {
  return (
    <div className="w-64 bg-white h-screen border-r border-gray-200 flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center space-x-2 border-b border-gray-100">
        <div className="bg-blue-600 p-1.5 rounded-lg">
          <Facebook className="text-white w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">AutoPost</h1>
          <p className="text-xs text-gray-500 font-medium">QUẢN LÝ FACEBOOK</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <button
          onClick={() => onChangeView('dashboard')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'dashboard'
              ? 'bg-blue-50 text-blue-700 font-medium'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Tổng quan</span>
        </button>

        <button
          onClick={() => onChangeView('new-config')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'new-config'
              ? 'bg-blue-50 text-blue-700 font-medium'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <PlusCircle className="w-5 h-5" />
          <span>Tạo chiến dịch mới</span>
        </button>
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center space-x-3 px-4 py-2">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-xs font-bold">
            AD
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700">Quản trị viên</p>
            <p className="text-xs text-gray-500">Gói Pro</p>
          </div>
        </div>
      </div>
    </div>
  );
};