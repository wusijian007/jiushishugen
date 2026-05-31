import React, { useState } from 'react';
import { TicketEvent } from '../types';
import { 
  ChevronLeft, 
  MapPin, 
  Check, 
  AlertCircle, 
  ChevronRight,
  Sparkles,
  Map,
  X,
  Clock,
  Car
} from 'lucide-react';

interface ProjectDetailsViewProps {
  nav?: {
    push: (component: any, props: any) => void;
    pop: () => void;
  };
  event: TicketEvent;
  onNextStep: () => void;
  setStatusBarTheme?: (theme: { bg: string; isDark: boolean }) => void;
}

export const ProjectDetailsView: React.FC<ProjectDetailsViewProps> = ({
  nav,
  event,
  onNextStep,
  setStatusBarTheme
}) => {
  const [activeTab, setActiveTab] = useState<'details' | 'notice'>('details');
  const [showRouteModal, setShowRouteModal] = useState<boolean>(false);
  const [showServiceDetails, setShowServiceDetails] = useState<boolean>(false);

  // Sync status bar background dynamically during modals
  React.useEffect(() => {
    if (!setStatusBarTheme) return;
    if (showRouteModal || showServiceDetails) {
      // both modals use bg-black/60 overlay over white page (#FFFFFF)
      setStatusBarTheme({ bg: '#666666', isDark: true });
    } else {
      setStatusBarTheme({ bg: '#FFFFFF', isDark: false });
    }
  }, [showRouteModal, showServiceDetails, setStatusBarTheme]);

  // Fallbacks for missing details properties
  const displayAddress = event.address || '上海市黄浦区人民大道300号';
  const displayLocation = event.location || '上海大剧院-大剧场';
  const displayServices = event.services || ['电子票', '实名制观演', '条件退', '可选座'];
  
  // Custom description notice block
  const noticeItems = [
    { title: '实名登记', content: '须携带当前购票对应的本人口腔、实体身份证，一票一人，实名核验入场。' },
    { title: '限购政策', content: '每个有效账户单场次最多订购4张入场席位门票。' },
    { title: '退票规则', content: '演职活动开始前48小时内不支持在线退订，详情参见条件退政策。' },
    { title: '入场须知', content: '预检及安检预计入场高峰在开赛前1.5小时，请错峰提前到场。' }
  ];

  return (
    <div className="absolute inset-0 bg-white z-45 flex flex-col h-full w-full overflow-hidden text-left font-sans select-none pb-12">
      
      {/* 1. STICKY TOP APPBAR */}
      <div className="sticky top-0 bg-white border-b border-neutral-100 px-4.5 pb-3.5 pt-12 flex items-center justify-between z-30 shrink-0">
        <button 
          type="button" 
          onClick={() => {
            if (nav) nav.pop();
          }}
          className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-800 transition-colors cursor-pointer active:scale-90"
          title="返回"
        >
          <ChevronLeft size={20} className="stroke-[2.5]" />
        </button>
        <h4 className="font-bold text-[15px] text-neutral-900 tracking-wide">项目详情</h4>
        <div className="w-9 h-9 opacity-0"></div> {/* Balanced layout empty spacer */}
      </div>

      {/* 2. SCROLLABLE DETAILS CONTENT */}
      <div className="flex-1 overflow-y-auto scrollbar-none pb-20">
        
        {/* EVENT PROFILE BANNER - Poster Left, Meta Right */}
        <div className="px-4.5 pt-4 pb-5 flex gap-4">
          <div className="w-[100px] h-[135px] rounded-xl overflow-hidden shadow-md shrink-0 bg-neutral-900 border border-neutral-100">
            <img 
              src={event.image} 
              alt={event.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between py-0.5 text-left flex-1 min-w-0">
            <div>
              <h1 className="font-extrabold text-[15.5px] text-neutral-900 leading-snug line-clamp-3">
                {event.title}
              </h1>
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-[13px] text-[#E54555] font-black">¥</span>
              <span className="text-2xl font-black text-[#E54555] font-mono leading-none">
                {event.price}
              </span>
              <span className="text-[10px] text-neutral-400 font-bold ml-0.5">起</span>
            </div>
          </div>
        </div>

        {/* METADATA INFO AREA */}
        <div className="px-4.5 space-y-4 pb-5 border-t border-neutral-100 pt-4">
          
          {/* TIME ROW */}
          <div className="flex items-start">
            <span className="text-[12px] font-bold text-neutral-400 w-12 pt-0.5 shrink-0">时间</span>
            <span className="text-[13px] font-extrabold text-[#111111]">
              {event.date}
            </span>
          </div>

          {/* VENUE MAP ROW */}
          <div className="flex items-start justify-between gap-2 border-t border-neutral-50 pt-3.5">
            <div className="flex items-start">
              <span className="text-[12px] font-bold text-neutral-400 w-12 pt-0.5 shrink-0">场馆</span>
              <div className="space-y-0.5 flex-1 text-left">
                <h3 className="text-[13.5px] font-extrabold text-[#111111]">
                  {displayLocation}
                </h3>
                <p className="text-[11px] text-neutral-400 font-medium">
                  {displayAddress}
                </p>
              </div>
            </div>
            
            {/* ROUTE BTN */}
            <button 
              onClick={() => setShowRouteModal(true)}
              className="flex flex-col items-center justify-center shrink-0 border border-neutral-200 rounded-xl px-2.5 py-1.5 active:scale-95 hover:bg-neutral-50 transition-all cursor-pointer"
            >
              <MapPin size={15} className="text-neutral-600 stroke-[2.2]" />
              <span className="text-[9px] font-bold text-neutral-400 mt-0.5">路线</span>
            </button>
          </div>

          {/* SERVICES ROW */}
          <div 
            onClick={() => setShowServiceDetails(true)}
            className="flex items-center justify-between gap-3 border-t border-neutral-50 pt-3.5 cursor-pointer hover:bg-neutral-50/50 -mx-4.5 px-4.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[11px] font-black text-neutral-900 shrink-0">服务</span>
              <div className="flex flex-nowrap items-center gap-2.5 min-w-0 overflow-hidden">
                {displayServices.map((ser, sIdx) => {
                  const isWarning = ser === '不支持选座';
                  const serviceLabel = ser === '支持选座' ? '可选座' : ser;
                  return (
                    <div key={sIdx} className="flex items-center gap-1 text-[10.5px] font-extrabold shrink-0">
                      {isWarning ? (
                        <AlertCircle size={11} className="text-[#FF5B60] shrink-0 fill-red-50" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full bg-[#3F7FE5] flex items-center justify-center shrink-0 shadow-[inset_0_-1px_1px_rgba(0,0,0,0.14)]">
                          <Check size={9} className="text-white stroke-[3.5]" />
                        </div>
                      )}
                      <span className={`${isWarning ? 'text-[#FF5B60]' : 'text-neutral-900'} whitespace-nowrap`}>
                        {serviceLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <ChevronRight size={17} className="text-neutral-900 shrink-0 stroke-[2.6] ml-3" />
          </div>

        </div>

        {/* THICK GREY DIVIDER LINE (MATTE LOOK FROM PHONE MOCK) */}
        <div className="bg-[#F6F7F6] h-2.5 border-y border-neutral-200/40 w-full"></div>

        {/* TABS HEADER SECTION */}
        <div className="sticky top-[58px] bg-white border-b border-neutral-100 flex z-20 shrink-0 px-4.5">
          <button 
            type="button"
            onClick={() => setActiveTab('details')}
            className="flex-1 py-3 text-center relative cursor-pointer font-bold text-[13px]"
          >
            <span className={activeTab === 'details' ? 'text-[#E54555] font-black' : 'text-[#8E9299]'}>
              详情
            </span>
            {activeTab === 'details' && (
              <span className="absolute bottom-0 inset-x-1/3 h-[2.5px] bg-[#E54555] rounded-full animate-pulse"></span>
            )}
          </button>
          <button 
            type="button"
            onClick={() => setActiveTab('notice')}
            className="flex-1 py-3 text-center relative cursor-pointer font-bold text-[13px]"
          >
            <span className={activeTab === 'notice' ? 'text-[#E54555] font-black' : 'text-[#8E9299]'}>
              须知
            </span>
            {activeTab === 'notice' && (
              <span className="absolute bottom-0 inset-x-1/3 h-[2.5px] bg-[#E54555] rounded-full animate-pulse"></span>
            )}
          </button>
        </div>

        {/* TAB ACTIVE PANEL */}
        <div className="p-4.5">
          {activeTab === 'details' ? (
            <div className="space-y-4">
              {/* Event poster visual element */}
              <div className="relative rounded-2xl overflow-hidden shadow-xs border border-neutral-100 bg-[#E8F1FC]">
                {event.detailsImage || event.id === 'event-fe2026' ? (
                  <div className="relative h-[180px] w-full">
                    <img 
                      src={event.detailsImage || 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=600'} 
                      alt="BANNER VIEW" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-black/30 flex flex-col justify-end p-4">
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#E54555] bg-red-50 border border-red-200 px-2 py-0.5 rounded-sm w-fit mb-1.5 self-start">
                        2026 FE 电动方程式 上海站
                      </span>
                      <h4 className="text-white text-[15px] font-black tracking-wide leading-tight drop-shadow-sm">
                        上海·国际汽联2026FE电动方程式世界锦标赛上海站
                      </h4>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 bg-stone-50 rounded-xl border border-neutral-200">
                    <div className="flex items-center gap-1.5 text-rose-600 mb-2">
                      <Sparkles size={14} />
                      <span className="text-xs font-black">精品演艺推荐</span>
                    </div>
                    <p className="text-xs text-neutral-600 leading-relaxed font-semibold">
                      这是一场精心策划、不可磨灭的顶级盛典！拥有殿堂级舞台灯光音响设备、极佳座位视角，为所有现场观众及粉丝带来前所未有的震撼视听冲击。
                    </p>
                  </div>
                )}
              </div>

              {/* Event Description Text */}
              <div className="space-y-2">
                <span className="text-[12px] font-extrabold text-neutral-400 uppercase tracking-widest">
                  项目介绍 (OVERVIEW)
                </span>
                <p className="text-[12px] text-neutral-600 leading-relaxed font-semibold text-justify">
                  {event.description || '2026超级现场演出/顶级赛事拉开帷幕，本场由永乐未来票务合作平台带来独家官方售票及选座通道。现场包含多个高潮阶段、顶级现场声影结合，震撼音效伴随顶级视线，打造无与伦比的极致体验。'}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <span className="text-[12px] font-extrabold text-neutral-400 uppercase tracking-widest block mb-1">
                购票与观演须知
              </span>
              <div className="space-y-3">
                {noticeItems.map((n, idx) => (
                  <div key={idx} className="p-3 bg-neutral-50/70 border border-neutral-100 rounded-xl space-y-1 text-left">
                    <h5 className="text-[11.5px] font-extrabold text-neutral-800 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E54555]"></span>
                      {n.title}
                    </h5>
                    <p className="text-[10px] text-neutral-500 font-semibold leading-relaxed">
                      {n.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

      {/* 3. STICKY BOTTOM ACTION FOOTER BAR */}
      <div className="absolute bottom-0 inset-x-0 bg-white border-t border-neutral-100 px-4.5 py-3 flex items-center justify-center z-30 shadow-[0_-5px_15px_rgba(0,0,0,0.03)] pb-4.5">
        <button 
          onClick={onNextStep}
          className="w-full py-3.5 rounded-full bg-[#E54555] hover:bg-[#d03d4c] active:scale-[0.98] transition-all text-white text-[13.5px] font-extrabold tracking-widest text-center shadow-md flex items-center justify-center cursor-pointer"
        >
          下一步
        </button>
      </div>

      {/* ============================================================== */}
      {/* INTERACTIVE MODAL 1: PATH ROUTE/MAP OVERLAY */}
      {/* ============================================================== */}
      {showRouteModal && (
        <div className="absolute inset-0 bg-black/60 z-50 flex items-end justify-center transition-opacity duration-300">
          <div className="bg-white rounded-t-[32px] w-full p-5 space-y-4.5 animate-slideUp text-left select-none relative pb-7 shadow-2xl border-t border-slate-100">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-sm text-[#111111] flex items-center gap-1.5">
                <Map size={15} className="text-rose-500" />
                <span>交通路线参考导航</span>
              </h4>
              <button 
                onClick={() => setShowRouteModal(false)}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
              >
                <X size={12} />
              </button>
            </div>

            <div className="space-y-3 text-[11px] font-semibold text-neutral-600">
              <p className="pb-1 text-neutral-500 leading-relaxed">
                目的地: <strong className="text-black">{displayLocation}</strong> <br />
                地址: <span className="text-neutral-400 font-medium">{displayAddress}</span>
              </p>
              
              <div className="bg-linear-to-r from-red-50 to-orange-50/50 p-3 rounded-xl border border-red-100 flex items-start gap-2">
                <Clock size={14} className="text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h6 className="font-extrabold text-red-800">便捷地铁 (地铁11号线)</h6>
                  <p className="mt-0.5 text-red-600 text-[10px] leading-relaxed">
                    乘坐轨道交通<strong>11号线</strong>至【上海赛车场】站（1号口/2号口），出站后即达看台检票入口处。
                  </p>
                </div>
              </div>

              <div className="bg-linear-to-r from-blue-50 to-cyan-50/50 p-3 rounded-xl border border-blue-100 flex items-start gap-2">
                <Car size={14} className="text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h6 className="font-extrabold text-blue-800">自驾出行指南</h6>
                  <p className="mt-0.5 text-blue-600 text-[10px] leading-relaxed">
                    走嘉闵高架或沪嘉高速进入伊宁路，现场凭门票核验进入临时停车场或外围收费高架P3、P4专用停车场区。
                  </p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowRouteModal(false)}
              className="w-full py-3 bg-neutral-900 hover:bg-black text-white text-xs font-black tracking-wide rounded-xl active:scale-95 transition-all text-center"
            >
              我知道了
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* INTERACTIVE MODAL 2: SERVICES REGULATION DIALOG */}
      {/* ============================================================== */}
      {showServiceDetails && (
        <div className="absolute inset-0 bg-black/60 z-50 flex items-end justify-center transition-opacity duration-300">
          <div className="bg-white rounded-t-[32px] w-full p-5 space-y-4 animate-slideUp text-left select-none relative pb-7 shadow-2xl border-t border-slate-100">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-sm text-neutral-900">服务承诺与细则</h4>
              <button 
                onClick={() => setShowServiceDetails(false)}
                className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-500 transition-colors"
              >
                <X size={12} />
              </button>
            </div>

            <div className="space-y-3.5 py-1 text-[11px] font-semibold text-neutral-600">
              <div className="space-y-1">
                <h5 className="font-extrabold text-neutral-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  电子票发演
                </h5>
                <p className="text-[10px] text-neutral-400 pl-3 leading-relaxed">
                  本场赛事执行个人电子门票核销。您出票成功后将自动关联本账号对应的永乐手机电子票码或通行二维码，无需现场排队拿取实体门票。
                </p>
              </div>

              <div className="space-y-1">
                <h5 className="font-extrabold text-neutral-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  实名登记强观
                </h5>
                <p className="text-[10px] text-neutral-400 pl-3 leading-relaxed">
                  观赛人至闸机通道口刷真实身份证进行人面识别比对，一证一票一人，信息在购买时填报锁定。
                </p>
              </div>

              <div className="space-y-1">
                <h5 className="font-extrabold text-neutral-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  条件变更退改
                </h5>
                <p className="text-[10px] text-neutral-400 pl-3 leading-relaxed">
                  本场为热门限时特卖会。由于门票是热点限定资源，活动开演前 48 小时以外可扣除20%违约金退订；开演48小时内不支持退款或延期。
                </p>
              </div>
            </div>

            <button 
              onClick={() => setShowServiceDetails(false)}
              className="w-full py-3 bg-neutral-900 hover:bg-black text-white text-xs font-black tracking-wide rounded-xl active:scale-95 transition-all text-center"
            >
              关闭
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
