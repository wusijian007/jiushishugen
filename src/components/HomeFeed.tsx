import React from 'react';
import { TicketEvent, MyTicket, BannerPromo } from '../types';
import rmqpSvg from '../resources/rmqp.svg';
import remai01Png from '../resources/remai-01.png';
import remai02Png from '../resources/remai-02.png';
import remai03Png from '../resources/remai-03.png';
import { BookingView } from './BookingView';
import { 
  HotTicketCard, 
  StandardTicketRowCard 
} from './TicketCard';
import { 
  Search, 
  X, 
  ChevronRight, 
  Scan, 
  Bell, 
  Sparkles, 
  SearchCode 
} from 'lucide-react';

interface HomeFeedProps {
  nav?: any;
  events: TicketEvent[];
  banners: BannerPromo[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  categories: string[];
  currentTimeStr: string;
  myTickets: MyTicket[];
  setMyTickets: React.Dispatch<React.SetStateAction<MyTicket[]>>;
  setLoyaltyPoints: React.Dispatch<React.SetStateAction<number>>;
  setActiveTab: (t: 'home' | 'member' | 'wallet' | 'profile') => void;
  showToast: (m: string) => void;
  setShowScanner: (b: boolean) => void;
  setShowNotificationDrawer: (b: boolean) => void;
  setShowMemberCouponModal: (b: boolean) => void;
}

export const HomeFeed: React.FC<HomeFeedProps> = ({
  nav,
  events,
  banners,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  categories,
  currentTimeStr,
  myTickets,
  setMyTickets,
  setLoyaltyPoints,
  setActiveTab,
  showToast,
  setShowScanner,
  setShowNotificationDrawer,
  setShowMemberCouponModal
}) => {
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

  // Programmatic navigation helper
  const handleStartBooking = (event: TicketEvent) => {
    if (nav) {
      nav.push(BookingView, {
        event,
        myTickets,
        setMyTickets,
        setLoyaltyPoints,
        setActiveTab,
        showToast,
        currentTimeStr
      });
    }
  };

  // Categorized specific groups for Figure 2 layout rendering
  const gtChampionshipEvent = events.find(e => e.id === 'event-gt2026') || events[0];
  const sharksEvent = events.find(e => e.id === 'event-sharks2025') || events[1];
  const traditionalDramaEvent = events.find(e => e.id === 'event-songyun2026') || events[2];
  const shenhuaEvent = events.find(e => e.id === 'event-shenhua2026') || events[0];
  const mallTshirtEvent = events.find(e => e.id === 'event-mall-tshirt') || events[0];
  const recentSaleItems = [
    {
      event: shenhuaEvent,
      title: '申花中心门票（不含体育馆）',
      price: 98,
      image: shenhuaEvent.image
    },
    {
      event: shenhuaEvent,
      title: '2026上海申花复古藏青色球衣',
      price: 199,
      image: shenhuaEvent.image
    },
    {
      event: mallTshirtEvent,
      title: '2026上海申花复古白色T恤',
      price: 199,
      image: mallTshirtEvent.image
    },
    {
      event: gtChampionshipEvent,
      title: 'LGCT｜战服拎袋--gy2026',
      price: 128,
      image: gtChampionshipEvent.image
    },
    {
      event: sharksEvent,
      title: '久事兄弟限量周边',
      price: 99,
      image: sharksEvent.image
    }
  ];

  // Handle click on category tab
  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    showToast(`切换至分类: ${cat}`);
  };

