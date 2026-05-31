import React, { useState, useEffect } from 'react';
import { TicketEvent, MyTicket, BannerPromo } from './types';
import { mockEvents, mockBanners } from './data';
import rmqpSvg from './resources/rmqp.svg';
import { HomeFeed } from './components/HomeFeed';
import { BookingView } from './components/BookingView';
import { ProjectDetailsView } from './components/ProjectDetailsView';
import { PaidSuccessView } from './components/PaidSuccessView';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HotTicketCard, 
  CuratedBigCard, 
  CuratedSmallCard, 
  StandardTicketRowCard 
} from './components/TicketCard';

import { 
  Check, 
  Wifi, 
  Battery, 
  Search, 
  Bell, 
  User, 
  Ticket, 
  Compass, 
  Crown, 
  X, 
  Calendar, 
  MapPin, 
  QrCode, 
  ChevronRight, 
  Sparkles, 
  Plus, 
  Trash2, 
  SearchCode, 
  CreditCard,
  Barcode,
  Volume2,
  Scan,
  RefreshCw,
  Info
} from 'lucide-react';

export default function App() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'home' | 'member' | 'wallet' | 'profile'>('home');
  
  // Pure React navigation stack
  const [navHistory, setNavHistory] = useState<{name: 'feed' | 'details' | 'booking' | 'paid', event?: TicketEvent, bookingDetails?: any}[]>([{ name: 'feed' }]);
  const [selectedCategory, setSelectedCategory] = useState<string>('推荐');
  
  // Database state
  const [events, setEvents] = useState<TicketEvent[]>(mockEvents);
  const [banners] = useState<BannerPromo[]>(mockBanners);
  const [myTickets, setMyTickets] = useState<MyTicket[]>([
    {
      id: 'ticket-demo-01',
      event: mockEvents[1], // Shanghai Sharks CBA Game
      seat: 'A区 10排 12号',
      purchaseDate: '2026-05-28 14:22',
      barcodeValue: '9845-2101-5582',
      status: 'active'
    }
  ]);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Interaction & UI Overlays (Transferred to BookingView sub-page for IonNav)
  const [showScanner, setShowScanner] = useState<boolean>(false);
  const [showNotificationDrawer, setShowNotificationDrawer] = useState<boolean>(false);
  const [showMemberCouponModal, setShowMemberCouponModal] = useState<boolean>(false);
  const [currentTimeStr, setCurrentTimeStr] = useState('09:41');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [loyaltyPoints, setLoyaltyPoints] = useState<number>(12450);

  // Status Bar Theme state
  const [statusBarTheme, setStatusBarTheme] = useState<{ bg: string; isDark: boolean }>({ bg: '#FFFFFF', isDark: false });

  // Status bar Clock updating
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      setCurrentTimeStr(`${h}:${m}`);
    };
    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

  // Update status bar dynamically matching target pages naturally
  useEffect(() => {
    if (showScanner) {
      setStatusBarTheme({ bg: '#0A0A0A', isDark: true });
      return;
    }

    if (showMemberCouponModal) {
      // Blends with the 50% dark translucent backdrop
      setStatusBarTheme({ bg: '#808080', isDark: true });
      return;
    }

    if (activeTab === 'member') {
      setStatusBarTheme({ bg: '#FAF9F6', isDark: false });
    } else if (activeTab === 'wallet') {
      setStatusBarTheme({ bg: '#F4F5F7', isDark: false });
    } else if (activeTab === 'profile') {
      setStatusBarTheme({ bg: '#F8F9FA', isDark: false });
    } else {
      // home tab
      const currentScreen = navHistory[navHistory.length - 1];
      if (currentScreen?.name === 'feed') {
        setStatusBarTheme({ bg: '#FFFFFF', isDark: false });
      }
      // Note: If currentScreen?.name is 'details', 'booking', or 'paid', those modular views control the status bar theme directly to prevent overwrites
    }
  }, [activeTab, navHistory, showScanner, showMemberCouponModal]);

  // Show floating Toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Categories list
  const categories = ['推荐', '场馆', '票务', '莓塔甄选', '商城', '培训', '虚拟'];

  // Handle click on category tab
  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    showToast(`切换至分类: ${cat}`);
  };

  // Filter events by Search Query and Category
  const getFilteredEvents = () => {
    let result = events;
    if (searchQuery.trim()) {
      result = result.filter(e => 
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        e.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (e.description && e.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    return result;
  };

  // Categorized specific groups for Figure 2 layout rendering
  const gtChampionshipEvent = events.find(e => e.id === 'event-gt2026') || events[0];
  const sharksEvent = events.find(e => e.id === 'event-sharks2025') || events[1];
  const traditionalDramaEvent = events.find(e => e.id === 'event-songyun2026') || events[2];

  // LEGACY BOOKING METHODS REMOVED: Now implemented elegantly inside the modular IonNav BookingView system
  
  // Refund or clean tickets
  const handleRefundTicket = (ticketId: string) => {
    setMyTickets(prev => prev.filter(t => t.id !== ticketId));
    showToast('🗑️ 已成功办理退票退款，款项原路返回。');
  };

  // Simulated scanner scan completion trigger
  const triggerMockScanBeep = () => {
    showToast('🎯 闸机模拟扫码成功：电子票状态：已通过验证！');
    setShowScanner(false);
  };

  return (
    <div className="min-h-screen bg-[#0E1013] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1F242E] via-[#0E1013] to-[#08090B] text-[#1A1A1A] selection:bg-rose-500 selection:text-white flex flex-col items-center justify-center p-2 sm:p-4 overflow-x-hidden relative">
      
      {/* Dynamic Toast System */}
      {toastMessage && (
        <div className="fixed top-[72px] z-[95] bg-neutral-900/95 backdrop-blur-md text-white border border-neutral-800 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs font-semibold animate-fade-in">
          <div className="w-5 h-5 rounded-full bg-white text-rose-500 flex items-center justify-center">
            <Check size={11} className="stroke-[3px]" />
          </div>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* iPhone Bezel chassis Simulator container */}
      <div 
        id="iphone-simulator" 
        className="relative w-[393px] h-[852px] bg-neutral-900 rounded-[54px] p-[10px] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)] ring-1 ring-white/10 flex flex-col select-none transition-all duration-300 transform scale-95 sm:scale-100"
      >
        {/* Outer Bezel highlight */}
        <div className="absolute inset-0 rounded-[53px] border-[4.5px] border-neutral-800 pointer-events-none z-50"></div>
        
        {/* Mock Screen Content */}
        <div className="relative w-full h-full bg-white rounded-[44px] overflow-hidden flex flex-col z-10 border border-neutral-950 shadow-inner">
          
          {/* iOS Dynamic Island */}
          <div className="absolute top-[12px] left-1/2 -translate-x-1/2 w-[110px] h-[28px] bg-black rounded-full z-[75] flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-neutral-900 rounded-full border border-neutral-850 absolute right-4"></div>
          </div>

          {/* iOS Translucent/Dynamic Status Bar matching iOS color themes perfectly */}
          <div 
            className="absolute top-0 inset-x-0 h-12 px-6 pt-3.5 flex items-center justify-between z-[70] select-none pointer-events-none transition-all duration-300 bg-transparent"
            style={{
              color: statusBarTheme.isDark ? '#FFFFFF' : '#111111'
            }}
          >
            <span className="font-sans leading-none">{currentTimeStr}</span>
            <div className="flex items-center gap-1.5">
              <Wifi size={11} className={statusBarTheme.isDark ? 'text-white' : 'text-black'} />
              <span className="text-[7.5px] tracking-tighter leading-none font-sans mt-0.5">5G</span>
              <Battery size={13} className={statusBarTheme.isDark ? 'text-white' : 'text-black'} />
            </div>
          </div>

          {/* ======================================================== */}
             {/* ======================================================== */}
          {/* VIEW TAB A: HOME SCREEN WITH IONIC NAV (STACK NAVIGATION) */}
          {/* ======================================================== */}
          {activeTab === 'home' && (
            <div className="flex-1 overflow-hidden relative">
              <AnimatePresence initial={false}>
                {/* 1. HOME FEED: Present if 'feed' is in stack history */}
                {navHistory.some(h => h.name === 'feed') && (
                  <motion.div
                    key="feed"
                    initial={{ x: 0 }}
                    animate={{ x: 0 }}
                    exit={{ x: '-20%', opacity: 0.9 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="absolute inset-0 flex flex-col h-full w-full z-10"
                  >
                    <HomeFeed
                      nav={{
                        push: (component: any, props: any) => {
                          if (props && props.event) {
                            setNavHistory(prev => [...prev, { name: 'details', event: props.event }]);
                          }
                        },
                        pop: () => {
                          setNavHistory(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
                        }
                      }}
                      events={events}
                      banners={banners}
                      searchQuery={searchQuery}
                      setSearchQuery={setSearchQuery}
                      selectedCategory={selectedCategory}
                      setSelectedCategory={setSelectedCategory}
                      categories={categories}
                      currentTimeStr={currentTimeStr}
                      myTickets={myTickets}
                      setMyTickets={setMyTickets}
                      setLoyaltyPoints={setLoyaltyPoints}
                      setActiveTab={setActiveTab}
                      showToast={showToast}
                      setShowScanner={setShowScanner}
                      setShowNotificationDrawer={setShowNotificationDrawer}
                      setShowMemberCouponModal={setShowMemberCouponModal}
                    />
                  </motion.div>
                )}

                {/* 2. PROJECT DETAILS: Present if 'details' is in stack history */}
                {navHistory.some(h => h.name === 'details') && (() => {
                  const detailsItem = navHistory.find(h => h.name === 'details');
                  return (
                    <motion.div
                      key="details"
                      initial={{ x: '100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: '100%' }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="absolute inset-0 flex flex-col h-full w-full z-40"
                    >
                      <ProjectDetailsView
                        nav={{
                          push: (component: any, props: any) => {
                            if (props && props.event) {
                              setNavHistory(prev => [...prev, { name: 'booking', event: props.event }]);
                            }
                          },
                          pop: () => {
                            setNavHistory(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
                          }
                        }}
                        event={detailsItem?.event!}
                        onNextStep={() => {
                          setNavHistory(prev => [...prev, { name: 'booking', event: detailsItem?.event }]);
                        }}
                        setStatusBarTheme={setStatusBarTheme}
                      />
                    </motion.div>
                  );
                })()}

                {/* 3. BOOKING / SELECTION: Present if 'booking' is in stack history */}
                {navHistory.some(h => h.name === 'booking') && (() => {
                  const bookingItem = navHistory.find(h => h.name === 'booking');
                  return (
                    <motion.div
                      key="booking"
                      initial={{ x: '100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: '100%' }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="absolute inset-0 flex flex-col h-full w-full z-50 shadow-2xl"
                    >
                      <BookingView
                        nav={{
                          push: (component: any, props: any) => {},
                          pop: () => {
                            setNavHistory(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
                          }
                        }}
                        event={bookingItem?.event!}
                        myTickets={myTickets}
                        setMyTickets={setMyTickets}
                        setLoyaltyPoints={setLoyaltyPoints}
                        setActiveTab={setActiveTab}
                        showToast={showToast}
                        currentTimeStr={currentTimeStr}
                        onSuccessPurchase={(details) => {
                          setNavHistory(prev => [...prev, { name: 'paid', event: bookingItem?.event!, bookingDetails: details }]);
                        }}
                        setStatusBarTheme={setStatusBarTheme}
                      />
                    </motion.div>
                  );
                })()}

                {/* 4. PAID / SUCCESS STATUS DETAILS: Present if 'paid' is in stack history */}
                {navHistory.some(h => h.name === 'paid') && (() => {
                  const paidItem = navHistory.find(h => h.name === 'paid');
                  return (
                    <motion.div
                      key="paid"
                      initial={{ x: '100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: '100%' }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="absolute inset-0 flex flex-col h-full w-full z-55 shadow-2xl"
                    >
                      <PaidSuccessView
                        nav={{
                          push: (component: any, props: any) => {},
                          pop: () => {
                            setNavHistory(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
                          },
                          reset: () => {
                            setNavHistory([{ name: 'feed' }]);
                          }
                        }}
                        event={paidItem?.event!}
                        bookingDetails={paidItem?.bookingDetails}
                        onViewTickets={() => {
                          // Clear navigation stack back to home feed.
                          setNavHistory([{ name: 'feed' }]);
                          // Change tab to wallet.
                          setActiveTab('wallet');
                        }}
                        onViewProfile={() => {
                          // Clear navigation stack back to home feed.
                          setNavHistory([{ name: 'feed' }]);
                          // Change tab to profile.
                          setActiveTab('profile');
                        }}
                        setStatusBarTheme={setStatusBarTheme}
                      />
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </div>
          )}

          {/* ======================================================== */}
          {/* VIEW TAB B: MEMBER & BENEFITS PAGE (NFC Flip-card) */}
          {/* ======================================================== */}
          {activeTab === 'member' && (
            <div className="flex-1 overflow-y-auto bg-[#FAF9F6] px-4.5 pt-16 pb-22 text-left">
              <h2 className="text-xl font-black text-neutral-800 tracking-tight flex items-center gap-1.5 pt-1">
                <Crown size={19} className="text-amber-500 fill-amber-500/20" />
                莓塔俱乐部 会员专区
              </h2>
              <p className="text-[10px] text-neutral-400 mt-0.5">尊享赛事优先购票、返币比例等定制化尊爵权属</p>

              {/* CARD PREVIEW WINDOW WITH ROTATING/FLIP NFC EFFECT */}
              <div className="pt-5.5 pb-4">
                <div className="relative h-[190px] w-full rounded-2xl bg-gradient-to-tr from-[#1A1E29] via-[#2F3545] to-[#12141C] p-5 shadow-xl text-white flex flex-col justify-between border border-white/10 group cursor-pointer active:scale-98 transition-all overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>
                  
                  {/* Card head logo */}
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9.5px] font-black uppercase tracking-widest text-amber-400 block">META TICKET CLUB</span>
                      <span className="text-[13px] font-extrabold text-white mt-1 block">莓塔黑金贵宾卡</span>
                    </div>
                    <div className="w-8.5 h-8.5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-amber-400">
                      <Crown size={15} />
                    </div>
                  </div>

                  {/* Virtual card parameters */}
                  <div>
                    <p className="text-[9px] text-[#A0A5B5] tracking-widest uppercase">Member Account Code</p>
                    <p className="text-[15px] font-mono font-bold tracking-widest text-[#F2F4F7] mt-0.5">MET-9842-8857-CR</p>
                    <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-white/5 text-[9px] text-neutral-300">
                      <span>已累计尊贵观赛: 14 场</span>
                      <span className="font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                        NFC 闸机验证就绪
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Points status block */}
              <div className="grid grid-cols-2 gap-3.5 pt-1.5 mb-5">
                <div className="bg-white rounded-xl p-3.5 border border-slate-200/50 shadow-xs">
                  <span className="text-[9.5px] text-neutral-400 font-extrabold uppercase block tracking-wider">我的莓币余额</span>
                  <div className="flex items-baseline gap-1 mt-1 text-rose-500 font-extrabold font-mono text-xl">
                    <span>{loyaltyPoints}</span>
                    <span className="text-[9.5px] font-sans text-neutral-400 font-bold">莓币</span>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-3.5 border border-slate-200/50 shadow-xs flex flex-col justify-between">
                  <span className="text-[9.5px] text-neutral-400 font-extrabold uppercase block tracking-wider">专属会员星阶</span>
                  <span className="text-[11.5px] font-black text-amber-600 tracking-wide mt-1 animate-pulse">
                    🏆 Level 4 资深发烧友
                  </span>
                </div>
              </div>

              {/* Club Rewards Lists */}
              <div className="space-y-4 pt-1">
                <h4 className="text-xs font-extrabold text-[#111111] tracking-wider uppercase">专属优选推荐特权</h4>
                
                {/* Reward list item 1 */}
                <div className="bg-white rounded-xl p-3.5 border border-slate-100 flex justify-between items-center shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 shrink-0">
                      <Crown size={15} />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-neutral-800">CBA/中超主场赛事优先订票权</p>
                      <p className="text-[9.5px] text-neutral-400 mt-0.5">提前2小时解锁内部官方特约售卖通道</p>
                    </div>
                  </div>
                  <span className="text-[9.5px] font-black text-[#10B981] uppercase tracking-wider bg-emerald-50 px-2 py-1 rounded">已激活</span>
                </div>

                {/* Reward list item 2 */}
                <div className="bg-white rounded-xl p-3.5 border border-slate-100 flex justify-between items-center shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
                      <Sparkles size={14} />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-neutral-800">国风剧院《宋韵明风》折扣券</p>
                      <p className="text-[9.5px] text-neutral-400 mt-0.5">立减 ¥50 优惠购买中轴好座</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setShowMemberCouponModal(true);
                      showToast('正载入该演出的详细兑换界面');
                    }}
                    className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-[9.5px] font-bold active:scale-95 cursor-pointer"
                  >
                    去领券
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* VIEW TAB C: TICKET WALLET (DIGITAL NFC TICKETS SHOWCASE) */}
          {/* ======================================================== */}
          {activeTab === 'wallet' && (
            <div className="flex-1 overflow-y-auto bg-[#F4F5F7] px-4.5 pt-16 pb-22 text-left">
              <div className="flex items-center justify-between pt-1">
                <div>
                  <h2 className="text-xl font-black text-neutral-800 tracking-tight flex items-center gap-1.5">
                    <Ticket size={21} className="text-rose-500 fill-rose-500/10" />
                    我的票夹
                  </h2>
                  <p className="text-[10px] text-neutral-400 mt-0.5">在这里集中管理所有已定购的电子门票，出示二维码即可入场</p>
                </div>
                
                {/* Clear all tickets button for simulator control */}
                {myTickets.length > 0 && (
                  <button 
                    onClick={() => {
                      setMyTickets([]);
                      showToast('🎟️ 票夹已全部清空');
                    }}
                    className="text-[9.5px] font-extrabold text-rose-500 flex items-center gap-1 bg-rose-50 px-2 py-1 rounded"
                    title="一键全部退票"
                  >
                    <Trash2 size={11} />
                    <span>退订全部</span>
                  </button>
                )}
              </div>

              {/* ACTIVE TICKET RECORD CONTAINER */}
              <div className="space-y-5.5 mt-5">
                {myTickets.map(ticket => (
                  <div 
                    key={ticket.id} 
                    className="bg-white rounded-3xl overflow-hidden shadow-md border border-neutral-200/40 relative flex flex-col group"
                  >
                    {/* Top ticket stub detail header */}
                    <div className="p-4 bg-gradient-to-r from-neutral-850 to-neutral-950 text-white relative">
                      <div className="flex justify-between items-start gap-2 text-left">
                        <div>
                          <span className="text-[8px] uppercase tracking-widest text-[#10B981] font-black bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                            ● 待使用 (Active)
                          </span>
                          <h3 className="text-xs font-extrabold text-white mt-2 line-clamp-1 leading-snug">
                            {ticket.event.title}
                          </h3>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                          <Ticket size={13} />
                        </div>
                      </div>

                      {/* Ticket timing properties layout */}
                      <div className="grid grid-cols-2 gap-2 mt-4 text-[9px] text-slate-300">
                        <div>
                          <p className="text-neutral-500 font-extrabold uppercase text-[7.5px] tracking-wider">Event Schedule</p>
                          <p className="font-extrabold font-mono text-white mt-0.5">{ticket.event.date}</p>
                        </div>
                        <div>
                          <p className="text-neutral-500 font-extrabold uppercase text-[7.5px] tracking-wider">Allocated Seat</p>
                          <p className="font-extrabold text-yellow-300 mt-0.5">{ticket.seat}</p>
                        </div>
                      </div>
                    </div>

                    {/* Middle dashed tearing cut-edge matching original ticket stubs */}
                    <div className="relative h-px bg-white">
                      {/* Left circular indentation */}
                      <span className="absolute -left-2.5 -top-2.5 w-5 h-5 bg-[#F4F5F7] rounded-full border border-neutral-200/50"></span>
                      {/* Dashed alignment representing coupon tear lines */}
                      <div className="border-t border-dashed border-neutral-300 w-full h-[1px]"></div>
                      {/* Right circular indentation */}
                      <span className="absolute -right-2.5 -top-2.5 w-5 h-5 bg-[#F4F5F7] rounded-full border border-neutral-200/50"></span>
                    </div>

                    {/* Lower barcode validation section inside ticket holder */}
                    <div className="p-5.5 flex flex-col items-center bg-white text-center">
                      <div className="w-full flex items-center justify-center p-2 bg-slate-50 border border-slate-100 rounded-xl relative group">
                        
                        {/* Dynamic barcode generator representation */}
                        <div className="flex flex-col items-center py-2 relative">
                          <Barcode size={38} className="text-neutral-800 tracking-widest shrink-0 w-52 stroke-[1.2]" />
                          <span className="text-[10px] tracking-[0.18em] font-mono font-bold mt-1.5 text-neutral-500 uppercase">
                            {ticket.barcodeValue}
                          </span>
                        </div>

                        {/* Interactive dynamic QR code overlay modal */}
                        <div className="absolute inset-0 bg-white/95 backdrop-blur-xs rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                            <span className="text-[9px] font-black uppercase text-neutral-800 tracking-wider">安全动态防伪已就绪</span>
                          </div>
                        </div>
                      </div>

                      {/* Ticket parameters */}
                      <div className="w-full flex items-center justify-between text-[9px] text-neutral-400 mt-4.5 pt-3 border-t border-slate-100">
                        <span>定购日期: <span className="font-mono text-neutral-700 font-bold">{ticket.purchaseDate}</span></span>
                        
                        {/* Interactive refund click handler */}
                        <button 
                          onClick={() => handleRefundTicket(ticket.id)}
                          className="text-rose-500 hover:underline font-extrabold cursor-pointer hover:bg-rose-50 p-1 px-1.5 rounded"
                          title="自助发起退款退票"
                        >
                          申请退票
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Empty ticket wallet fallback handler */}
                {myTickets.length === 0 && (
                  <div className="py-20 px-4 text-center rounded-2xl border border-dashed border-neutral-300 bg-white flex flex-col items-center justify-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                      <Ticket size={22} className="stroke-slate-400" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-neutral-700">您的票夹内尚无入场票券</h4>
                      <p className="text-[9.5px] text-neutral-400 mt-1 lines leading-relaxed">
                        在首选或抢票流页面中点击 “🔥去抢票” 完成订座购买后，数字化 NFC 电子门票将在这里实时呈现。
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveTab('home');
                        setSelectedCategory('推荐');
                      }}
                      className="px-4.5 py-2 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-[10px] font-extrabold tracking-wider transition-all active:scale-95 shadow-sm"
                    >
                      返回首页抢票
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* VIEW TAB D: PROFILE & SIMULATOR OPTIONS PAGE */}
          {/* ======================================================== */}
          {activeTab === 'profile' && (
            <div className="flex-1 overflow-y-auto bg-[#F8F9FA] px-4.5 pt-17 pb-22 text-left">
              
              {/* User basic card info */}
              <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-neutral-100 shadow-xs mb-5">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-neutral-100 border border-neutral-200 shrink-0">
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120" 
                    alt="Current user avatar" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-neutral-800 flex items-center gap-1.5 leading-none">
                    <span>wusijian07 @ 莓塔票务</span>
                  </h3>
                  <p className="text-[9.5px] text-neutral-400 mt-1.5 uppercase font-mono tracking-widest bg-slate-100 p-0.5 px-1.5 rounded-md inline-block">VIP Level 4 黑金尊享中</p>
                </div>
              </div>

              {/* Statistics panel */}
              <div className="grid grid-cols-3 gap-2.5 mb-5.5 text-center">
                <div className="bg-white p-2.5 rounded-xl border border-neutral-200/40">
                  <span className="text-[14px] font-black font-mono text-neutral-800">14</span>
                  <p className="text-[8.5px] text-neutral-400 mt-0.5">观赛演出次数</p>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-neutral-200/40">
                  <span className="text-[14px] font-black font-mono text-[#F59E0B]">Lv.4</span>
                  <p className="text-[8.5px] text-neutral-400 mt-0.5">成长阶梯</p>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-neutral-200/40">
                  <span className="text-[14px] font-black font-mono text-indigo-600">{loyaltyPoints}</span>
                  <p className="text-[8.5px] text-neutral-400 mt-0.5">可用莓币</p>
                </div>
              </div>

              {/* Custom sandbox administrator setting options */}
              <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-[#8E9299] mb-2.5 pl-1 block">沙盒数据控制器</h4>
              <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden divide-y divide-slate-100 shadow-xs mb-6">
                
                {/* 1. Insert new ticketing item handler */}
                <button
                  onClick={() => {
                    const newEvent: TicketEvent = {
                      id: `event-custom-${Date.now()}`,
                      title: '【上海】2026 泰勒·斯威夫特 Era 巡回演唱会上海站 (概念首发)',
                      date: '2026-11-20',
                      location: '梅赛德斯-奔驰文化中心',
                      price: 480,
                      originalPrice: 1280,
                      category: '推荐',
                      image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=600',
                      badge: '时代巡演',
                      badgeColor: '#EC4899',
                      status: 'hot',
                      description: '泰勒·斯威夫特世界巡回演唱会再度震撼归来，前所未有的梦幻时代巨作篇章！'
                    };
                    setEvents(prev => [newEvent, ...prev]);
                    showToast('🎉 已成功添加 泰勒斯威夫特 上海站 优质抢门票！');
                  }}
                  className="w-full p-4 text-left hover:bg-neutral-50 active:bg-neutral-100 flex items-center justify-between text-xs transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Plus size={14} />
                    </div>
                    <div>
                      <p className="font-extrabold text-neutral-800">一键导入顶流演唱会门票</p>
                      <p className="text-[9px] text-[#8E9299] mt-0.5">向列表顶部加载时代巨星 Taylor Swift 演出卡</p>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-slate-400" />
                </button>

                {/* 2. Reset list data */}
                <button
                  onClick={() => {
                    setEvents(mockEvents);
                    setMyTickets([
                      {
                        id: 'ticket-demo-01',
                        event: mockEvents[1],
                        seat: 'A区 10排 12号',
                        purchaseDate: '2026-05-28 14:22',
                        barcodeValue: '9845-2101-5582',
                        status: 'active'
                      }
                    ]);
                    showToast('🔄 沙盒所有商品与票券已恢复至初始高逼格状态！');
                  }}
                  className="w-full p-4 text-left hover:bg-neutral-50 active:bg-neutral-100 flex items-center justify-between text-xs transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center">
                      <RefreshCw size={12} className="animate-spin-slow" />
                    </div>
                    <div>
                      <p className="font-extrabold text-neutral-800">充能并恢复默认初始数据</p>
                      <p className="text-[9px] text-[#8E9299] mt-0.5">一键复原全部体育足球 / 赛车 / 宋韵剧目卡组</p>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-slate-400" />
                </button>
              </div>

              {/* Developer specifications note */}
              <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-150/20 text-[9.5px] text-neutral-500 leading-relaxed font-light space-y-1">
                <span className="font-extrabold text-neutral-800 block mb-1">💡 开发者技术提示：</span>
                <p>1. 交互操作：本页面为 **iPhone 像素级 UI 仿真模型** 搭载前端业务引擎。</p>
                <p>2. 支持功能：您可以前往<b>首页/推荐</b>点击 “🔥去抢票”，调起拟真球场三合一选座器，确认购买即可在“票夹”实时查看带防伪码的电子票。</p>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* FIXED BOTTOM APPLICATION TAB BAR (FIG 2 BOTTOM NAVIGATION) */}
          {/* ======================================================== */}
          <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200/50 py-2.5 pb-6 px-6 flex justify-between items-center z-30 shadow-[0_-4px_12px_rgba(0,0,0,0.02)]">
            
            {/* Tab 1: Home (Red triangular dynamic A shape logo cloned from Figure 2) */}
            <button 
              onClick={() => {
                setActiveTab('home');
                setSelectedCategory('推荐');
                setNavHistory([{ name: 'feed' }]);
              }}
              className="flex flex-col items-center gap-1 transition-all shrink-0 cursor-pointer group"
            >
              <div className="relative">
                <div className={`w-5.5 h-5.5 transition-all flex items-center justify-center`}>
                  {/* Cloned crimson triangular sports app icon in layout */}
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg" 
                    className={`w-4.5 h-4.5 stroke-[2.8] ${activeTab === 'home' ? 'text-rose-500 fill-rose-500/10 scale-105' : 'text-slate-400 group-hover:text-slate-600'}`}
                  >
                    <path d="M12 2L2 22H22L12 2Z" linecap="round" linejoin="round"/>
                    <path d="M12 10L6 20H18L12 10Z" stroke="currentColor" fill="currentColor" strokeWidth="0" />
                  </svg>
                </div>
              </div>
              <span className={`text-[9.5px] font-extrabold tracking-widest ${activeTab === 'home' ? 'text-rose-600 font-black' : 'text-slate-400'}`}>
                首页
              </span>
            </button>

            {/* Tab 2: Member */}
            <button 
              onClick={() => {
                setActiveTab('member');
                showToast('已加载您的资深球迷尊贵特属会员卡');
              }}
              className="flex flex-col items-center gap-1 transition-all shrink-0 cursor-pointer group"
            >
              <Crown 
                size={17} 
                className={`transition-all ${activeTab === 'member' ? 'text-[#F59E0B] fill-[#F59E0B]/20 scale-110' : 'text-slate-400 group-hover:text-slate-600'}`} 
              />
              <span className={`text-[9.5px] font-extrabold tracking-widest ${activeTab === 'member' ? 'text-amber-500 font-black' : 'text-slate-400'}`}>
                会员
              </span>
            </button>

            {/* Tab 3: Wallet (Ticket stubs with dynamic count) */}
            <button 
              onClick={() => {
                setActiveTab('wallet');
              }}
              className="flex flex-col items-center gap-1 transition-all shrink-0 cursor-pointer group relative"
            >
              <Ticket 
                size={17.5} 
                className={`transition-all ${activeTab === 'wallet' ? 'text-rose-500 fill-rose-500/20 scale-110 stroke-[2.2]' : 'text-slate-400 group-hover:text-slate-600'}`} 
              />
              <span className={`text-[9.5px] font-extrabold tracking-widest ${activeTab === 'wallet' ? 'text-rose-600 font-black' : 'text-slate-400'}`}>
                票夹
              </span>
              {myTickets.length > 0 && (
                <span className="absolute -top-1.5 -right-3 bg-red-500 text-white text-[8px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white scale-90">
                  {myTickets.length}
                </span>
              )}
            </button>

            {/* Tab 4: Profile */}
            <button 
              onClick={() => {
                setActiveTab('profile');
              }}
              className="flex flex-col items-center gap-1 transition-all shrink-0 cursor-pointer group"
            >
              <User 
                size={17.5} 
                className={`transition-all ${activeTab === 'profile' ? 'text-slate-900 scale-110 stroke-[2.2]' : 'text-slate-400 group-hover:text-slate-600'}`} 
              />
              <span className={`text-[9.5px] font-extrabold tracking-widest ${activeTab === 'profile' ? 'text-slate-800 font-black' : 'text-slate-400'}`}>
                我的
              </span>
            </button>

          </div>

          {/* ============================================================== */}
          {/* OVERLAY INTERACTIVITY 2: SCANNER MOCKHUD WINDOW */}
          {/* ============================================================== */}
          <div 
            className={`absolute inset-0 bg-neutral-950/98 z-50 flex flex-col justify-between p-6 transition-all duration-300 ${
              showScanner ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-[100%] opacity-0 pointer-events-none'
            }`}
          >
            {/* Header scanner exit */}
            <div className="flex justify-between items-center text-white/90 pt-5">
              <span className="text-[10.5px] font-extrabold tracking-widest text-[#10B981] flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                智能认证模块启动中
              </span>
              <button 
                onClick={() => setShowScanner(false)}
                className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center text-white active:scale-90"
              >
                <X size={14} />
              </button>
            </div>

            {/* Glowing HUD Target camera representation */}
            <div className="my-auto flex flex-col items-center">
              <div className="relative w-64 h-64 border-[3px] border-dashed border-white/20 rounded-3xl flex items-center justify-center overflow-hidden">
                
                {/* Visual four corners bounding box */}
                <span className="absolute top-0 left-0 w-6 h-6 border-t-[3.5px] border-l-[3.5px] border-emerald-400"></span>
                <span className="absolute top-0 right-0 w-6 h-6 border-t-[3.5px] border-r-[3.5px] border-emerald-400"></span>
                <span className="absolute bottom-0 left-0 w-6 h-6 border-b-[3.5px] border-l-[3.5px] border-emerald-400"></span>
                <span className="absolute bottom-0 right-0 w-6 h-6 border-b-[3.5px] border-r-[3.5px] border-emerald-400"></span>

                {/* Swinging laser red lines represent active scanning */}
                <div className="absolute inset-x-0 h-[2px] bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-bounce w-full top-1/2"></div>
                
                <p className="text-[9.5px] font-bold text-center text-neutral-400 line-clamp-2 px-10 leading-relaxed z-10 select-none">
                  请对准场馆球门闸机验证设备, 或出纸质票二维码进行反向核验
                </p>
              </div>

              {/* Developer validation simulation bypass trigger button */}
              <button 
                onClick={triggerMockScanBeep}
                className="mt-6 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 active:scale-95 transition-all text-[#111111] font-black text-[10.5px] tracking-wide shadow-lg cursor-pointer"
              >
                📡 模拟扫描成功确认 (Beep)
              </button>
            </div>

            {/* Footer camera settings */}
            <div className="pb-8 text-center text-[10px] text-slate-500">
              <span>NFC 票夹防伪认证系统 v4.2.2</span>
            </div>
          </div>

          {/* ============================================================== */}
          {/* OVERLAY INTERACTIVITY 3: MEMBER COUPON / SPEC DRAWER */}
          {/* ============================================================== */}
          {/* Backdrop Mask for Member Coupon Drawer */}
          {showMemberCouponModal && (
            <div 
              className="absolute inset-0 bg-neutral-900/50 backdrop-blur-xs z-40 transition-all duration-300 cursor-pointer"
              onClick={() => setShowMemberCouponModal(false)}
            />
          )}

          <div 
            className={`absolute inset-x-0 bottom-12 bg-[#FFFDF9] rounded-t-[32px] shadow-[0_-12px_45px_rgba(139,92,246,0.22)] flex flex-col max-h-[80%] z-45 transition-all duration-300 ease-out border-t border-purple-100 ${
              showMemberCouponModal ? 'translate-y-0 opacity-100' : 'translate-y-[120%] opacity-0 pointer-events-none'
            }`}
          >
            {/* Grab handle */}
            <div className="w-10 h-1 bg-purple-200 rounded-full mx-auto my-3"></div>

            {/* Header */}
            <div className="px-5 pb-3 border-b border-purple-50 flex items-center justify-between">
              <div className="text-left">
                <span className="text-[8px] font-black tracking-widest text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md uppercase">
                  莓塔会员专属优惠券 (Exclusive Benefits)
                </span>
                <h4 className="font-extrabold text-sm text-[#111111] mt-1.5 flex items-center gap-1">
                  《宋韵明风》国风专场特惠礼包
                </h4>
              </div>
              <button 
                onClick={() => setShowMemberCouponModal(false)}
                className="w-7 h-7 rounded-full bg-purple-50 hover:bg-purple-100 flex items-center justify-center text-purple-500 transition-colors cursor-pointer"
              >
                <X size={13} />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="p-5 overflow-y-auto max-h-[50vh] scrollbar-none text-left space-y-4">
              <div className="relative rounded-2xl overflow-hidden h-36 bg-neutral-900 border border-purple-200">
                <img 
                  src={traditionalDramaEvent?.image} 
                  alt="Traditional Drama"
                  className="w-full h-full object-cover opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="text-sm font-extrabold">国风大戏《宋韵明风》</h4>
                  <p className="text-[10px] text-purple-200">全网稀缺席位独家对口发售</p>
                </div>
              </div>

              {/* Redemptions parameters list */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-center p-3 bg-white border border-purple-100 rounded-xl">
                  <div>
                    <span className="text-[12.5px] font-extrabold text-neutral-800">黑金卡专属：返 ¥50 直播优惠券</span>
                    <p className="text-[9.5px] text-neutral-400 mt-0.5">有效期至 2026-06-18 · 限中轴好位</p>
                  </div>
                  <button
                    onClick={() => {
                      setLoyaltyPoints(prev => prev + 500); // add points
                      showToast('🎁 成功领取 ¥50 代金折扣，并兑换 500 莓币！');
                      setShowMemberCouponModal(false);
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-[10.5px] hover:shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    领券
                  </button>
                </div>

                <div className="p-3.5 bg-purple-50/50 rounded-xl border border-purple-100/30 text-[9.5px] text-purple-800 leading-relaxed font-light space-y-1">
                  <span className="font-extrabold block text-purple-900 text-[10px]">💡 莓塔尊享兑换须知：</span>
                  <p>1. 本剧目属<b>限时高订名流艺术门票</b>，莓塔高级黑金会员享有 105% 积分奖励转换。</p>
                  <p>2. 兑换完成后，直接在支付主页面选择该抵扣券进行中轴座位的核算购买。</p>
                </div>
              </div>
            </div>

            {/* Bottom buttons */}
            <div className="px-5 pb-5.5 pt-3 border-t border-purple-50 bg-purple-50/20 text-center">
              <button 
                onClick={() => {
                  setShowMemberCouponModal(false);
                  setActiveTab('home');
                  showToast('已为您跳转至首页，请点击戏剧直接进行抢票！');
                }}
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-black tracking-wide rounded-xl active:scale-98 transition-all shadow-md cursor-pointer"
              >
                前往选座购票
              </button>
            </div>
          </div>

          {/* ============================================================== */}
          {/* STATIC MOCK DRAWER 4: REVEAL NOTIFICATION BELL ITEMS */}
          {/* ============================================================== */}
          <div 
            className={`absolute inset-x-0 bottom-12 bg-white rounded-t-[32px] shadow-[0_-12px_45px_rgba(0,0,0,0.2)] flex flex-col max-h-[80%] z-45 transition-all duration-300 ease-out border-t border-slate-100 ${
              showNotificationDrawer ? 'translate-y-0 opacity-100' : 'translate-y-[120%] opacity-0 pointer-events-none'
            }`}
          >
            {/* Dragger */}
            <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto my-3"></div>

            {/* Notification header */}
            <div className="px-5 pb-3 border-b border-slate-100 flex items-center justify-between">
              <h4 className="font-extrabold text-sm text-[#111111] flex items-center gap-1.5 text-left">
                <Bell size={14} className="text-rose-500 fill-rose-500/10" />
                消息中心 (Notifications)
              </h4>
              <button 
                onClick={() => setShowNotificationDrawer(false)}
                className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X size={13} />
              </button>
            </div>

            {/* Content Lists */}
            <div className="p-5 overflow-y-auto max-h-[46vh] scrollbar-none space-y-3.5 text-left">
              {/* Notification Box 1 */}
              <div className="p-3.5 rounded-xl bg-rose-50/40 border border-rose-100/50 space-y-1">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] uppercase font-black text-rose-500">系统临场检录提醒</span>
                  <span className="text-[8.5px] font-mono text-slate-400">刚刚</span>
                </div>
                <h5 className="text-[11.5px] font-black text-neutral-800">2026 CHINA GT 宁波站开始检录</h5>
                <p className="text-[9.5px] text-slate-500 leading-relaxed font-light">如果您持有该时间的电子票券，请提前至看台及主干区配合安检。出示在<b>票夹</b>中的动态安全 barcode/QR 防伪码即可入场！</p>
              </div>

              {/* Notification Box 2 */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] uppercase font-black text-indigo-500">莓塔积分返现到账</span>
                  <span className="text-[8.5px] font-mono text-slate-400">1小时前</span>
                </div>
                <h5 className="text-[11.5px] font-black text-neutral-800">成功返现 18.0 莓币</h5>
                <p className="text-[9.5px] text-slate-500 leading-relaxed font-light">由于您定购了 CBA 常规赛中超套票，我们已根据 Level 4 尊贵阶梯自动返补 10% 会员积分至您的账户中，可在会员页面查看！</p>
              </div>
            </div>

            {/* Clear messages */}
            <div className="px-5 pb-5.5 pt-3 border-t border-slate-100 bg-slate-50/50 flex justify-between items-center text-[10px] text-slate-400">
              <span>共 2 条未读即时通告</span>
              <button 
                onClick={() => {
                  setShowNotificationDrawer(false);
                  showToast('已将所有消息标记为已读');
                }}
                className="text-indigo-600 font-extrabold hover:underline"
              >
                标记全部已读
              </button>
            </div>
          </div>

          {/* Bottom iOS Gesture Home-Indicator Bar */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[120px] h-[4px] bg-[#111111] rounded-full z-[90] pointer-events-none"></div>

        </div>
      </div>
      
    </div>
  );
}
