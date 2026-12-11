import { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import confetti from 'canvas-confetti';
import {
  Calendar,
  BookOpen,
  Copy,
  RotateCcw,
  Minus,
  Plus,
  PenLine,
  Image as ImageIcon,
  HeartHandshake,
} from 'lucide-react';
import { PandaReadingMascot } from './components/PandaReadingMascot';
import { CatDesktopIcon } from './components/CatDesktopIcon';
import { ChipmunkVector } from './components/ChipmunkVector';
import { FolkCornerFloral, FolkDivider } from './components/FolkFloralDecor';
import { DesktopIconModal } from './components/DesktopIconModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ReportCardTemplate } from './components/ReportCardTemplate';
import { ShareCardModal } from './components/ShareCardModal';
import { DirectEditModal } from './components/DirectEditModal';
import { Toast } from './components/Toast';
import { ToastState } from './types';
import folkBackdropImg from './assets/images/folk_gouache_backdrop_1796997472331.jpg';

export default function App() {
  const [total, setTotal] = useState<number>(() => {
    const saved = localStorage.getItem('balloon_cozy_total');
    return saved !== null ? parseInt(saved, 10) || 0 : 0;
  });

  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [isJumping, setIsJumping] = useState<boolean>(false);
  const [showFloatingSpark, setShowFloatingSpark] = useState<boolean>(false);
  const [counterBump, setCounterBump] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  // Modals & toast
  const [shareModalOpen, setShareModalOpen] = useState<boolean>(false);
  const [shareModalLoading, setShareModalLoading] = useState<boolean>(false);
  const [shareImageUrl, setShareImageUrl] = useState<string>('');
  const [directEditOpen, setDirectEditOpen] = useState<boolean>(false);
  const [desktopIconModalOpen, setDesktopIconModalOpen] = useState<boolean>(false);
  const [mascot, setMascot] = useState<'panda' | 'cat' | 'chipmunk'>('panda');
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

  // Auto-cancel 2-step reset confirmation after 3 seconds
  useEffect(() => {
    if (!confirmReset) return;
    const timer = setTimeout(() => setConfirmReset(false), 3000);
    return () => clearTimeout(timer);
  }, [confirmReset]);

  const formatDateString = (dateObj: Date): string => {
    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const dd = String(dateObj.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const setThisWeek = () => {
    const today = new Date();
    const currentDay = today.getDay();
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
    showToast('已切換至上週統計期間', '📅');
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

  const showToast = (message: string, icon = '🐼') => {
    setToast({ show: true, message, icon });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 2800);
  };

  // Adjust count
  const adjustCount = (amount: number) => {
    setConfirmReset(false);
    setTotal((prev) => {
      const next = prev + amount;
      return next >= 0 ? next : 0;
    });

    setIsJumping(false);
    requestAnimationFrame(() => {
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 550);
    });

    setCounterBump(true);
    setTimeout(() => setCounterBump(false), 200);

    if (amount > 0) {
      setShowFloatingSpark(true);
      setTimeout(() => setShowFloatingSpark(false), 550);

      if (amount >= 10) {
        confetti({
          particleCount: 24,
          spread: 48,
          origin: { y: 0.6 },
          colors: ['#B83B2B', '#D59233', '#4E6E52', '#F3D99B', '#D6604D'],
        });
      }
    }
  };

  const pokeMascot = () => {
    setIsJumping(false);
    requestAnimationFrame(() => {
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 550);
    });

    if (mascot === 'panda') {
      const pandaNotes = [
        `眼鏡貓熊翻開溫柔的筆記本：本週已陪伴支持了 ${total} 位朋友。`,
        `沏一壺熱茶，讀一頁好書，謝謝心理師每一份沉靜而堅定的傾聽。`,
        `水粉畫裡的小花正悄悄綻放，辛苦了，今天也要好好照顧自己喔！`,
        `在柔和的紙頁與暖陽間，每一筆紀錄都是心靈被接住的痕跡。`,
      ];
      const picked = pandaNotes[Math.floor(Math.random() * pandaNotes.length)];
      showToast(picked, '🐼');
    } else if (mascot === 'cat') {
      const catNotes = [
        `小虎斑貓咪握著氣球，本週已溫暖陪伴了 ${total} 位朋友！`,
        `點選右上角「桌面圖示」可以下載並將氣球貓咪放到你的桌面喔！`,
      ];
      const picked = catNotes[Math.floor(Math.random() * catNotes.length)];
      showToast(picked, '🐱');
    } else {
      const chipmunkNotes = [
        `拿著星星仙女棒的小花栗鼠揮出溫暖星光：本週已支持陪伴了 ${total} 位朋友！`,
        `花栗鼠點亮水粉童話裡的星星魔法，為每位門診夥伴與心理師加油打氣！`,
        `辛苦了，每一份傾聽都像仙女棒的微光一樣溫柔而有力量！`,
      ];
      const picked = chipmunkNotes[Math.floor(Math.random() * chipmunkNotes.length)];
      showToast(picked, '🪄');
    }
  };

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setTotal(0);
    setConfirmReset(false);
    showToast('已將本週統計人數重設為 0', '📖');
  };

  const periodString = getFormattedPeriod();

  // Exact copy format requested by user
  const copyTextPreview = `✨ 本週門診心理支持數量： ${total} 位 ✨\n📅 統計期間：${periodString}`;

  // Copy text to clipboard
  const copyToClipboard = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(copyTextPreview);
        showToast(`複製成功！已複製 ${total} 位統計文字`, '📋');
      } else {
        const tempTextArea = document.createElement('textarea');
        tempTextArea.value = copyTextPreview;
        tempTextArea.style.position = 'fixed';
        tempTextArea.style.left = '-9999px';
        document.body.appendChild(tempTextArea);
        tempTextArea.select();
        document.execCommand('copy');
        document.body.removeChild(tempTextArea);
        showToast(`複製成功！已複製 ${total} 位統計文字`, '📋');
      }
    } catch {
      showToast('複製失敗，請手動複製文字', '⚠️');
    }
  };

  // Generate share card
  const generateShareCard = async () => {
    setShareModalOpen(true);
    setShareModalLoading(true);

    confetti({
      particleCount: 42,
      spread: 65,
      origin: { y: 0.5 },
      colors: ['#B83B2B', '#D59233', '#4E6E52', '#F3D99B', '#D6604D'],
    });

    setTimeout(async () => {
      if (!cardRef.current) return;
      try {
        const canvas = await html2canvas(cardRef.current, {
          backgroundColor: '#F6EFE2',
          scale: 3,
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

  return (
    <div className="min-h-screen gouache-paper-bg pb-16 relative selection:bg-[#D59233]/30">
      {/* Top Folk Decorative Paper Strip */}
      <div
        className="h-2.5 w-full bg-repeat-x opacity-85 border-b border-[#D59233]/50"
        style={{
          backgroundImage: `url(${folkBackdropImg})`,
          backgroundSize: '260px auto',
          backgroundPosition: 'center top',
        }}
        aria-hidden="true"
      />

      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 pb-4 flex items-center justify-between gap-4 border-b border-[#DFCFB7]">
        {/* Zone 1: Brand Title */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="storybook-font text-lg sm:text-xl font-bold tracking-tight text-[#B83B2B] whitespace-nowrap shrink-0">
            Folk Tale Studio
          </span>
          <span className="hidden sm:inline text-[#DFCFB7]" aria-hidden="true">|</span>
          <span className="hidden sm:inline text-xs font-medium text-[#6A5144] truncate">
            每週門診心理支持統計
          </span>
        </div>

        {/* Zone 2: Quiet Unboxed Period Metadata */}
        <div
          id="header-date-badge"
          className="hidden md:flex items-center gap-2 text-xs font-medium text-[#6A5144] whitespace-nowrap shrink-0"
        >
          <span>統計期間</span>
          <span aria-hidden="true">·</span>
          <span className="font-bold text-[#2B211C] tabular-nums">{periodString}</span>
        </div>

        {/* Zone 3: Utility Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <PWAInstallButton variant="compact" />
          <button
            id="header-desktop-icon-btn"
            type="button"
            onClick={() => setDesktopIconModalOpen(true)}
            className="min-h-[40px] px-3 py-2 rounded-xl bg-[#FFFDF7] hover:bg-[#EFE5D3] border border-[#DFCFB7] text-[#2B211C] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="查看並下載 PWA 桌面圖示"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#B83B2B]" />
            <span>桌面圖示</span>
          </button>
        </div>
      </header>

      {/* Main Responsive Container */}
      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: Storybook Hero Mascot & Tactile Counter */}
          <section className="lg:col-span-7 gouache-card rounded-3xl p-6 sm:p-8 border border-[#DFCFB7] relative overflow-hidden">
            {/* Folk Gouache Corner Florals */}
            <FolkCornerFloral className="w-20 h-20 absolute top-1 left-1 opacity-85" />
            <FolkCornerFloral className="w-20 h-20 absolute top-1 right-1 opacity-85" flip />

            {/* Top Mascot Switcher & Quiet Story Subtitle */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5 relative z-10">
              <div className="flex items-center gap-1 p-1 bg-[#EFE5D3] rounded-xl border border-[#DFCFB7]">
                <button
                  type="button"
                  onClick={() => setMascot('panda')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    mascot === 'panda'
                      ? 'bg-[#FFFDF7] text-[#B83B2B] shadow-xs'
                      : 'text-[#6A5144] hover:text-[#2B211C]'
                  }`}
                >
                  眼鏡貓熊
                </button>
                <button
                  type="button"
                  onClick={() => setMascot('cat')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    mascot === 'cat'
                      ? 'bg-[#FFFDF7] text-[#B83B2B] shadow-xs'
                      : 'text-[#6A5144] hover:text-[#2B211C]'
                  }`}
                >
                  氣球小貓
                </button>
                <button
                  type="button"
                  onClick={() => setMascot('chipmunk')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    mascot === 'chipmunk'
                      ? 'bg-[#FFFDF7] text-[#B83B2B] shadow-xs'
                      : 'text-[#6A5144] hover:text-[#2B211C]'
                  }`}
                >
                  仙女棒花栗鼠
                </button>
              </div>

              <span className="text-xs text-[#4E6E52] font-semibold">
                民俗圖案水粉童話
              </span>
            </div>

            {/* Interactive Storybook Mascot Canvas */}
            <div className="w-full flex flex-col items-center justify-center relative my-2 z-10">
              <div
                id="floating-heart"
                className={`absolute -top-3 left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-500 ease-out z-20 text-sm font-bold text-[#B83B2B] ${
                  showFloatingSpark
                    ? 'opacity-100 -translate-y-6 scale-125'
                    : 'opacity-0 translate-y-0 scale-100'
                }`}
              >
                +1 溫柔支持
              </div>

              {mascot === 'panda' ? (
                <PandaReadingMascot
                  onClick={pokeMascot}
                  isJumping={isJumping}
                  size={200}
                />
              ) : mascot === 'cat' ? (
                <CatDesktopIcon
                  onClick={pokeMascot}
                  isJumping={isJumping}
                  size={184}
                  className="rounded-[24px] shadow-md border-2 border-[#D59233]/60 p-1 bg-[#FFFDF7]"
                />
              ) : (
                <ChipmunkVector
                  onClick={pokeMascot}
                  isJumping={isJumping}
                  size={200}
                />
              )}
            </div>

            {/* Quiet Metadata & Headline */}
            <div className="text-center mt-4 relative z-10">
              <p
                id="card-period-display"
                className="text-xs text-[#6A5144] font-medium mb-1"
              >
                統計期間 <span aria-hidden="true">·</span>{' '}
                <span className="font-bold text-[#2B211C] tabular-nums">{periodString}</span>
              </p>
              <h1 className="text-xl sm:text-2xl font-bold text-[#2B211C] tracking-wide">
                本週門診心理支持數量
              </h1>

              <FolkDivider className="my-3" />

              {/* Big Tabular Counter Display (Clickable for Direct Edit) */}
              <button
                type="button"
                onClick={() => setDirectEditOpen(true)}
                className="group inline-flex items-baseline justify-center gap-2 my-2 px-6 py-2 rounded-2xl hover:bg-[#EFE5D3]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B2B]"
                title="點擊可直接輸入人數"
              >
                <span className="text-sm text-[#6A5144] font-bold">共</span>
                <span
                  id="total-count-display"
                  className={`storybook-font text-7xl sm:text-8xl font-extrabold text-[#B83B2B] tabular-nums transition-transform duration-150 tracking-tight ${
                    counterBump ? 'scale-105' : 'scale-100'
                  }`}
                >
                  {total}
                </span>
                <span className="text-lg text-[#2B211C] font-bold">位</span>
                <PenLine className="w-4 h-4 text-[#6A5144] opacity-0 group-hover:opacity-100 transition-opacity ml-1" />
              </button>
            </div>

            {/* Tactile Counter Adjuster Controls */}
            <div className="mt-5 pt-5 border-t border-[#DFCFB7] relative z-10">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {/* Minus Column */}
                <div className="flex flex-col gap-2.5">
                  <button
                    id="minus-10-btn"
                    type="button"
                    onClick={() => adjustCount(-10)}
                    className="min-h-[44px] py-2.5 px-4 rounded-xl border border-[#DFCFB7] bg-[#F6EFE2] text-[#2B211C] hover:bg-[#EFE5D3] active:scale-[0.98] font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>減少</span>
                    <span className="tabular-nums">-10</span>
                  </button>
                  <button
                    id="minus-1-btn"
                    type="button"
                    onClick={() => adjustCount(-1)}
                    className="min-h-[52px] py-3 px-4 rounded-xl bg-[#EFE5D3] border border-[#DFCFB7] text-[#2B211C] hover:bg-[#E4D5BC] active:scale-[0.98] font-bold text-lg transition-all flex items-center justify-center cursor-pointer"
                    title="減少 1 位"
                    aria-label="減少 1 位"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                </div>

                {/* Plus Column */}
                <div className="flex flex-col gap-2.5">
                  <button
                    id="plus-10-btn"
                    type="button"
                    onClick={() => adjustCount(10)}
                    className="min-h-[44px] py-2.5 px-4 rounded-xl bg-[#D59233]/18 text-[#2B211C] hover:bg-[#D59233]/28 active:scale-[0.98] font-bold text-xs border border-[#D59233]/50 transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>增加</span>
                    <span className="tabular-nums">+10</span>
                  </button>
                  <button
                    id="plus-1-btn"
                    type="button"
                    onClick={() => adjustCount(1)}
                    className="min-h-[52px] py-3 px-4 rounded-xl bg-[#B83B2B] text-white hover:bg-[#9E3122] active:scale-[0.98] font-bold text-lg shadow-sm transition-all flex items-center justify-center cursor-pointer"
                    title="增加 1 位"
                    aria-label="增加 1 位"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Secondary Counter Tools */}
              <div className="mt-4 flex items-center justify-center gap-4">
                <button
                  id="direct-edit-btn"
                  type="button"
                  onClick={() => setDirectEditOpen(true)}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold text-[#6A5144] hover:text-[#2B211C] hover:bg-[#EFE5D3] transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <PenLine className="w-3.5 h-3.5" /> 輸入數字
                </button>
                <span className="text-[#DFCFB7]" aria-hidden="true">|</span>
                <button
                  id="reset-count-btn"
                  type="button"
                  onClick={handleResetClick}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    confirmReset
                      ? 'bg-[#B83B2B] text-white'
                      : 'text-[#6A5144] hover:text-[#B83B2B] hover:bg-[#EFE5D3]'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {confirmReset ? '再次點擊確認歸零' : '重設歸零'}
                </button>
              </div>
            </div>
          </section>

          {/* RIGHT COLUMN: Period Selector, Copy Output & Share Tools */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Date Period Selector Card */}
            <section className="gouache-card rounded-3xl p-5 sm:p-6 border border-[#DFCFB7]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="text-sm font-bold text-[#2B211C] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#B83B2B]" />
                  <span>選擇統計日期區間</span>
                </h2>
                <div className="flex items-center gap-1 p-1 bg-[#EFE5D3] rounded-lg border border-[#DFCFB7]">
                  <button
                    type="button"
                    onClick={setThisWeek}
                    className="min-h-[32px] px-2.5 py-1 text-xs bg-[#FFFDF7] hover:bg-white text-[#2B211C] rounded-md font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    本週
                  </button>
                  <button
                    type="button"
                    onClick={setLastWeek}
                    className="min-h-[32px] px-2.5 py-1 text-xs hover:bg-[#FFFDF7] text-[#6A5144] hover:text-[#2B211C] rounded-md font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    上週
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 items-center gap-1.5">
                {/* Start Date */}
                <div className="col-span-3 relative min-h-[44px] bg-[#F6EFE2] hover:bg-[#EFE5D3] rounded-xl py-2.5 px-3 border border-[#DFCFB7] flex items-center justify-between transition-colors">
                  <span id="start-date-label" className="text-xs font-bold text-[#2B211C] tabular-nums">
                    {getDisplayStartDate()}
                  </span>
                  <Calendar className="w-3.5 h-3.5 text-[#B83B2B] shrink-0" />
                  <input
                    type="date"
                    id="start-date-input"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                    title="選擇開始日期"
                  />
                </div>

                <span className="col-span-1 text-center text-xs text-[#6A5144] font-bold">
                  至
                </span>

                {/* End Date */}
                <div className="col-span-3 relative min-h-[44px] bg-[#F6EFE2] hover:bg-[#EFE5D3] rounded-xl py-2.5 px-3 border border-[#DFCFB7] flex items-center justify-between transition-colors">
                  <span id="end-date-label" className="text-xs font-bold text-[#2B211C] tabular-nums">
                    {getDisplayEndDate()}
                  </span>
                  <Calendar className="w-3.5 h-3.5 text-[#B83B2B] shrink-0" />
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

            {/* Copy Text & Share Card Panel */}
            <section className="gouache-card rounded-3xl p-5 sm:p-6 border border-[#DFCFB7] flex flex-col gap-3.5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#2B211C] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#4E6E52]" />
                  <span>紀錄彙整與分享</span>
                </h2>
              </div>

              {/* Clean Live Text Preview matching requested copy format */}
              <div className="p-3.5 rounded-xl bg-[#F6EFE2] border border-[#DFCFB7] text-xs text-[#2B211C] leading-relaxed font-medium whitespace-pre-line select-all">
                {copyTextPreview}
              </div>

              <button
                id="copy-text-btn"
                type="button"
                onClick={copyToClipboard}
                className="w-full min-h-[48px] py-3 px-4 rounded-xl text-sm font-bold bg-[#FFFDF7] border-2 border-[#B83B2B] text-[#B83B2B] hover:bg-[#B83B2B]/8 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>一鍵複製統計文字</span>
              </button>

              <button
                id="generate-card-btn"
                type="button"
                onClick={generateShareCard}
                className="w-full min-h-[50px] py-3.5 px-4 rounded-xl text-sm font-bold bg-[#B83B2B] text-white shadow-sm hover:bg-[#9E3122] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#F3D99B]" />
                <span>生成水粉童話分享卡</span>
              </button>

              <div className="pt-2 border-t border-[#DFCFB7] flex flex-col gap-2.5">
                <PWAInstallButton variant="full" />

                <button
                  id="desktop-icon-action-btn"
                  type="button"
                  onClick={() => setDesktopIconModalOpen(true)}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl text-xs font-bold bg-[#F6EFE2] hover:bg-[#EFE5D3] border border-[#DFCFB7] text-[#2B211C] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ImageIcon className="w-4 h-4 text-[#D59233]" />
                  <span>桌面圖示下載專區 (PNG / SVG)</span>
                </button>
              </div>
            </section>
          </div>
        </div>

        {/* Quiet Footer Note */}
        <footer className="mt-8 pt-5 border-t border-[#DFCFB7] flex items-center justify-center gap-2 text-xs text-[#6A5144] font-medium">
          <HeartHandshake className="w-3.5 h-3.5 text-[#B83B2B]" />
          <span>為每一個需要傾聽的心靈，留下一盞溫暖的閱讀燈火</span>
        </footer>
      </main>

      {/* Hidden Card Wrapper for html2canvas to screenshot */}
      <div id="hidden-card-wrapper" className="absolute left-[-9999px] top-[-9999px]">
        <ReportCardTemplate
          cardRef={cardRef}
          total={total}
          periodText={periodString}
          mascot={mascot}
        />
      </div>

      {/* Share Card Modal */}
      <ShareCardModal
        isOpen={shareModalOpen}
        isLoading={shareModalLoading}
        imageUrl={shareImageUrl}
        onClose={() => setShareModalOpen(false)}
        onToast={(msg) => showToast(msg, '📖')}
      />

      {/* Direct Edit Modal */}
      <DirectEditModal
        isOpen={directEditOpen}
        currentValue={total}
        onClose={() => setDirectEditOpen(false)}
        onConfirm={(val) => {
          setTotal(val);
          showToast(`已更新為 ${val} 位`, '✏️');
        }}
      />

      {/* Desktop Icon Showcase & Download Modal */}
      <DesktopIconModal
        isOpen={desktopIconModalOpen}
        onClose={() => setDesktopIconModalOpen(false)}
        onToast={(msg) => showToast(msg, '🖼️')}
      />

      {/* Offline Status Connectivity Banner */}
      <OfflineIndicator />

      {/* Toast Notification */}
      <Toast toast={toast} />
    </div>
  );
}
