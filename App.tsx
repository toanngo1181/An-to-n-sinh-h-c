import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { 
  ShieldAlert, 
  CheckCircle, 
  XCircle, 
  Camera, 
  Mic, 
  MicOff, 
  BarChart3, 
  AlertTriangle,
  ClipboardCheck,
  History,
  Download,
  Printer,
  ChevronRight,
  ArrowLeft,
  Info,
  Menu,
  Home,
  Utensils,
  Briefcase,
  Users,
  X,
  RotateCcw, 
  Trash2,
  MapPin,
  Play,
  RefreshCw,
  Globe,
  Clock
} from 'lucide-react';
import { RiskLevel, AuditItem, AuditModule, AuditResult } from './types';
import { AUDIT_STRUCTURE, RISK_WEIGHTS } from './constants';

// --- CONSTANTS ---
const STORAGE_KEY = 'asf_audit_data_v7_logic_fix'; 

// --- HELPER FUNCTIONS ---

const getModuleIcon = (moduleId: number) => {
  switch (moduleId) {
    case 1: return <ShieldAlert size={20} />;
    case 2: return <Users size={20} />;
    case 3: return <span className="text-xl">🚛</span>;
    case 4: return <span className="text-xl">🐷</span>;
    case 5: return <ClipboardCheck size={20} />;
    case 6: return <Users size={20} />;
    case 7: return <Home size={20} />;
    case 8: return <Utensils size={20} />;
    case 9: return <Briefcase size={20} />;
    default: return <Info size={20} />;
  }
};

const applyWatermark = (imageUrl: string): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = imageUrl;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(imageUrl);

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const margin = 20;
      const fontSize = Math.max(20, Math.floor(canvas.width / 40));
      ctx.font = `bold ${fontSize}px sans-serif`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.shadowColor = 'black';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;

      const now = new Date();
      const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      const dateStr = now.toLocaleDateString('vi-VN');

      const lines = [
        'ASF AUDIT PRO | PIGFARM ARCHITECT',
        `AUDITOR: Dr. Toàn`,
        `THỜI GIAN: ${timeStr} - ${dateStr}`,
        `GPS: Đang cập nhật...` 
      ];

      lines.forEach((line, index) => {
        ctx.fillText(line, margin, canvas.height - margin - (lines.length - 1 - index) * (fontSize + 10));
      });

      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
  });
};

