import { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import confetti from 'canvas-confetti';
import {
  Calendar,
  Cloud,
  Copy,
  Sparkles,
  RotateCcw,
  Minus,
  Plus,
  PenLine,
  ChevronRight,
  HeartHandshake,
} from 'lucide-react';
import { ChipmunkVector } from './components/ChipmunkVector';
import { CatDesktopIcon } from './components/CatDesktopIcon';
import { DesktopIconModal } from './components/DesktopIconModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ReportCardTemplate } from './components/ReportCardTemplate';
import { ShareCardModal } from './components/ShareCardModal';
import { DirectEditModal } from './components/DirectEditModal';
import { Toast } from './components/Toast';
import { ToastState } from './types';

export default function App() {
  const [total, setTotal] = useState<number>(() => {
    const saved = localStorage.getItem('balloon_cozy_total');
    return saved !== null ? parseInt(saved, 10) || 0 : 0;
  });

  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [isJumping, setIsJumping] = useState<boolean>(false);
  const [showHeart, setShowHeart] = useState<boolean>(false);
  const [counterBump, setCounterBump] = useState<boolean>(false);

  // Modals & toast
  const [shareModalOpen, setShareModalOpen] = useState<boolean>(false);
  const [shareModalLoading, setShareModalLoading] = useState<boolean>(false);
  const [shareImageUrl, setShareImageUrl] = useState<string>('');
  const [directEditOpen, setDirectEditOpen] = useState<boolean>(false);
  const [desktopIconModalOpen, setDesktopIconModalOpen] = useState<boolean>(false);
  const [mascot, setMascot] = useState<'cat' | 'chipmunk'>('cat');
  const [toast, setToast] = useState<ToastState>({ show: false, message: '' });

  const cardRef = useRef<HTMLDivElement>(null);

  // Initialize date range to current week (Monday to Sunday)
  useEffect(() => {
    const savedStart = localStorage.getItem('balloon_cozy_start_date');
    const savedEnd = localStorage.getItem('balloon_cozy_end_date');

    if (savedStart && savedEnd) {
      setStartDate(savedStart);
      setEndDate(savedEnd);
    } else {
      setThisWeek();
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('balloon_cozy_total', total.toString());
  }, [total]);

  useEffect(() => {
    if (startDate) localStorage.setItem('balloon_cozy_start_date', startDate);
    if (endDate) localStorage.setItem('balloon_cozy_end_date', endDate);
  }, [startDate, endDate]);

  const formatDateString = (dateObj: Date): string => {
    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const dd = String(dateObj.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const setThisWeek = () => {
    const today = new Date();
    const currentDay = today.getDay(); // 0 is Sunday, 1 is Monday...
    const monday = new Date(today);
    const monDiff = currentDay === 0 ? -6 : 1 - currentDay;
    monday.setDate(today.getDate() + monDiff);

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);

    setStartDate(formatDateString(monday));
    setEndDate(formatDateString(sunday));
  };

  const setLastWeek = () => {
    const today = new Date();
    const currentDay = today.getDay();
    const monday = new Date(today);
    const monDiff = (currentDay === 0 ? -6 : 1 - currentDay) - 7;
    monday.setDate(today.getDate() + monDiff);

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);

    setStartDate(formatDateString(monday));
    setEndDate(formatDateString(sunday));
    showToast('📅 已切換至上週日期區間', '🗓️');
  };

  const getFormattedPeriod = (): string => {
    if (!startDate || !endDate) return '未設定區間';
    const startParts = startDate.split('-');
    const endParts = endDate.split('-');
    if (startParts.length < 3 || endParts.length < 3) return '未設定區間';
    return `${startParts[1]}/${startParts[2]} - ${endParts[1]}/${endParts[2]}`;
  };

  const getDisplayStartDate = (): string => {
    const parts = startDate.split('-');
    return parts.length === 3 ? `${parts[1]}月${parts[2]}日` : '開始日期';
  };

  const getDisplayEndDate = (): string => {
    const parts = endDate.split('-');
    return parts.length === 3 ? `${parts[1]}月${parts[2]}日` : '結束日期';
  };

  const showToast = (message: string, icon = '🎈') => {
    setToast({ show: true, message, icon });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 2800);
  };

  // Adjust count
  const adjustCount = (amount: number) => {
    setTotal((prev) => {
      const next = prev + amount;
      return next >= 0 ? next : 0;
    });

    // Trigger Chipmunk Jump animation
    setIsJumping(false);
    requestAnimationFrame(() => {
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 600);
    });

    // Bump counter
    setCounterBump(true);
    setTimeout(() => setCounterBump(false), 200);

    // If increasing, trigger flying heart/balloon + soft micro confetti
    if (amount > 0) {
      setShowHeart(true);
      setTimeout(() => setShowHeart(false), 600);

      if (amount >= 10) {
        confetti({
          particleCount: 25,
          spread: 45,
          origin: { y: 0.6 },
          colors: ['#FFB5B5', '#B5E2FF', '#FFECA3', '#C1E9C1', '#D9C1F2'],
        });
      }
    }
  };

  const pokeMascot = () => {
    setIsJumping(false);
    requestAnimationFrame(() => {
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 600);
    });

    if (mascot === 'cat') {
      const catEncouragements = [
        `🐱 喵～握緊五彩氣球，本週已溫暖陪伴了 ${total} 位朋友！`,
        `🐱 小虎斑貓咪向辛苦奉獻的心理師拍拍手打氣！`,
        `🐱 陽光灑進小房間，每一顆氣球都載著治癒與希望～`,
        `🐱 謝謝你溫柔傾聽每個心靈故事，今天也是元氣滿滿的一天！`,
        `🐱 喵嗚！點擊右上角「桌面圖示」可以將我放到你的桌面喔！`,
      ];
      const picked = catEncouragements[Math.floor(Math.random() * catEncouragements.length)];
      showToast(picked, '🐱');
    } else {
      const encouragements = [
        `🐿️ 飛吧！彩色氣球，本週已溫暖支持了 ${total} 位朋友！`,
        `🐿️ 花栗鼠為每位前來諮詢的朋友拍拍手！`,
        `🐿️ 辛苦了！心理健康支持是非常偉大溫柔的守護！`,
        `🐿️ 彩色氣球飄呀飄，載滿了大家的祝福與力量！`,
      ];
      const picked = encouragements[Math.floor(Math.random() * encouragements.length)];
      showToast(picked, '🐿️');
    }
  };

  const resetCount = () => {
    if (window.confirm('確定要將本週統計人數重設為 0 嗎？')) {
      setTotal(0);
      showToast('🎈 氣球全部放飛！歸零成功。', '✨');
    }
  };

  // Copy text to clipboard
  const copyToClipboard = async () => {
    const period = getFormattedPeriod();
    const textToCopy = `✨ 本週門診心理支持數量：${total} 位 ✨\n📅 統計期間：${period}\n🎈 感謝所有溫柔守護的心靈夥伴！`;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`🎈 複製成功！共溫暖支持了 ${total} 位！`, '📋');
      } else {
        const tempTextArea = document.createElement('textarea');
        tempTextArea.value = textToCopy;
        tempTextArea.style.position = 'fixed';
        tempTextArea.style.left = '-9999px';
        document.body.appendChild(tempTextArea);
        tempTextArea.select();
        document.execCommand('copy');
        document.body.removeChild(tempTextArea);
        showToast(`🎈 複製成功！共溫暖支持了 ${total} 位！`, '📋');
      }
    } catch {
      showToast('複製失敗，請手動複製文字', '❌');
    }
  };

  // Generate share card
  const generateShareCard = async () => {
    setShareModalOpen(true);
    setShareModalLoading(true);

    // Trigger celebratory confetti
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#FFB5B5', '#B5E2FF', '#FFECA3', '#C1E9C1', '#D9C1F2'],
    });

    // Wait for DOM to stabilize
    setTimeout(async () => {
      if (!cardRef.current) return;
      try {
        const canvas = await html2canvas(cardRef.current, {
          backgroundColor: '#F3F6FA',
          scale: 3, // Ultra-sharp 3x resolution
          useCORS: true,
          logging: false,
        });
        const base64Image = canvas.toDataURL('image/png');
        setShareImageUrl(base64Image);
        setShareModalLoading(false);
      } catch (err) {
        console.error('Card capture error:', err);
        setShareModalLoading(false);
        setShareModalOpen(false);
        showToast('卡片生成失敗，請再試一次', '⚠️');
      }
    }, 350);
  };

  const periodString = getFormattedPeriod();

  return (
    <div className="min-h-screen pb-16 px-4 flex flex-col justify-between relative selection:bg-[#FFB5B5]/40">
      {/* 🎈 五彩飄浮背景氣球 */}
      <div
        className="bg-balloon-particle w-10 h-12"
        style={{ left: '7%', animationDelay: '0s', animationDuration: '17s', backgroundColor: '#FFB5B5', color: '#FFB5B5' }}
      />
      <div
        className="bg-balloon-particle w-14 h-16"
        style={{ left: '26%', animationDelay: '4s', animationDuration: '20s', backgroundColor: '#B5E2FF', color: '#B5E2FF' }}
      />
      <div
        className="bg-balloon-particle w-11 h-13"
        style={{ left: '55%', animationDelay: '1.5s', animationDuration: '15s', backgroundColor: '#FFECA3', color: '#FFECA3' }}
      />
      <div
        className="bg-balloon-particle w-16 h-20"
        style={{ left: '78%', animationDelay: '6s', animationDuration: '22s', backgroundColor: '#C1E9C1', color: '#C1E9C1' }}
      />
      <div
        className="bg-balloon-particle w-12 h-15"
        style={{ left: '92%', animationDelay: '3s', animationDuration: '18s', backgroundColor: '#D9C1F2', color: '#D9C1F2' }}
      />

      {/* Header Navigation */}
      <header className="max-w-md w-full mx-auto pt-7 pb-4 flex justify-between items-center border-b-2 border-[#E3EDF7]/70 relative z-10">
        <div className="flex items-center gap-2.5">
          {/* Animated Flying Balloon Icon */}
          <div className="w-11 h-11 rounded-full bg-[#FFB5B5]/20 border-2 border-[#E3EDF7] flex items-center justify-center relative shadow-sm">
            <span className="text-xl animate-bounce">🎈</span>
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFB5B5] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FFB5B5]" />
            </span>
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-wider text-[#3D342E] cute-font flex items-center gap-1">
              BALLOON COZY <span className="text-xs text-[#FFB5B5]">🎈</span>
            </h1>
            <p className="text-[10px] text-[#8D5B4C] font-bold tracking-widest">
              每週門診心理支持統計
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <PWAInstallButton variant="compact" />
          <button
            id="header-desktop-icon-btn"
            type="button"
            onClick={() => setDesktopIconModalOpen(true)}
            className="text-[10px] bg-white hover:bg-[#FFB5B5]/15 border border-[#FFB5B5]/50 px-2.5 py-1.5 rounded-full text-[#8D5B4C] font-bold shadow-xs flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
            title="查看並下載依圖片製作的桌面 Icon"
          >
            <span className="text-xs">🐱</span> 桌面圖示
          </button>
          <span
            id="header-date-badge"
            className="text-[10px] bg-white border border-[#E3EDF7] px-2.5 py-1.5 rounded-full text-[#8D5B4C] shadow-sm font-semibold flex items-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFB5B5] animate-pulse" />
            {periodString}
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-md w-full mx-auto my-auto py-5 relative z-10">
        {/* Date Period Selector Card (Soft Cloud Design) */}
        <section className="bg-white rounded-[2rem] p-5 mb-5 border-2 border-[#E3EDF7] balloon-shadow relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-[#3D342E] tracking-wider uppercase flex items-center gap-2">
              <Cloud className="w-3.5 h-3.5 text-[#B5E2FF]" /> 選擇統計日期區間
            </h3>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={setThisWeek}
                className="text-[10px] px-2 py-0.5 bg-[#F3F6FA] hover:bg-[#E3EDF7] text-[#8D5B4C] rounded-md font-semibold transition-colors"
              >
                本週
              </button>
              <button
                type="button"
                onClick={setLastWeek}
                className="text-[10px] px-2 py-0.5 bg-[#F3F6FA] hover:bg-[#E3EDF7] text-[#8D5B4C] rounded-md font-semibold transition-colors"
              >
                上週
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 items-center bg-[#F3F6FA]/70 p-2 rounded-2xl border border-[#E3EDF7]/60">
            {/* Start Date */}
            <div className="col-span-3 relative bg-white hover:bg-[#F3F6FA] rounded-xl py-2 px-3 border border-[#E3EDF7] flex items-center justify-between transition-colors shadow-xs">
              <span id="start-date-label" className="text-xs font-bold text-[#8D5B4C]">
                {getDisplayStartDate()}
              </span>
              <Calendar className="w-3.5 h-3.5 text-[#FFB5B5]" />
              <input
                type="date"
                id="start-date-input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                title="選擇開始日期"
              />
            </div>

            <span className="col-span-1 text-center text-xs text-[#8D5B4C] font-extrabold">至</span>

            {/* End Date */}
            <div className="col-span-3 relative bg-white hover:bg-[#F3F6FA] rounded-xl py-2 px-3 border border-[#E3EDF7] flex items-center justify-between transition-colors shadow-xs">
              <span id="end-date-label" className="text-xs font-bold text-[#8D5B4C]">
                {getDisplayEndDate()}
              </span>
              <Calendar className="w-3.5 h-3.5 text-[#FFB5B5]" />
              <input
                type="date"
                id="end-date-input"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                title="選擇結束日期"
              />
            </div>
          </div>
        </section>

        {/* Total Result Banner (Hero Card with Dynamic Balloon Mascot) */}
        <section className="bg-white rounded-[2.5rem] p-7 mb-5 balloon-shadow border-2 border-[#E3EDF7] relative overflow-hidden flex flex-col items-center">
          {/* Top background gentle accent */}
          <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#B5E2FF]/20 rounded-full blur-xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-[#FFB5B5]/20 rounded-full blur-xl pointer-events-none" />

          {/* Mascot Selector & Desktop Icon Button Pill */}
          <div className="flex items-center justify-between w-full mb-3 z-10">
            <div className="flex bg-[#F3F6FA] p-0.5 rounded-full border border-[#E3EDF7]">
              <button
                type="button"
                onClick={() => setMascot('cat')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all flex items-center gap-1 ${
                  mascot === 'cat'
                    ? 'bg-white text-[#8D5B4C] shadow-xs'
                    : 'text-[#8D5B4C]/60 hover:text-[#8D5B4C]'
                }`}
              >
                <span>🐱</span> 氣球小貓 (桌面圖示)
              </button>
              <button
                type="button"
                onClick={() => setMascot('chipmunk')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all flex items-center gap-1 ${
                  mascot === 'chipmunk'
                    ? 'bg-white text-[#8D5B4C] shadow-xs'
                    : 'text-[#8D5B4C]/60 hover:text-[#8D5B4C]'
                }`}
              >
                <span>🐿️</span> 氣球花栗鼠
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDesktopIconModalOpen(true)}
              className="text-[10px] text-[#8D5B4C] hover:text-[#3D342E] bg-[#FFB5B5]/15 hover:bg-[#FFB5B5]/25 border border-[#FFB5B5]/40 px-2 py-0.5 rounded-full font-bold transition-colors flex items-center gap-0.5"
            >
              <Sparkles className="w-2.5 h-2.5 text-[#FFB5B5]" /> 獲取圖示
            </button>
          </div>

          {/* Dynamic Interactive Mascot Canvas */}
          <div className="w-full h-44 flex justify-center items-end relative mb-2">
            {/* Floating Small Balloon upon Addition */}
            <div
              id="floating-heart"
              className={`absolute bottom-32 left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-500 ease-out z-20 ${
                showHeart
                  ? 'opacity-100 -translate-y-12 scale-150 rotate-12'
                  : 'opacity-0 translate-y-0 scale-100'
              }`}
            >
              <span className="text-2xl drop-shadow-sm">🎈</span>
            </div>

            {mascot === 'cat' ? (
              <div className="flex flex-col items-center">
                <CatDesktopIcon
                  onClick={pokeMascot}
                  isJumping={isJumping}
                  size={148}
                  className="rounded-[24px] shadow-lg border border-white/80"
                />
              </div>
            ) : (
              <ChipmunkVector onClick={pokeMascot} isJumping={isJumping} />
            )}
          </div>

          <p
            id="card-period-display"
            className="text-[#8D5B4C] tracking-widest uppercase text-[10px] font-extrabold mb-1"
          >
            統計期間：{periodString}
          </p>
          <h2 className="font-extrabold text-xl text-[#3D342E] tracking-wide flex items-center gap-1.5 justify-center">
            <span>本週支持心理數量</span>
          </h2>

          {/* Big Cute Counter Result Display (Clickable for Direct Edit) */}
          <div
            onClick={() => setDirectEditOpen(true)}
            className="group flex items-baseline justify-center gap-1.5 my-4 relative cursor-pointer select-none px-4 py-2 rounded-2xl hover:bg-[#F3F6FA]/80 transition-colors"
            title="點選可直接用鍵盤修改人數"
          >
            <span className="text-xs text-[#8D5B4C] mr-1.5 font-bold">共</span>
            <span
              id="total-count-display"
              className={`cute-font text-8xl font-black text-[#FFB5B5] transition-transform duration-200 select-none tracking-tight ${
                counterBump ? 'scale-110' : 'scale-100'
              }`}
              style={{
                color: '#FFB5B5',
                textShadow: '0 4px 14px rgba(255,181,181,0.25)',
              }}
            >
              {total}
            </span>
            <span className="text-lg text-[#3D342E] font-extrabold ml-1.5">位</span>

            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-[10px] text-[#8D5B4C] font-semibold flex items-center gap-0.5 transition-opacity bg-white px-2 py-0.5 rounded-full border border-[#E3EDF7] shadow-xs">
              <PenLine className="w-2.5 h-2.5" /> 點擊直接輸入
            </span>
          </div>
        </section>

        {/* Dynamic Counter Adjuster Control Panel (Bubble Styled) */}
        <section className="bg-white rounded-[2rem] p-6 mb-5 border-2 border-[#E3EDF7] balloon-shadow relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-24 h-24 bg-[#B5E2FF]/10 rounded-full pointer-events-none" />

          <h3 className="text-[11px] font-black text-[#8D5B4C] text-center mb-4 tracking-widest uppercase flex items-center justify-center gap-1.5">
            <span>🎈</span> 繽紛氣球加減器 <span>🎈</span>
          </h3>

          <div className="grid grid-cols-2 gap-3.5">
            {/* Minus Column */}
            <div className="flex flex-col gap-2.5">
              <button
                id="minus-10-btn"
                type="button"
                onClick={() => adjustCount(-10)}
                className="py-3 px-4 rounded-2xl border-2 border-[#E3EDF7] bg-[#F5F8FC] text-[#3D342E] hover:bg-[#E3EDF7]/60 active:scale-95 font-bold text-xs transition-all flex items-center justify-center gap-1 shadow-xs"
              >
                <span className="text-[10px] opacity-70">減少</span> -10
              </button>
              <button
                id="minus-1-btn"
                type="button"
                onClick={() => adjustCount(-1)}
                className="py-3.5 px-4 rounded-2xl bg-[#E3EDF7] border border-[#E3EDF7] text-[#3D342E] hover:bg-[#d6e3f0] active:scale-95 font-black text-xl transition-all flex items-center justify-center shadow-xs"
                title="減少 1 位"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>

            {/* Plus Column */}
            <div className="flex flex-col gap-2.5">
              <button
                id="plus-10-btn"
                type="button"
                onClick={() => adjustCount(10)}
                className="py-3 px-4 rounded-2xl bg-[#FFB5B5]/20 text-[#8D5B4C] hover:bg-[#FFB5B5]/30 active:scale-95 font-bold text-xs border border-[#FFB5B5]/40 transition-all flex items-center justify-center gap-1 shadow-xs"
              >
                <span className="text-[10px] opacity-70">增加</span> +10
              </button>
              <button
                id="plus-1-btn"
                type="button"
                onClick={() => adjustCount(1)}
                className="py-3.5 px-4 rounded-2xl text-white active:scale-95 font-black text-xl shadow-md transition-all flex items-center justify-center hover:opacity-95"
                style={{ backgroundColor: '#FFB5B5' }}
                title="增加 1 位"
              >
                <Plus className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              id="direct-edit-btn"
              type="button"
              onClick={() => setDirectEditOpen(true)}
              className="text-[10px] font-bold text-[#8D5B4C] hover:text-[#3D342E] transition-colors py-1.5 px-3.5 rounded-full bg-[#F3F6FA] hover:bg-[#E3EDF7] flex items-center gap-1"
            >
              <PenLine className="w-3 h-3" /> 輸入數字
            </button>
            <button
              id="reset-count-btn"
              type="button"
              onClick={resetCount}
              className="text-[10px] font-bold text-[#8D5B4C] hover:text-[#3D342E] transition-colors py-1.5 px-3.5 rounded-full bg-[#F3F6FA] hover:bg-[#E3EDF7] flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> 重設歸零
            </button>
          </div>
        </section>

        {/* Action Buttons (Copy, Generate Share Card, Desktop Icon, PWA Install) */}
        <div className="flex flex-col gap-3">
          <PWAInstallButton variant="full" />
          <button
            id="desktop-icon-action-btn"
            type="button"
            onClick={() => setDesktopIconModalOpen(true)}
            className="w-full py-3.5 rounded-2xl text-sm font-bold tracking-wide bg-[#F3F6FA] hover:bg-[#E3EDF7] border-2 border-[#B5E2FF] text-[#3D342E] shadow-sm active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>🐱</span> 氣球貓咪桌面圖示專區 (高清 PNG / 向量 SVG 下載)
          </button>
          <button
            id="copy-text-btn"
            type="button"
            onClick={copyToClipboard}
            className="w-full py-3.5 rounded-2xl text-sm font-bold tracking-wide bg-white border-2 border-[#FFB5B5] text-[#8D5B4C] shadow-sm hover:bg-[#FFB5B5]/10 active:scale-95 transition-all duration-150 flex items-center justify-center gap-2"
          >
            <Copy className="w-4 h-4 text-[#FFB5B5]" /> 一鍵複製文字 (帶可愛 Emoji)
          </button>
          <button
            id="generate-card-btn"
            type="button"
            onClick={generateShareCard}
            className="w-full py-4 rounded-2xl text-sm font-extrabold tracking-wide bg-[#8D5B4C] text-white shadow-lg hover:bg-opacity-90 active:scale-95 transition-all duration-150 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" /> 生成氣球分享卡片 (長按儲存)
          </button>
        </div>

        {/* Warm footer note */}
        <p className="text-center text-[10px] text-[#8D5B4C]/70 mt-6 font-semibold flex items-center justify-center gap-1">
          <HeartHandshake className="w-3 h-3 text-[#FFB5B5]" /> 為每一個需要傾聽的心靈，送上最溫柔的氣球
        </p>
      </main>

      {/* Hidden Card Wrapper for html2canvas to screenshot */}
      <div id="hidden-card-wrapper" className="absolute left-[-9999px] top-[-9999px]">
        <ReportCardTemplate
          cardRef={cardRef}
          total={total}
          periodText={periodString}
        />
      </div>

      {/* Share Card Modal */}
      <ShareCardModal
        isOpen={shareModalOpen}
        isLoading={shareModalLoading}
        imageUrl={shareImageUrl}
        onClose={() => setShareModalOpen(false)}
        onToast={(msg) => showToast(msg, '✨')}
      />

      {/* Direct Edit Modal */}
      <DirectEditModal
        isOpen={directEditOpen}
        currentValue={total}
        onClose={() => setDirectEditOpen(false)}
        onConfirm={(val) => {
          setTotal(val);
          showToast(`已更新為 ${val} 位！`, '✏️');
        }}
      />

      {/* Desktop Icon Showcase & Download Modal */}
      <DesktopIconModal
        isOpen={desktopIconModalOpen}
        onClose={() => setDesktopIconModalOpen(false)}
        onToast={(msg) => showToast(msg, '🎈')}
      />

      {/* Offline Status Connectivity Banner */}
      <OfflineIndicator />

      {/* Toast Notification */}
      <Toast toast={toast} />
    </div>
  );
}
