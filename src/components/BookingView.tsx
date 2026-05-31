import React, { useState } from 'react';
import { TicketEvent, MyTicket } from '../types';
import { 
  ChevronLeft,
  X,
  Plus,
  Minus,
  Loader2,
  Fingerprint,
  Check
} from 'lucide-react';

interface BookingViewProps {
  nav?: any;
  event: TicketEvent;
  myTickets: MyTicket[];
  setMyTickets: React.Dispatch<React.SetStateAction<MyTicket[]>>;
  setLoyaltyPoints: React.Dispatch<React.SetStateAction<number>>;
  setActiveTab: (t: 'home' | 'member' | 'wallet' | 'profile') => void;
  showToast: (m: string) => void;
  currentTimeStr: string;
  onSuccessPurchase?: (details: {
    sessionLabel: string;
    tierName: string;
    tierPrice: number;
    quantity: number;
    totalPrice: number;
  }) => void;
  setStatusBarTheme?: (theme: { bg: string; isDark: boolean }) => void;
}

export const BookingView: React.FC<BookingViewProps> = ({
  nav,
  event,
  myTickets,
  setMyTickets,
  setLoyaltyPoints,
  setActiveTab,
  showToast,
  currentTimeStr,
  onSuccessPurchase,
  setStatusBarTheme
}) => {
  // Available sessions dynamically mapped
  const sessions = [
    { id: 's1', label: `${event.date.split('至')[0]} 周六 08:30` },
    { id: 's2', label: '双日联票' },
    { id: 's3', label: `${event.date.includes('至') ? event.date.split('至')[1] : '2026-07-05'} 周日 08:30` }
  ];

  const [selectedSession, setSelectedSession] = useState<string>('s1');

  // Available ticket tiers based on the event's base price to make it completely dynamic
  const basePrice = event.price;
  const tiers = [
    { id: 'tier-a', name: 'A类单日票', price: Math.round(basePrice * 2.1), badge: false },
    { id: 'tier-b', name: 'B类单日票', price: Math.round(basePrice * 1.6), badge: false },
    { id: 'tier-c', name: 'C类单日票', price: basePrice, badge: false },
    { id: 'tier-family1', name: 'B类亲子套票1+1 (7折)', price: Math.round(basePrice * 2.3), badge: true },
    { id: 'tier-family2', name: 'B类亲子套票2+1 (8折)', price: Math.round(basePrice * 3.6), badge: true },
    { id: 'tier-family3', name: 'C类亲子套票1+1 (7折)', price: Math.round(basePrice * 1.4), badge: true },
  ];

  const [selectedTier, setSelectedTier] = useState<string>('tier-c');
  const [quantity, setQuantity] = useState<number>(1);
  const [isPaying, setIsPaying] = useState<boolean>(false);
  const [paymentStage, setPaymentStage] = useState<string>('安全连接建立中...');

  // Set dynamic status bar style during payment overlay vs standard viewing
  React.useEffect(() => {
    if (!setStatusBarTheme) return;
    if (isPaying) {
      // Payment popup dims white screen (#FFFFFF) with neutral-950/30 (blended to #B2B2B2)
      setStatusBarTheme({ bg: '#B2B2B2', isDark: false });
    } else {
      setStatusBarTheme({ bg: '#FFFFFF', isDark: false });
    }
  }, [isPaying, setStatusBarTheme]);

  // Stepper increment / decrement matching order limit 6
  const incrementQuantity = () => {
    if (quantity >= 6) {
      showToast('⚠️ 每笔订单限购6张门票');
      return;
    }
    setQuantity(prev => prev + 1);
  };

  const decrementQuantity = () => {
    if (quantity <= 1) return;
    setQuantity(prev => prev - 1);
  };

  // Find price of currently selected tier
  const activeTierObj = tiers.find(t => t.id === selectedTier) || tiers[2];
  const totalPrice = activeTierObj.price * quantity;

  // Simulate ticket purchasing with the details chosen in ticket choosing screen
  const handleConfirmPurchase = () => {
    setIsPaying(true);
    setPaymentStage('正在通过钱包建立安全关联...');

    setTimeout(() => {
      setPaymentStage('正发起安全生物识别及额度校验...');
    }, 600);

    setTimeout(() => {
      setPaymentStage('正在锁定席位通道并生成购票凭证...');
    }, 1250);

    setTimeout(() => {
      setPaymentStage('扣款验证通过，完成电子门票出票...');
    }, 1900);

    setTimeout(() => {
      const sessionObj = sessions.find(s => s.id === selectedSession) || sessions[0];
      const ticketSeat = `${activeTierObj.name} - ${sessionObj.label} (数量: ${quantity}张, 自动配座)`;

      const newTicket: MyTicket = {
        id: `ticket-user-${Date.now()}`,
        event: event,
        seat: ticketSeat,
        purchaseDate: new Date().toISOString().substring(0, 16).replace('T', ' '),
        barcodeValue: `${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 8999)}-${Math.floor(1000 + Math.random() * 8999)}`,
        status: 'active'
      };

      setMyTickets(prev => [newTicket, ...prev]);
      setLoyaltyPoints(prev => prev + Math.floor(totalPrice / 10)); // Reward loyalty coins
      showToast(`🎉 预订成功！订单已生成，金额 ¥${totalPrice}`);
      
      setIsPaying(false);

      if (onSuccessPurchase) {
        onSuccessPurchase({
          sessionLabel: sessionObj.label,
          tierName: activeTierObj.name,
          tierPrice: activeTierObj.price,
          quantity: quantity,
          totalPrice: totalPrice
        });
      } else {
        // Reset selection and pop
        if (nav) {
          nav.pop(); // Pop back to details screen
          nav.pop(); // Pop back to home feed!
        }
        // Redirect top level active tab to wallet to view newly bought ticket
        setActiveTab('wallet');
      }
    }, 2500);
  };

  return (
    <div className="absolute inset-0 bg-white z-45 flex flex-col h-full w-full overflow-hidden text-left font-sans select-none pb-0">
      
      {/* 1. TOP APP BAR */}
      <div className="sticky top-0 bg-white border-b border-neutral-100 px-4.5 pb-3.5 pt-12 flex items-center justify-between z-30 shrink-0">
        <button 
          type="button" 
          onClick={() => {
            if (nav) nav.pop();
          }}
          className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-850 transition-colors cursor-pointer active:scale-90"
          title="返回"
        >
          <ChevronLeft size={20} className="stroke-[2.5]" />
        </button>
        <h4 className="font-extrabold text-[15px] text-neutral-900 tracking-wide">选择票档</h4>
        <button 
          onClick={() => {
            if (nav) {
              nav.pop();
              nav.pop(); // Go all the way back
            }
          }}
          className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-500 transition-colors cursor-pointer"
          title="返回首页"
        >
          <X size={14} />
        </button>
      </div>

      {/* 2. MAIN SCROLLABLE WRAPPER */}
      <div className="flex-1 overflow-y-auto scrollbar-none pb-24 text-left">
        
        {/* EVENT BRIEF NAME & SUBTITLE */}
        <div className="px-5 py-4">
          <h1 className="font-extrabold text-[15.5px] text-neutral-900 leading-snug">
            {event.title}
          </h1>
          <p className="text-[11.5px] text-neutral-400 font-medium mt-1.5 leading-normal">
            {event.address || event.location || '上海市嘉定区伊宁路2000号'}
          </p>
        </div>

        {/* THICK GREY SEPARATOR */}
        <div className="bg-[#F6F7F6] h-2.5 border-y border-neutral-200/40 w-full mb-5"></div>

        {/* SESSION SECTION (场次) */}
        <div className="px-5 space-y-3.5 text-left mb-6">
          <div className="flex items-baseline gap-2">
            <h3 className="font-bold text-[13.5px] text-neutral-900">场次</h3>
            <span className="text-[11px] text-neutral-400 font-medium font-sans">场次时间为当地时间</span>
          </div>

          <div className="flex flex-col items-start gap-2.5">
            {sessions.map((session) => {
              const isSelected = selectedSession === session.id;
              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => setSelectedSession(session.id)}
                  className={`text-left py-2.5 px-4 rounded-lg text-[12.5px] font-extrabold transition-all border cursor-pointer ${
                    isSelected
                      ? 'border-[#EA5D6D] bg-[#FDF1F2] text-[#E54555]'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                  }`}
                >
                  {session.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* THICK GREY SEPARATOR */}
        <div className="bg-[#F6F7F6] h-2.5 border-y border-neutral-200/40 w-full mb-5"></div>

        {/* TIER SECTION (票档) */}
        <div className="px-5 space-y-3.5 text-left mb-6">
          <h3 className="font-bold text-[13.5px] text-neutral-900">票档</h3>

          {/* Grid for standard A, B, C single seats */}
          <div className="grid grid-cols-3 gap-2.5">
            {tiers.slice(0, 3).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTier(t.id)}
                className={`py-3 px-1 border rounded-lg text-center transition-all flex flex-col justify-center items-center shrink-0 cursor-pointer ${
                  selectedTier === t.id
                    ? 'border-[#EA5D6D] bg-[#FDF1F2] text-[#E54555]'
                    : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                }`}
              >
                <span className="text-[12px] font-extrabold leading-tight">{t.name}</span>
                <span className={`text-[10px] font-extrabold font-mono mt-1 ${selectedTier === t.id ? 'text-[#E54555]' : 'text-neutral-400'}`}>
                  ¥{t.price}
                </span>
              </button>
            ))}
          </div>

          {/* Stacked list for custom packages with red labels */}
          <div className="space-y-2.5">
            {tiers.slice(3).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTier(t.id)}
                className={`w-full py-3.5 px-4 border rounded-lg transition-all flex items-center justify-between text-left cursor-pointer ${
                  selectedTier === t.id
                    ? 'border-[#EA5D6D] bg-[#FDF1F2] text-[#E54555]'
                    : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                }`}
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-[12.5px] font-extrabold text-neutral-850">
                    {t.name}
                  </span>
                  <span className={`text-[10px] font-extrabold font-mono ${selectedTier === t.id ? 'text-[#E54555]' : 'text-neutral-400'}`}>
                    ¥{t.price}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-1.5 py-0.5 bg-[#E25C6B] text-white text-[9.5px] font-black rounded-xs leading-none flex items-center justify-center">
                    套
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* 3. STICKY BOTTOM QUANTITY SELECT & ACTION BUTTON BAR */}
      <div className="sticky bottom-0 bg-white border-t border-neutral-100 py-3.5 px-5 shadow-[0_-5px_15px_rgba(0,0,0,0.03)] flex flex-col gap-4 z-40 shrink-0 pb-6">
        
        {/* Quantity Select Stepper Box */}
        <div className="flex items-center justify-between">
          <div className="text-left space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-extrabold text-neutral-850">购买数量</span>
              <span className="text-[10.5px] text-neutral-400 font-semibold font-sans">每笔订单限购6张</span>
            </div>
            <p className="text-[11px] text-[#E54555] font-extrabold tracking-wide mt-0.5">
              支付后按顺序配票，优先连坐配票
            </p>
          </div>

          {/* Clean Rounded-stepper element */}
          <div className="flex items-center border border-neutral-200 rounded-lg overflow-hidden bg-neutral-50 shrink-0">
            <button
              type="button"
              disabled={quantity <= 1}
              onClick={decrementQuantity}
              className={`w-9 h-8 flex items-center justify-center transition-colors border-r border-neutral-200 cursor-pointer ${
                quantity <= 1 ? 'text-neutral-300 bg-neutral-100/50' : 'text-neutral-600 hover:bg-neutral-200/50 active:bg-neutral-200'
              }`}
            >
              <Minus size={13} className="stroke-[2.5]" />
            </button>
            <span className="w-10 text-center text-[12.5px] font-mono font-extrabold text-neutral-800">
              {quantity}
            </span>
            <button
              type="button"
              onClick={incrementQuantity}
              className="w-9 h-8 flex items-center justify-center text-neutral-600 hover:bg-neutral-200/50 active:bg-neutral-200 border-l border-neutral-200 transition-colors cursor-pointer"
            >
              <Plus size={13} className="stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Dynamic overall payment review info & Pinned red confirm button */}
        <div className="flex gap-4 items-center">
          <div className="flex flex-col leading-tight shrink-0 text-left">
            <span className="text-[9.5px] text-neutral-450 font-extrabold uppercase">应付合计</span>
            <div className="flex items-baseline gap-0.5 mt-0.5">
              <span className="text-xs text-[#E54555] font-black">¥</span>
              <span className="text-xl font-black text-[#E54555] font-mono leading-none">
                {totalPrice}
              </span>
            </div>
          </div>
          
          <button
            onClick={handleConfirmPurchase}
            className="flex-1 py-3.5 rounded-full bg-[#E54555] hover:bg-[#d03d4c] active:scale-[0.98] text-white text-[14px] font-black tracking-widest text-center shadow-md shadow-rose-500/10 transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>确定</span>
          </button>
        </div>

      </div>

      {/* ELEGANT HIGH-END iOS MINIMALIST PAYMENT LOADING OVERLAY */}
      {isPaying && (
        <div className="absolute inset-0 bg-neutral-950/30 backdrop-blur-md z-55 flex flex-col items-center justify-center p-6 text-center select-none transition-all duration-350">
          <div className="bg-white/95 backdrop-blur-2xl rounded-[32px] w-full max-w-[260px] p-7 flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-white/40 animate-scaleUp text-neutral-900">
            
            {/* iOS style Fingerprint / Face ID Scanning Loop */}
            <div className="relative w-15 h-15 flex items-center justify-center mb-5.5">
              {/* Spinner Ring */}
              <div className="absolute inset-0 rounded-full border-[2px] border-neutral-100"></div>
              <div className="absolute inset-0 rounded-full border-[2px] border-t-neutral-800 border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
              
              {/* Centered Fingerprint icon for Apple Pay Authenticity */}
              <div className="w-10 h-10 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-800 shadow-xs">
                <Fingerprint size={22} className="stroke-[1.8] animate-pulse" />
              </div>
            </div>

            {/* Premium iPhone text styling */}
            <h3 className="text-[15px] font-black text-neutral-900 tracking-tight leading-none mb-2">
              正在安全支付
            </h3>
            
            <p className="text-[11px] text-neutral-400 font-medium tracking-wide leading-relaxed min-h-[34px] flex items-center justify-center px-1">
              {paymentStage}
            </p>

            {/* Discrete Hairline separator */}
            <div className="w-full h-[0.5px] bg-neutral-100 my-4"></div>

            {/* Apple Pay total due styling */}
            <div className="flex flex-col items-center">
              <span className="text-[8.5px] text-neutral-400 font-extrabold tracking-widest uppercase mb-0.5">
                支付金额 (TOTAL)
              </span>
              <span className="text-xl font-extrabold text-neutral-900 font-mono tracking-tight">
                ¥{totalPrice.toFixed(2)}
              </span>
            </div>

            {/* Tiny iOS assurance note */}
            <div className="mt-4 flex items-center gap-1 text-[9.5px] text-neutral-400 font-semibold tracking-wide justify-center">
              <span className="text-[10px] text-emerald-505">●</span>
              <span>微信支付 & 面容/面部识别保障</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