// --- COMPONENT: WELCOME SCREEN ---
const WelcomeScreen: React.FC<{ onStart: (farmName: string, gps: string) => void }> = ({ onStart }) => {
  const [farmName, setFarmName] = useState('');
  const [gpsLocation, setGpsLocation] = useState<string | null>(null);
  const [loadingGps, setLoadingGps] = useState(false);
  const [errorGps, setErrorGps] = useState<string | null>(null);

  const getGps = () => {
    setLoadingGps(true);
    setErrorGps(null);

    if (!navigator.geolocation) {
      setErrorGps('Trình duyệt không hỗ trợ GPS.');
      setLoadingGps(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setGpsLocation(`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
        setLoadingGps(false);
      },
      (error) => {
        setErrorGps('Không lấy được vị trí thực.');
        setLoadingGps(false);
      },
      { enableHighAccuracy: true, timeout: 5000 }
    );
  };

  const simulateGps = () => {
    setLoadingGps(true);
    setTimeout(() => {
        setGpsLocation("10.7769, 106.7009 (Giả lập)");
        setLoadingGps(false);
        setErrorGps(null);
        if (!farmName) setFarmName("Trại Heo Thử Nghiệm");
    }, 500);
  };

  const handleStart = () => {
    if (!farmName.trim()) {
      alert('Vui lòng nhập tên trại!');
      return;
    }
    if (!gpsLocation) {
      alert('Vui lòng lấy định vị GPS (hoặc dùng chế độ Test)!');
      return;
    }
    onStart(farmName, gpsLocation);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900 via-slate-950 to-slate-950 pointer-events-none"></div>
      
      <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl p-8 rounded-3xl border border-slate-800 shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
            <ShieldAlert size={40} className="text-slate-950" />
          </div>
          <h1 className="text-3xl font-black tracking-tight">ASF AUDIT PRO</h1>
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-2">Hệ thống Check-in</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">1. Tên Trang Trại</label>
            <input 
              type="text" 
              value={farmName}
              onChange={(e) => setFarmName(e.target.value)}
              placeholder="Nhập tên trại..."
              className="w-full bg-slate-950 border-2 border-slate-800 rounded-xl p-4 text-white font-bold focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">2. Định vị GPS (Bắt buộc)</label>
            <div className="flex gap-3">
              <div className={`flex-1 bg-slate-950 border-2 rounded-xl p-4 flex items-center font-mono text-sm ${gpsLocation ? 'border-emerald-500/50 text-emerald-400' : 'border-slate-800 text-slate-400'}`}>
                {loadingGps ? <span className="animate-pulse flex items-center gap-2"><RefreshCw size={14} className="animate-spin"/> Đang xử lý...</span> : gpsLocation || 'Chưa có dữ liệu'}
              </div>
              <button 
                onClick={getGps}
                disabled={loadingGps}
                className="bg-slate-800 hover:bg-slate-700 text-white p-4 rounded-xl border border-slate-700 transition-all active:scale-95"
                title="Lấy GPS Thật"
              >
                <MapPin size={24} />
              </button>
            </div>
            
            {!gpsLocation && (
                <div className="mt-3 text-center">
                    <button 
                        onClick={simulateGps}
                        className="text-xs font-bold text-emerald-500 hover:text-emerald-400 underline flex items-center justify-center gap-1 mx-auto"
                    >
                        <Globe size={12} /> Không lấy được GPS? Dùng chế độ TEST
                    </button>
                </div>
            )}
            
            {errorGps && (
              <p className="text-red-500 text-xs mt-2 font-bold flex items-center gap-1"><XCircle size={12}/> {errorGps}</p>
            )}
          </div>

          <button 
            onClick={handleStart}
            disabled={!gpsLocation}
            className={`w-full font-black py-5 rounded-2xl shadow-xl text-lg uppercase tracking-wider flex items-center justify-center gap-3 transition-all active:scale-95 mt-4 ${
                gpsLocation 
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-emerald-900/30' 
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            Vào đánh giá <Play size={20} fill="currentColor" />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- COMPONENT: RISK BADGE ---
const RiskBadge: React.FC<{ level: RiskLevel }> = ({ level }) => {
  const styles = {
    [RiskLevel.MINOR]: 'bg-blue-950 text-blue-400 border-blue-800',
    [RiskLevel.MAJOR]: 'bg-orange-950 text-orange-400 border-orange-800',
    [RiskLevel.CRITICAL]: 'bg-red-950 text-red-400 border-red-800 animate-pulse',
  };
  return (
    <span className={`px-2 py-1 rounded text-[10px] font-black border uppercase tracking-wider ${styles[level]}`}>
      {level}
    </span>
  );
};

// --- COMPONENT: AUDIT CARD ---
const AuditCard: React.FC<{
  item: AuditItem;
  onUpdate: (id: string, updates: Partial<AuditItem>) => void;
  gps: string;
  farmName: string;
}> = ({ item, onUpdate, gps, farmName }) => {
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);

  const applyWatermarkWithInfo = (imageUrl: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = imageUrl;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(imageUrl);

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const margin = 20;
        const fontSize = Math.max(20, Math.floor(canvas.width / 40));
        ctx.font = `bold ${fontSize}px sans-serif`;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.shadowColor = 'black';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;

        const now = new Date();
        const timeStr = now.toLocaleString('vi-VN');

        const lines = [
          'ASF AUDIT PRO | PIGFARM ARCHITECT',
          `TRẠI: ${farmName.toUpperCase()}`,
          `AUDITOR: Dr. Toàn`,
          `THỜI GIAN: ${timeStr}`,
          `GPS: ${gps}` 
        ];

        lines.forEach((line, index) => {
          ctx.fillText(line, margin, canvas.height - margin - (lines.length - 1 - index) * (fontSize + 10));
        });

        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
    });
  };

  const startSpeech = () => {
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Trình duyệt không hỗ trợ nhận diện giọng nói.');
      return;
    }
    if (!recognitionRef.current) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'vi-VN';
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.onstart = () => setIsRecording(true);
      recognition.onend = () => setIsRecording(false);
      recognition.onerror = () => setIsRecording(false);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        onUpdate(item.id, { reason: (item.reason || '') + ' ' + transcript });
      };
      recognitionRef.current = recognition;
    }
    recognitionRef.current.start();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const watermarked = await applyWatermarkWithInfo(event.target?.result as string);
        onUpdate(item.id, { evidence: watermarked });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Bạn muốn XÓA kết quả của mục này?')) {
      onUpdate(item.id, { status: null, reason: '', evidence: null });
    }
  };

  return (
    <div className={`p-5 rounded-2xl border transition-all duration-300 shadow-lg relative group ${
      item.status === 'PASS' ? 'border-emerald-600/50 bg-emerald-900/10' :
      item.status === 'FAIL' ? 'border-red-600 bg-red-900/10' :
      'border-slate-800 bg-slate-900'
    }`}>
      
      {item.status !== null && (
        <button 
          onClick={handleClear}
          className="absolute top-4 right-4 p-2 bg-slate-800 text-slate-400 rounded-lg hover:bg-red-600 hover:text-white transition-all shadow-md z-10 border border-slate-700"
          title="Xóa làm lại mục này"
        >
          <RotateCcw size={16} />
        </button>
      )}

      <div className="flex justify-between items-start mb-4 pr-12">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-slate-500 font-mono text-xs bg-slate-800 px-2 py-1 rounded">{item.id}</span>
            <RiskBadge level={item.risk} />
          </div>
          <h3 className="font-bold text-slate-100 text-lg leading-tight">{item.title}</h3>
          <p className="text-slate-400 text-sm mt-2 italic border-l-2 border-slate-700 pl-3 py-1">Standard: {item.standard}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mb-4">
        <button 
          onClick={() => onUpdate(item.id, { status: 'PASS' })}
          className={`py-3 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all active:scale-95 ${
            item.status === 'PASS' 
              ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-900/50' 
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-emerald-900/30 hover:text-emerald-500 hover:border-emerald-600/50'
          }`}
        >
          <CheckCircle size={20} /> ĐẠT
        </button>
        <button 
          onClick={() => onUpdate(item.id, { status: 'FAIL' })}
          className={`py-3 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all active:scale-95 ${
            item.status === 'FAIL' 
              ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-900/50' 
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-red-900/30 hover:text-red-500 hover:border-red-600/50'
          }`}
        >
          <XCircle size={20} /> KHÔNG ĐẠT
        </button>
      </div>

      {(item.status !== null) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300 bg-slate-950/50 p-4 rounded-xl border border-slate-800/50">
          <div className="relative">
            <label className="text-[10px] font-bold text-slate-500 uppercase mb-1 block">Ghi chú quan sát</label>
            <textarea
              value={item.reason}
              onChange={(e) => onUpdate(item.id, { reason: e.target.value })}
              placeholder="Nhập ghi chú hoặc bấm Micro để nói..."
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 h-24 resize-none"
            />
            <button onClick={startSpeech} className={`absolute bottom-3 right-3 p-2 rounded-full ${isRecording ? 'bg-red-600 animate-pulse' : 'bg-slate-800 border border-slate-700 hover:bg-slate-700'} text-white shadow-lg`}>
              {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
          </div>
          
          <div className="flex flex-col">
            <label className="text-[10px] font-bold text-slate-500 uppercase mb-1 block">Bằng chứng hình ảnh</label>
            <div className="relative flex-1 bg-slate-900 border-2 border-slate-800 border-dashed rounded-lg flex items-center justify-center overflow-hidden group min-h-[96px]">
              {item.evidence ? (
                <>
                  <img src={item.evidence} className="absolute inset-0 w-full h-full object-cover" alt="Minh chứng" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button onClick={() => onUpdate(item.id, { evidence: null })} className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 hover:bg-red-500">
                      <Trash2 size={14} /> Xóa ảnh
                    </button>
                  </div>
                </>
              ) : (
                <label className="flex flex-col items-center cursor-pointer text-slate-500 hover:text-emerald-500 w-full h-full justify-center p-4">
                  <Camera size={24} className="mb-2" />
                  <span className="text-[10px] uppercase font-bold text-center">Chụp/Tải Ảnh</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </label>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- COMPONENT: SUMMARY REPORT ---
const SummaryReport: React.FC<{ 
  modules: AuditModule[], 
  results: AuditResult,
  farmInfo: { name: string, gps: string },
  onBack: () => void,
  onReset: () => void 
}> = ({ modules, results, farmInfo, onBack, onReset }) => {
  const criticalFailsList = modules.flatMap(m => m.items.filter(i => i.status === 'FAIL' && i.risk === RiskLevel.CRITICAL));

  const handlePrint = () => {
    window.print();
    setTimeout(() => {
        if(window.confirm("Bạn đã xuất báo cáo xong. Bạn có muốn RESET dữ liệu để đánh giá trại mới không?")) {
            onReset();
        }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white text-black p-8 print:p-0 animate-in fade-in zoom-in-95 duration-300">
      <div className="max-w-4xl mx-auto space-y-8 print:space-y-6">
        
        {/* Toolbar */}
        <div className="flex items-center justify-between print:hidden mb-8 bg-slate-100 p-4 rounded-xl border border-slate-200 sticky top-4 z-50 shadow-lg">
          <button onClick={onBack} className="flex items-center gap-2 text-slate-600 hover:text-black font-bold px-4 py-2 hover:bg-slate-200 rounded-lg transition-all">
            <ArrowLeft size={20} /> Quay lại chỉnh sửa
          </button>
          <div className="flex gap-2">
            <button onClick={onReset} className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 font-bold transition-all border border-red-200">
              <History size={18} /> Tạo đánh giá mới
            </button>
            <button onClick={handlePrint} className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-bold shadow-lg active:scale-95 transition-all">
              <Printer size={18} /> IN BÁO CÁO / PDF
            </button>
          </div>
        </div>

        {/* Report Content */}
        <div className="text-center border-b-2 border-black pb-6">
          <div className="flex justify-center mb-4 text-emerald-600"><ShieldAlert size={64} /></div>
          <h1 className="text-4xl font-black uppercase tracking-tight mb-2">BÁO CÁO ĐÁNH GIÁ AN TOÀN SINH HỌC ASF</h1>
          <p className="text-lg font-bold text-slate-600 uppercase mb-4">{farmInfo.name}</p>
          <div className="inline-block border border-black px-4 py-2 rounded font-mono text-sm">GPS: {farmInfo.gps}</div>
          <div className="mt-4 flex justify-center gap-6 text-sm font-medium text-slate-500">
             <span>Ngày: {new Date().toLocaleDateString('vi-VN')}</span>
             <span>•</span>
             <span>Auditor: Dr. Toàn</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-6">
          <div className="p-6 border-2 border-black rounded-xl text-center">
            <p className="text-xs font-black uppercase text-slate-500 mb-2">ĐIỂM SỐ TỔNG</p>
            <p className="text-5xl font-black">{results.percentage.toFixed(1)}%</p>
          </div>
          <div className={`p-6 border-2 border-black rounded-xl text-center ${results.criticalFails > 0 ? 'bg-red-50' : ''}`}>
            <p className="text-xs font-black uppercase text-slate-500 mb-2">LỖI NGHIÊM TRỌNG</p>
            <p className={`text-5xl font-black ${results.criticalFails > 0 ? 'text-red-600' : 'text-slate-900'}`}>{results.criticalFails}</p>
          </div>
          
          {/* LOGIC HIỂN THỊ KẾT LUẬN CHUẨN */}
          <div className="p-6 border-2 border-black rounded-xl text-center">
            <p className="text-xs font-black uppercase text-slate-500 mb-2">KẾT LUẬN</p>
            <div className={`inline-block px-4 py-2 rounded-lg font-black text-xl text-white ${
              results.conclusion === 'PASS' ? 'bg-emerald-600' : 
              results.conclusion === 'FIX' ? 'bg-orange-500' : 
              results.conclusion === 'FAIL' ? 'bg-red-600' : 'bg-slate-500'
            }`}>
              {results.conclusion === 'PASS' ? 'ĐẠT CHUẨN' : 
               results.conclusion === 'FIX' ? 'CẦN KHẮC PHỤC' : 
               results.conclusion === 'FAIL' ? 'KHÔNG ĐẠT' : 'CHƯA ĐÁNH GIÁ'}
            </div>
          </div>
        </div>

        {/* Critical Fails Section */}
        {criticalFailsList.length > 0 && (
          <div className="border-2 border-red-600 rounded-xl overflow-hidden">
            <div className="bg-red-600 text-white p-4 font-bold flex items-center gap-2">
              <AlertTriangle /> CÁC VI PHẠM NGHIÊM TRỌNG (Cần xử lý ngay lập tức)
            </div>
            <div className="p-4 bg-red-50 grid gap-4">
              {criticalFailsList.map(item => (
                <div key={item.id} className="flex gap-4 border-b border-red-200 last:border-0 pb-4 last:pb-0">
                  <div className="flex-1">
                    <p className="font-bold text-red-900 text-lg">{item.id}. {item.title}</p>
                    <p className="text-red-800 text-sm mt-1 font-medium bg-red-100 p-2 rounded inline-block">Lý do: {item.reason || 'Không có ghi chú'}</p>
                  </div>
                  {item.evidence && (
                    <img src={item.evidence} className="w-24 h-24 object-cover rounded-lg border-2 border-red-200" alt="Evidence" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Module Details */}
        <div className="space-y-6">
          <h3 className="text-2xl font-black uppercase border-b-2 border-black pb-2">Chi tiết đánh giá theo khu vực</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {modules.map(mod => {
              const passCount = mod.items.filter(i => i.status === 'PASS').length;
              const total = mod.items.length;
              const percent = (passCount / total) * 100;
              return (
                <div key={mod.id} className="flex items-center justify-between p-3 border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">{mod.id}</div>
                    <span className="font-bold text-lg">{mod.name}</span>
                  </div>
                  <div className="text-right">
                    <span className={`font-black text-lg ${percent < 100 ? 'text-red-600' : 'text-emerald-600'}`}>
                      {passCount}/{total}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Signature */}
        <div className="mt-12 pt-8 border-t-2 border-black grid grid-cols-2 gap-20">
          <div className="text-center">
             <p className="font-bold uppercase text-slate-500 mb-16">Đại diện Trang Trại</p>
             <div className="border-t border-slate-400 w-2/3 mx-auto pt-2 text-sm">(Ký & Ghi rõ họ tên)</div>
          </div>
          <div className="text-center">
             <p className="font-bold uppercase text-slate-500 mb-16">Chuyên gia Đánh giá</p>
             <p className="font-serif italic text-2xl mb-4 font-bold text-emerald-800">Dr. Toàn</p>
             <div className="border-t border-slate-400 w-2/3 mx-auto pt-2 text-sm">Xác nhận điện tử</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [started, setStarted] = useState(false);
  const [farmInfo, setFarmInfo] = useState({ name: '', gps: '' });

  // INITIALIZATION STATE
  const [modules, setModules] = useState<AuditModule[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const { modules: savedModules } = JSON.parse(saved);
        // Merge logic
        return AUDIT_STRUCTURE.map(mod => {
          const savedMod = savedModules.find((m: any) => m.id === mod.id);
          return {
            ...mod,
            items: mod.items.map(item => {
              const savedItem = savedMod?.items?.find((i: any) => i.id === item.id);
              return savedItem 
                ? { ...item, status: savedItem.status, reason: savedItem.reason, evidence: savedItem.evidence }
                : { ...item, status: null, reason: '', evidence: null };
            })
          };
        });
      }
    } catch (e) {
      console.error("Load failed, using default", e);
    }
    return JSON.parse(JSON.stringify(AUDIT_STRUCTURE));
  });

  // Restore Farm Info separately
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const { info } = JSON.parse(saved);
      if (info && info.name) {
        setFarmInfo(info);
        setStarted(true);
      }
    }
  }, []);

  const [activeModule, setActiveModule] = useState<number | null>(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [dismissedCriticalAlert, setDismissedCriticalAlert] = useState(false);

  // Auto-save
  useEffect(() => {
    if (started) {
      const dataToSave = {
        info: farmInfo,
        modules: modules
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    }
  }, [modules, farmInfo, started]);

  // Scoring Logic - UPDATED
  const auditResults = useMemo((): AuditResult => {
    let score = 0;
    let totalPossible = 0;
    let criticalFails = 0;
    let hasStarted = false;

    modules.forEach(module => {
      module.items.forEach(item => {
        const weight = RISK_WEIGHTS[item.risk];
        totalPossible += weight;
        if(item.status !== null) hasStarted = true;

        if (item.status === 'PASS') {
          score += weight;
        } else if (item.status === 'FAIL' && item.risk === RiskLevel.CRITICAL) {
          criticalFails++;
        }
      });
    });

    const percentage = totalPossible === 0 ? 0 : (score / totalPossible) * 100;
    
    // Logic Kết luận mới:
    let conclusion: any = 'PASS';
    
    if (!hasStarted) {
        conclusion = 'PENDING'; // Chưa đánh giá
    } else if (criticalFails > 0) {
        conclusion = 'FAIL'; // Có lỗi Critical => Rớt ngay
    } else if (percentage < 80) {
        conclusion = 'FAIL'; // Điểm thấp => Rớt
    } else if (percentage < 95) {
        conclusion = 'FIX'; // Điểm trung bình => Khắc phục
    } else {
        conclusion = 'PASS'; // Điểm cao => Đạt
    }

    return { score, totalPossible, percentage, criticalFails, conclusion };
  }, [modules]);

  const updateItem = useCallback((itemId: string, updates: Partial<AuditItem>) => {
    setModules(prev => prev.map(mod => ({
      ...mod,
      items: mod.items.map(item => item.id === itemId ? { ...item, ...updates } : item)
    })));
    if (updates.status === 'PASS') setDismissedCriticalAlert(false);
  }, []);

  // --- HÀM RESET MẠNH (HARD RESET) ---
  const handleResetAudit = () => {
    if (window.confirm("CẢNH BÁO: Hành động này sẽ XÓA SẠCH toàn bộ dữ liệu đánh giá hiện tại!\n\nBạn có chắc chắn muốn làm mới (Reset) không?")) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload(); 
    }
  };

  const handleStartAudit = (name: string, gps: string) => {
    setFarmInfo({ name, gps });
    setStarted(true);
  };

  // --- RENDER ---

  if (!started) {
    return <WelcomeScreen onStart={handleStartAudit} />;
  }

  if (showSummary) {
    return <SummaryReport modules={modules} results={auditResults} farmInfo={farmInfo} onBack={() => setShowSummary(false)} onReset={handleResetAudit} />;
  }

  // LOGIC HIỂN THỊ HEADER THEO KẾT LUẬN MỚI
  const renderHeaderStatus = () => {
      const { conclusion } = auditResults;
      let label = 'SẴN SÀNG';
      let style = 'bg-slate-800 border-slate-700 text-slate-400';
      let icon = <Clock size={24} />;

      if (conclusion === 'FAIL') {
          label = 'KHÔNG ĐẠT';
          style = 'bg-red-500/10 border-red-500/30 text-red-400 animate-pulse';
          icon = <AlertTriangle size={24} />;
      } else if (conclusion === 'FIX') {
          label = 'CẦN KHẮC PHỤC';
          style = 'bg-orange-500/10 border-orange-500/30 text-orange-400';
          icon = <RefreshCw size={24} />;
      } else if (conclusion === 'PASS') {
          label = 'ĐẠT CHUẨN';
          style = 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400';
          icon = <CheckCircle size={24} />;
      }

      return (
        <div className={`hidden sm:flex px-4 py-2 rounded-xl border items-center gap-3 ${style}`}>
            {icon}
            <div>
                <div className="text-[10px] font-black uppercase opacity-70">Trạng thái</div>
                <div className="font-black text-sm">{label}</div>
            </div>
        </div>
      );
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-950 text-slate-100 selection:bg-emerald-500/30 font-sans">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static inset-0 z-50 w-80 bg-slate-900 border-r border-slate-800 transition-transform duration-300 ease-in-out flex flex-col shadow-2xl lg:shadow-none`}>
        <div className="p-6 pb-2">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg shadow-emerald-500/20">
              <ShieldAlert className="text-white" size={28} />
            </div>
            <div>
              <h1 className="font-black text-xl tracking-tight leading-none text-white">ASF AUDIT</h1>
              <p className="text-[9px] text-emerald-500 uppercase font-black tracking-[0.2em] mt-1 line-clamp-1">{farmInfo.name}</p>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden ml-auto p-2 text-slate-400">
              <XCircle size={24} />
            </button>
          </div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 px-2">Khu vực đánh giá ({modules.length})</div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 pb-4 space-y-1 custom-scrollbar">
          {modules.map((mod) => {
            const completedCount = mod.items.filter(i => i.status !== null).length;
            const isComplete = completedCount === mod.items.length;
            const hasFail = mod.items.some(i => i.status === 'FAIL');
            return (
              <button
                key={mod.id}
                onClick={() => { setActiveModule(mod.id); setIsSidebarOpen(false); }}
                className={`w-full text-left px-4 py-3.5 rounded-xl transition-all duration-200 group flex items-center gap-3 border ${
                  activeModule === mod.id 
                    ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-lg shadow-emerald-900/20' 
                    : 'bg-transparent border-transparent hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                  activeModule === mod.id ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-500 group-hover:bg-slate-700'
                }`}>
                  {getModuleIcon(mod.id)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="font-bold text-sm truncate">{mod.name.split(' (')[0]}</span>
                    {hasFail && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>}
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full transition-all duration-500 ${isComplete ? 'bg-emerald-500' : 'bg-slate-600'}`} style={{ width: `${(completedCount / mod.items.length) * 100}%` }} />
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="p-4 bg-slate-900 border-t border-slate-800">
          <button 
            onClick={handleResetAudit}
            className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-red-900/20 hover:text-red-400 hover:border-red-900/50 text-slate-400 text-xs font-bold transition-all flex items-center justify-center gap-2 border border-slate-700 group"
          >
            <History size={16} className="group-hover:-rotate-180 transition-transform duration-500" /> TẠO ĐÁNH GIÁ MỚI
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden h-screen">
        {/* Header */}
        <header className="flex-shrink-0 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800 z-30">
          <div className="px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="w-full lg:w-auto flex items-center justify-between gap-4">
              <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-slate-400 bg-slate-900 rounded-lg border border-slate-800"><Menu size={24} /></button>
              <div className="flex items-center gap-6">
                <div>
                   <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Điểm số</div>
                   <div className="text-4xl font-black text-white leading-none tracking-tighter flex items-baseline gap-1">
                     {auditResults.percentage.toFixed(1)}<span className="text-lg text-emerald-500">%</span>
                   </div>
                </div>
                
                {/* RENDER HEADER STATUS MỚI */}
                {renderHeaderStatus()}

              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="flex items-center gap-3 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0">
               <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl min-w-[140px]">
                 <div className="p-2 bg-red-500/20 text-red-500 rounded-lg"><ShieldAlert size={18}/></div>
                 <div><div className="text-[10px] font-bold text-slate-500 uppercase">Critical</div><div className={`font-black text-lg ${auditResults.criticalFails > 0 ? 'text-red-500' : 'text-slate-300'}`}>{auditResults.criticalFails}</div></div>
               </div>
               <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl min-w-[140px]">
                 <div className="p-2 bg-emerald-500/20 text-emerald-500 rounded-lg"><ClipboardCheck size={18}/></div>
                 <div><div className="text-[10px] font-bold text-slate-500 uppercase">Progress</div><div className="font-black text-lg text-slate-300">{Math.round((modules.reduce((acc, m) => acc + m.items.filter(i => i.status !== null).length, 0) / 90) * 100)}%</div></div>
               </div>
            </div>
          </div>
          <div className="h-1 w-full bg-slate-900"><div className={`h-full transition-all duration-1000 ${
              auditResults.conclusion === 'PASS' ? 'bg-emerald-500' : 
              auditResults.conclusion === 'FIX' ? 'bg-orange-500' : 
              auditResults.conclusion === 'FAIL' ? 'bg-red-600' : 'bg-slate-700'
          }`} style={{ width: `${auditResults.percentage}%` }} /></div>
        </header>

        {/* Audit Form */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 space-y-8 custom-scrollbar scroll-smooth">
          <div className="max-w-5xl mx-auto pb-24">
            {modules.map((mod) => (
              <section key={mod.id} id={`module-${mod.id}`} className={`${activeModule === mod.id ? 'block animate-in fade-in slide-in-from-right-8 duration-500' : 'hidden'}`}>
                <div className="mb-8 bg-gradient-to-r from-slate-900 to-slate-950 p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-slate-800 text-white flex items-center justify-center text-3xl shadow-inner border border-slate-700">{getModuleIcon(mod.id)}</div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-black bg-emerald-500 text-slate-950 px-2 py-0.5 rounded uppercase tracking-wider">Module 0{mod.id}</span>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{mod.items.length} Checkpoints</span>
                      </div>
                      <h2 className="text-3xl font-black text-white uppercase tracking-tight">{mod.name}</h2>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {mod.items.map((item) => (
                    <AuditCard key={item.id} item={item} onUpdate={updateItem} gps={farmInfo.gps} farmName={farmInfo.name} />
                  ))}
                </div>

                <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 p-6 border-t border-slate-800">
                  <div className="text-slate-500 text-sm font-medium italic">* Vui lòng kiểm tra kỹ trước khi chuyển tiếp. Dữ liệu tự động lưu.</div>
                  <div className="flex gap-4 w-full md:w-auto">
                    {mod.id > 1 && (
                      <button onClick={() => { setActiveModule(mod.id - 1); document.querySelector('main')?.scrollTo(0,0); }} className="flex-1 md:flex-none px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all border border-slate-700">← Quay lại</button>
                    )}
                    {mod.id < modules.length ? (
                      <button onClick={() => { setActiveModule(mod.id + 1); document.querySelector('main')?.scrollTo(0,0); }} className="flex-1 md:flex-none px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2">Module Tiếp Theo <ChevronRight size={18} /></button>
                    ) : (
                      <button onClick={() => setShowSummary(true)} className="flex-1 md:flex-none px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black transition-all shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2 animate-pulse"><Download size={20} /> HOÀN TẤT & XUẤT BÁO CÁO</button>
                    )}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* Global Critical Alert (with Close Button) */}
        {auditResults.criticalFails > 0 && !dismissedCriticalAlert && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 animate-bounce w-full max-w-md px-4">
            <div className="bg-red-600 text-white p-4 rounded-2xl shadow-2xl shadow-red-900/80 border-2 border-red-400 flex items-center gap-4 relative">
              <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-sm"><ShieldAlert size={32} /></div>
              <div className="flex-1">
                <p className="text-[10px] font-black uppercase tracking-widest leading-none opacity-90 mb-1">CẢNH BÁO AN TOÀN SINH HỌC</p>
                <p className="font-black text-lg leading-tight">PHÁT HIỆN LỖI NGHIÊM TRỌNG!</p>
                <p className="text-xs opacity-90 mt-0.5">Trại sẽ bị đánh giá KHÔNG ĐẠT ngay lập tức.</p>
              </div>
              <button onClick={(e) => { e.stopPropagation(); setDismissedCriticalAlert(true); }} className="absolute -top-2 -right-2 bg-slate-900 text-white p-1.5 rounded-full shadow-lg border border-slate-700 hover:bg-slate-800 cursor-pointer"><X size={16} /></button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}