  return (
    <div className="flex-grow overflow-y-auto bg-white relative pb-24 pt-0 scrollbar-none h-full w-full select-none text-left">
      {/* STICKY HEADER AND TABS SECTION */}
      <div className="sticky top-0 z-30 bg-white flex flex-col shrink-0 border-b border-neutral-100 shadow-xs pt-12">
        {/* BRAND SEARCH HEADER AREA */}
        <div className="px-4.5 pt-1.5 pb-2.5 flex items-center gap-3">
          {/* Search query box with interactive filtering */}
          <div className="flex-grow flex items-center bg-[#F4F4F4] rounded-full h-9.5 px-3.5 border border-transparent focus-within:border-neutral-200 focus-within:bg-white transition-all">
            <Search size={14} className="text-[#8E9299] shrink-0 mr-1.5" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="永乐未来" 
              className="bg-transparent text-[12px] text-neutral-800 placeholder-neutral-400 font-medium focus:outline-none w-full"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="p-0.5 rounded-full bg-neutral-200 text-neutral-500 scale-90">
                <X size={10} />
              </button>
            )}
            {/* Vertical bar & Code alignment scan indicator */}
            <div className="h-4.5 w-[1px] bg-neutral-350/70 mx-2 shrink-0"></div>
            <button 
              onClick={() => setShowScanner(true)}
              className="text-neutral-600 hover:text-black shrink-0 cursor-pointer active:scale-90 transition-transform"
              title="模拟扫码"
            >
              <Scan size={14} className="stroke-[2.5]" />
            </button>
          </div>

          {/* Notification Bell with indicator */}
          <button 
            onClick={() => setShowNotificationDrawer(true)}
            className="w-9.5 h-9.5 rounded-full bg-white hover:bg-neutral-50 active:scale-90 transition-all flex items-center justify-center relative border border-neutral-100"
            title="通知消息管理"
          >
            <Bell size={15.5} className="text-neutral-800 stroke-[2.2]" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>
        </div>

        {/* HORIZONTAL CATEGORY PILLS */}
        <div className="px-4.5 py-1.5 flex items-center gap-2 overflow-x-auto scrollbar-none pb-2.5">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className="flex flex-col items-center shrink-0 relative cursor-pointer group"
              >
                <span className={`text-[12.5px] font-extrabold px-1 tracking-wide transition-colors ${
                  isActive ? 'text-neutral-900 font-black' : 'text-neutral-400 group-hover:text-neutral-700'
                }`}>
                  {cat}
                </span>
                <span className={`w-4.5 h-[3px] rounded-full mt-1.5 transition-colors ${
                  isActive ? 'bg-rose-500' : 'bg-transparent'
                }`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* DYNAMIC SEARCH FILTER OUTCOME CONTAINER */}
      {searchQuery ? (
        <div className="p-4.5 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-extrabold text-neutral-400 uppercase tracking-widest">
              搜索有关 '{searchQuery}' 的相关成果 ({getFilteredEvents().length})
            </p>
            <button onClick={() => setSearchQuery('')} className="text-[10px] font-bold text-[#4F46E5] hover:underline">
              清除搜索
            </button>
          </div>
          <div className="space-y-3.5">
            {getFilteredEvents().map(event => (
              <StandardTicketRowCard 
                key={`search-${event.id}`}
                event={event}
                onClick={handleStartBooking}
              />
            ))}
            {getFilteredEvents().length === 0 && (
              <div className="py-12 text-center text-xs text-neutral-400 space-y-1">
                <SearchCode className="mx-auto text-neutral-300" size={24} />
                <p>未找到匹配该演出或比赛的卡片</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* HERO BANNER SECTION (FOOTBALL PROMOTION CLONE OF FIG 2) */}
          <div className="px-4.5 pt-2 pb-5">
            <button 
              onClick={() => {
                const matchedEvent = events.find(e => e.id === 'event-shenhua2026') || events[1];
                handleStartBooking(matchedEvent);
              }}
              className="relative h-[128px] w-full rounded-2xl overflow-hidden bg-neutral-950 shadow-md group text-left block w-full cursor-pointer active:scale-[0.99] transition-transform"
            >
              <img 
                src={banners[0].image} 
                alt={banners[0].title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-103 transition-all duration-700"
              />
            </button>
          </div>

          {/* "热门抢票" BLOCK SECTION (CLONES MIDDLE OF FIG 2) */}
          <div className="mx-4.5 mb-5 p-4 rounded-[16px] bg-[linear-gradient(180deg,#E3D9EE_0%,#FFFFFF_50%,#F8E0DF_100%)] shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between mb-3.5">
              <div className="flex items-center gap-1.5">
                <img src={rmqpSvg} alt="热门抢票" className="h-[16px] object-contain" />
                <span className="text-sm">🦊</span>
              </div>
              <button 
                onClick={() => {
                  setSelectedCategory('票务');
                  showToast('为您加载所有待抢票演出及赛事！');
                }}
                className="text-[11px] font-bold text-neutral-500 hover:text-neutral-700 flex items-center gap-0.5 active:translate-x-0.5 transition-all"
              >
                更多 <ChevronRight size={11} className="stroke-neutral-500" />
              </button>
            </div>

            {/* Horizontal Scrolling Ticket List */}
            <div className="flex gap-3.5 overflow-x-auto pb-1 scrollbar-none scroll-smooth">
              {/* Programmatic navigation onClick examples */}
              {gtChampionshipEvent && (
                <HotTicketCard 
                  event={gtChampionshipEvent}
                  onClick={handleStartBooking}
                />
              )}
              
              {sharksEvent && (
                <HotTicketCard 
                  event={sharksEvent}
                  onClick={handleStartBooking}
                />
              )}

              {events.filter(e => e.id !== 'event-gt2026' && e.id !== 'event-sharks2025').slice(0, 2).map(e => (
                <HotTicketCard 
                  key={`hot-${e.id}`}
                  event={e}
                  onClick={handleStartBooking}
                />
              ))}
            </div>
          </div>

          {/* "精选必看" MASONRY / BENTO GRID BLOCKS SECTION */}
          <div className="pb-8">
            <div className="px-4.5 flex items-center justify-between mb-4">
              <span className="text-base font-extrabold text-[#111111] tracking-tight">精选必看</span>
            </div>

            {/* Bento layout */}
            <div className="px-4.5 grid grid-cols-2 gap-3.5">
              {/* Left Column (Full Double height poster card) */}
              <div className="col-span-1">
                {traditionalDramaEvent ? (
                  <button
                    type="button"
                    onClick={() => {
                      setShowMemberCouponModal(true);
                    }}
                    className="block w-full h-full overflow-hidden rounded-2xl bg-white shadow-xs active:scale-[0.99] transition-transform cursor-pointer"
                  >
                    <img
                      src={remai01Png}
                      alt="精选必看左侧推荐"
                      className="block w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ) : (
                  <div className="bg-slate-50 h-[320px] rounded-2xl animate-pulse"></div>
                )}
              </div>

              {/* Right Column (Stacked two cards block) */}
              <div className="col-span-1 flex flex-col gap-3.5">
                {sharksEvent ? (
                  <button
                    type="button"
                    onClick={() => handleStartBooking(sharksEvent)}
                    className="block w-full overflow-hidden rounded-2xl bg-white shadow-xs active:scale-[0.99] transition-transform cursor-pointer"
                  >
                    <img
                      src={remai02Png}
                      alt="精选必看右上推荐"
                      className="block w-full h-auto"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ) : (
                  <div className="bg-slate-50 h-[154px] rounded-2xl animate-pulse"></div>
                )}

                {gtChampionshipEvent ? (
                  <button
                    type="button"
                    onClick={() => handleStartBooking(gtChampionshipEvent)}
                    className="block w-full overflow-hidden rounded-2xl bg-white shadow-xs active:scale-[0.99] transition-transform cursor-pointer"
                  >
                    <img
                      src={remai03Png}
                      alt="精选必看右下推荐"
                      className="block w-full h-auto"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ) : (
                  <div className="bg-slate-50 h-[154px] rounded-2xl animate-pulse"></div>
                )}
              </div>
            </div>
          </div>

          {/* "近期热卖" ROW SECTION */}
          <div className="pb-16 bg-white pt-5 border-t border-slate-100">
            <div className="px-4.5 flex items-center justify-between mb-4">
              <span className="text-base font-extrabold text-[#111111] tracking-tight">近期热卖</span>
              <button 
                onClick={() => { setSelectedCategory('推荐'); showToast('已加载全部近期热卖好礼'); }}
                className="text-[11.5px] font-semibold text-neutral-400 hover:text-neutral-700 flex items-center gap-0.5 active:translate-x-0.5 transition-all"
              >
                更多 <ChevronRight size={12} />
              </button>
            </div>

            <div className="-mx-0 overflow-x-auto scrollbar-none">
              <div className="px-4.5 flex gap-3 min-w-max">
                {recentSaleItems.map((item, idx) => (
                  <button
                    key={`recent-sale-${idx}`}
                    type="button"
                    onClick={() => handleStartBooking(item.event)}
                    className="w-[92px] shrink-0 text-left cursor-pointer active:scale-[0.98] transition-transform"
                  >
                    <div className="w-[92px] h-[112px] rounded-xl overflow-hidden bg-neutral-100 border border-neutral-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="mt-2 text-[12px] leading-[1.25] font-bold text-neutral-800 line-clamp-2 min-h-[30px]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-none font-black text-[#E54555] font-mono">
                      ¥ {item.price.toFixed(2)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
