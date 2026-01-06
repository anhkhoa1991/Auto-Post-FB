import React, { useState } from 'react';
import { ChevronRight, Facebook, HardDrive, Calendar, Check, Type, ArrowLeft, Loader2, Folder, LogOut, ShieldCheck, AlertCircle } from 'lucide-react';
import { facebookLogin, googleDriveLogin } from '../services'; // Updated Import
import { CampaignConfig, FacebookPage, DriveFolder } from '../types';

interface ConfigWizardProps {
  onCancel: () => void;
  onSave: (config: CampaignConfig) => void;
}

const STEPS = [
  { id: 1, title: 'Cơ bản', icon: Type },
  { id: 2, title: 'Fanpage', icon: Facebook },
  { id: 3, title: 'Nguồn Video', icon: HardDrive },
  { id: 4, title: 'Lịch đăng', icon: Calendar },
];

const WEEKDAYS = ['Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'CN'];
const WEEKDAYS_CODE = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export const ConfigWizard: React.FC<ConfigWizardProps> = ({ onCancel, onSave }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // User Profile State
  const [fbUser, setFbUser] = useState<{name: string, avatar: string} | null>(null);
  const [googleUser, setGoogleUser] = useState<{name: string, email: string} | null>(null);

  // Data State
  const [campaignName, setCampaignName] = useState('');
  const [pages, setPages] = useState<FacebookPage[]>([]);
  const [selectedPage, setSelectedPage] = useState<FacebookPage | null>(null);
  const [folders, setFolders] = useState<DriveFolder[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<DriveFolder | null>(null);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [selectedTimes, setSelectedTimes] = useState<string[]>(['09:00']);

  // --- Handlers ---

  // 1. Login Handler using Service Layer
  const handleFacebookLogin = async () => {
    setLoading(true);
    try {
      const data = await facebookLogin();
      
      // In real mode, the service might return user info too, but for now we mock the user profile part
      // if using mock, data is just array of pages.
      
      setFbUser({
        name: 'Admin Facebook',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
      });
      setPages(data);
      if (data.length > 0) setSelectedPage(data[0]);
    } catch (error) {
      alert("Đăng nhập thất bại. Vui lòng thử lại.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // 2. Login Handler using Service Layer
  const handleDriveLogin = async () => {
    setLoading(true);
    try {
      const data = await googleDriveLogin();
      
      setGoogleUser({
        name: 'Admin Drive',
        email: 'admin@gmail.com'
      });
      setFolders(data);
      if (data.length > 0) setSelectedFolder(data[0]);
    } catch (error) {
      alert("Kết nối Google Drive thất bại.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleDay = (dayCode: string) => {
    if (selectedDays.includes(dayCode)) {
      setSelectedDays(selectedDays.filter(d => d !== dayCode));
    } else {
      setSelectedDays([...selectedDays, dayCode]);
    }
  };

  const addTime = () => {
    setSelectedTimes([...selectedTimes, '12:00']);
  };

  const updateTime = (index: number, value: string) => {
    const newTimes = [...selectedTimes];
    newTimes[index] = value;
    setSelectedTimes(newTimes);
  };

  const removeTime = (index: number) => {
    const newTimes = selectedTimes.filter((_, i) => i !== index);
    setSelectedTimes(newTimes);
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else {
      const newConfig: CampaignConfig = {
        id: Math.random().toString(36).substr(2, 9),
        name: campaignName,
        pageId: selectedPage?.id || null,
        pageName: selectedPage?.name || null,
        driveFolderId: selectedFolder?.id || null,
        driveFolderName: selectedFolder?.name || null,
        schedule: {
          days: selectedDays,
          times: selectedTimes,
        },
        active: true,
      };
      onSave(newConfig);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else onCancel();
  };

  const isStepValid = () => {
    if (step === 1) return campaignName.length > 3;
    if (step === 2) return selectedPage !== null;
    if (step === 3) return selectedFolder !== null;
    if (step === 4) return selectedDays.length > 0 && selectedTimes.length > 0;
    return false;
  };

  return (
    <div className="max-w-4xl mx-auto p-8 relative">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Cấu hình mới</h2>
        <p className="text-gray-500 mt-1">Thiết lập chiến dịch tự động đăng bài mới qua 4 bước đơn giản.</p>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-12 px-4">
        {STEPS.map((s, idx) => {
          const isActive = s.id === step;
          const isCompleted = s.id < step;
          const Icon = s.icon;
          
          return (
            <div key={s.id} className="flex flex-col items-center relative z-10 w-24">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${
                isActive ? 'border-blue-600 bg-blue-600 text-white' : 
                isCompleted ? 'border-green-500 bg-green-500 text-white' : 'border-gray-200 bg-white text-gray-400'
              }`}>
                {isCompleted ? <Check className="w-6 h-6" /> : <Icon className="w-5 h-5" />}
              </div>
              <span className={`mt-2 text-xs font-medium ${isActive ? 'text-blue-600' : isCompleted ? 'text-green-500' : 'text-gray-400'}`}>
                {s.title}
              </span>
              
              {idx !== STEPS.length - 1 && (
                <div className={`absolute top-6 left-1/2 w-full h-0.5 -z-0 ${
                  isCompleted ? 'bg-green-500' : 'bg-gray-200'
                }`} style={{ width: 'calc(100% + 4rem)' }} />
              )}
            </div>
          );
        })}
      </div>

      {/* Wizard Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 min-h-[400px] flex flex-col relative z-20">
        <div className="p-8 flex-1">
          {step === 1 && (
            <div className="max-w-md mx-auto space-y-4">
              <label className="block text-sm font-medium text-gray-700">Tên chiến dịch</label>
              <input 
                type="text" 
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                placeholder="Ví dụ: Video Hài Hước - Fanpage Chính"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                autoFocus
              />
              <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-700 flex items-start space-x-2">
                <Type className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p>Đặt tên gợi nhớ để dễ dàng quản lý chiến dịch sau này trên bảng điều khiển.</p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="max-w-2xl mx-auto">
               {!fbUser ? (
                 <div className="flex flex-col items-center justify-center py-10 space-y-6">
                   <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                     <Facebook className="w-10 h-10 text-blue-600" />
                   </div>
                   <div className="text-center max-w-sm">
                     <h3 className="text-xl font-bold text-gray-800">Kết nối Facebook</h3>
                     <p className="text-gray-500 mt-2 text-sm">Vui lòng đăng nhập để ứng dụng có quyền quản lý trang và đăng bài tự động.</p>
                   </div>
                   
                   <button 
                    onClick={handleFacebookLogin}
                    disabled={loading}
                    className="w-full max-w-sm bg-[#1877F2] hover:bg-[#166fe5] text-white font-medium py-3 rounded-lg shadow-sm transition-all flex items-center justify-center transform hover:-translate-y-0.5"
                   >
                     {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Facebook className="w-5 h-5 mr-3" />}
                     Tiếp tục với Facebook
                   </button>
                   
                   <div className="flex items-center space-x-2 text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Chúng tôi không lưu mật khẩu của bạn</span>
                   </div>
                 </div>
               ) : (
                 <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                   {/* User Profile Info */}
                   <div className="border border-blue-100 bg-blue-50 p-4 rounded-lg flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={fbUser.avatar} 
                          alt="User Avatar" 
                          className="w-10 h-10 rounded-full border-2 border-white shadow-sm bg-white"
                        />
                        <div>
                          <p className="text-xs text-blue-700 font-semibold uppercase tracking-wider">Đang kết nối</p>
                          <p className="font-bold text-lg text-gray-800">{fbUser.name}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => { setFbUser(null); setPages([]); setSelectedPage(null); }}
                        className="flex items-center space-x-1 text-sm text-gray-500 hover:text-red-600 font-medium px-4 py-2 rounded-md hover:bg-white transition-all"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Thoát</span>
                      </button>
                   </div>

                   <div>
                     <h3 className="font-medium text-gray-700 mb-3 flex items-center">
                        <Check className="w-4 h-4 text-green-500 mr-2" />
                        Chọn Fanpage muốn đăng bài:
                     </h3>
                     {pages.length === 0 ? (
                       <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                         <p className="text-gray-500">Không tìm thấy Fanpage nào.</p>
                       </div>
                     ) : (
                       <div className="grid gap-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                         {pages.map(page => (
                           <div 
                            key={page.id}
                            onClick={() => setSelectedPage(page)}
                            className={`p-4 rounded-lg border cursor-pointer flex items-center justify-between transition-all ${
                              selectedPage?.id === page.id 
                                ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500 shadow-sm' 
                                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                            }`}
                           >
                             <div className="flex items-center space-x-3">
                               <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-blue-600 font-bold text-lg shadow-sm">
                                 {page.name.charAt(0)}
                               </div>
                               <div>
                                 <p className="font-medium text-gray-800">{page.name}</p>
                                 <p className="text-xs text-gray-500">{page.category} • {page.followers.toLocaleString()} likes</p>
                               </div>
                             </div>
                             {selectedPage?.id === page.id && (
                               <div className="bg-blue-600 rounded-full p-1">
                                 <Check className="text-white w-3 h-3" />
                               </div>
                             )}
                           </div>
                         ))}
                       </div>
                     )}
                   </div>
                 </div>
               )}
            </div>
          )}

          {step === 3 && (
            <div className="max-w-2xl mx-auto">
               {!googleUser ? (
                 <div className="flex flex-col items-center justify-center py-10 space-y-6">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center shadow-sm border border-green-100">
                       <img src="https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg" className="w-10 h-10" alt="Drive" />
                     </div>
                     <div className="text-center max-w-sm">
                       <h3 className="text-xl font-bold text-gray-800">Chọn nguồn Video</h3>
                       <p className="text-gray-500 mt-2 text-sm">Kết nối với Google Drive để chọn thư mục chứa video nguồn.</p>
                     </div>

                     <button 
                      onClick={handleDriveLogin}
                      disabled={loading}
                      className="w-full max-w-sm bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-3 rounded-lg shadow-sm transition-all flex items-center justify-center transform hover:-translate-y-0.5"
                     >
                       {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" className="w-5 h-5 mr-3" alt="Google" />}
                       Đăng nhập bằng Google
                     </button>

                     <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-3 max-w-sm w-full flex items-start space-x-3">
                        <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-yellow-800">Hệ thống sẽ chỉ đọc danh sách file video trong thư mục bạn chọn. Chúng tôi không sửa hoặc xóa dữ liệu của bạn.</p>
                     </div>
                 </div>
               ) : (
                 <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                   <div className="flex items-center justify-between mb-6 bg-green-50 p-4 rounded-lg border border-green-100">
                      <div className="flex items-center space-x-3">
                        <div className="bg-white p-2 rounded-full shadow-sm">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg" className="w-5 h-5" alt="Drive" />
                        </div>
                        <div>
                          <p className="text-xs text-green-700 font-semibold uppercase">Đã kết nối</p>
                          <p className="text-sm font-bold text-gray-800">{googleUser.email}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => { setGoogleUser(null); setFolders([]); setSelectedFolder(null); }}
                        className="text-xs text-red-500 hover:text-red-700 font-medium px-3 py-1.5 rounded hover:bg-white transition-colors"
                      >
                        Ngắt kết nối
                      </button>
                   </div>

                   <h3 className="font-medium text-gray-700 mb-4">Chọn Thư mục nguồn:</h3>
                   <div className="grid gap-3">
                     {folders.length === 0 ? (
                        <div className="text-center py-8 text-gray-500 bg-gray-50 rounded border border-dashed">
                          Không tìm thấy thư mục nào.
                        </div>
                     ) : (
                       folders.map(folder => (
                         <div 
                          key={folder.id}
                          onClick={() => setSelectedFolder(folder)}
                          className={`p-4 rounded-lg border cursor-pointer flex items-center justify-between transition-all ${
                            selectedFolder?.id === folder.id 
                              ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' 
                              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                          }`}
                         >
                           <div className="flex items-center space-x-3">
                             <Folder className={`w-8 h-8 ${selectedFolder?.id === folder.id ? 'text-blue-500' : 'text-gray-400'}`} />
                             <div>
                               <p className="font-medium text-gray-800">{folder.name}</p>
                               <p className="text-xs text-gray-500">{folder.fileCount} video tìm thấy</p>
                             </div>
                           </div>
                           {selectedFolder?.id === folder.id && <Check className="text-blue-600 w-5 h-5" />}
                         </div>
                       ))
                     )}
                   </div>
                 </div>
               )}
            </div>
          )}

          {step === 4 && (
            <div className="max-w-2xl mx-auto space-y-8">
              <div>
                <h3 className="font-medium text-gray-700 mb-4">Ngày đăng trong tuần</h3>
                <div className="flex flex-wrap gap-3">
                  {WEEKDAYS.map((dayLabel, idx) => {
                    const dayCode = WEEKDAYS_CODE[idx];
                    return (
                    <button
                      key={dayCode}
                      onClick={() => toggleDay(dayCode)}
                      className={`w-12 h-12 rounded-lg font-medium text-sm transition-all ${
                        selectedDays.includes(dayCode)
                          ? 'bg-blue-600 text-white shadow-md transform scale-105'
                          : 'bg-white border border-gray-200 text-gray-500 hover:border-blue-300'
                      }`}
                    >
                      {dayLabel}
                    </button>
                  )})}
                </div>
              </div>

              <div>
                 <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium text-gray-700">Khung giờ đăng</h3>
                  <button onClick={addTime} className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center">
                    <span className="text-lg mr-1">+</span> Thêm giờ
                  </button>
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                   {selectedTimes.map((time, idx) => (
                     <div key={idx} className="flex items-center space-x-2">
                       <input 
                        type="time" 
                        value={time}
                        onChange={(e) => updateTime(idx, e.target.value)}
                        className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                       />
                       {selectedTimes.length > 1 && (
                         <button onClick={() => removeTime(idx)} className="text-red-400 hover:text-red-600 p-1">×</button>
                       )}
                     </div>
                   ))}
                 </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mt-6">
                <h4 className="text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Tóm tắt</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><span className="font-medium">Fanpage:</span> {selectedPage?.name}</p>
                  <p><span className="font-medium">Nguồn:</span> {selectedFolder?.name} ({selectedFolder?.fileCount} video)</p>
                  <p><span className="font-medium">Lịch trình:</span> {selectedDays.length} ngày/tuần @ {selectedTimes.length} bài/ngày</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-100 flex justify-between bg-gray-50 rounded-b-xl">
          <button 
            onClick={handleBack}
            className="px-6 py-2.5 rounded-lg text-gray-600 font-medium hover:bg-gray-100 transition-colors flex items-center"
          >
            {step === 1 ? 'Hủy' : <><ArrowLeft className="w-4 h-4 mr-2" /> Quay lại</>}
          </button>
          
          <button 
            onClick={handleNext}
            disabled={!isStepValid()}
            className={`px-8 py-2.5 rounded-lg font-medium flex items-center shadow-md transition-all ${
              isStepValid() 
                ? 'bg-blue-600 hover:bg-blue-700 text-white transform hover:-translate-y-0.5' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {step === 4 ? 'Lưu & Khởi chạy' : <>Tiếp tục <ChevronRight className="w-4 h-4 ml-2" /></>}
          </button>
        </div>
      </div>
    </div>
  );
};