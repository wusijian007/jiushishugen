import React from 'react';
import { TicketEvent } from '../types';
import { Calendar, MapPin, ChevronRight, Sparkles } from 'lucide-react';

interface TicketCardProps {
  event: TicketEvent;
  onClick: (event: TicketEvent) => void;
  onActionClick?: (event: TicketEvent, e: React.MouseEvent) => void;
}

// 1. Hot Ticket Card for horizontal scroll or listing under '热门抢票'
export const HotTicketCard: React.FC<TicketCardProps> = ({ event, onClick, onActionClick }) => {
  return (
    <div 
      onClick={() => onClick(event)}
      className="flex items-center gap-3.5 bg-[#FAF9F6] hover:bg-neutral-50 active:bg-neutral-100 p-3 rounded-2xl border border-neutral-200/40 transition-all duration-200 cursor-pointer w-[235px] shrink-0 shadow-xs hover:shadow-sm"
    >
      {/* Event Artwork */}
      <div className="w-16 h-20 rounded-xl overflow-hidden shrink-0 relative bg-neutral-900 border border-neutral-100">
        <img 
          src={event.image} 
          alt={event.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        {event.badge && (
          <div className="absolute top-1 left-1 bg-red-500 text-white text-[7.5px] px-1.5 py-0.5 rounded-md font-extrabold tracking-tight transform-gpu scale-90 origin-top-left">
            {event.badge}
          </div>
        )}
      </div>

      {/* Details Area */}
      <div className="flex-1 min-w-0 flex flex-col justify-between h-20 text-left">
        <div>
          <h4 className="text-[12px] font-extrabold text-neutral-800 leading-snug line-clamp-2">
            {event.title}
          </h4>
          <p className="text-[9.5px] text-neutral-400 mt-1 flex items-center gap-1">
            <span className="font-mono">{event.date}</span>
          </p>
        </div>

        {/* Action Trigger Row */}
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-extrabold text-rose-600 font-mono">
            ¥{event.price} <span className="text-[9px] font-normal text-neutral-400">起</span>
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onActionClick) onActionClick(event, e);
              else onClick(event);
            }}
            className="px-3.5 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 active:scale-95 text-white text-[10px] font-extrabold flex items-center gap-0.5 shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <span>🔥 去抢票</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// 2. Curated Big Card (宋韵明风 - Beautiful vertical poster)
export const CuratedBigCard: React.FC<TicketCardProps> = ({ event, onClick }) => {
  return (
    <div 
      onClick={() => onClick(event)}
      className="flex flex-col rounded-3xl overflow-hidden bg-white border border-neutral-200/50 shadow-xs hover:shadow-md transition-all duration-300 w-full cursor-pointer h-[320px] relative group text-left"
    >
      {/* Background Poster */}
      <div className="absolute inset-0 bg-neutral-900 pointer-events-none">
        <img 
          src={event.image} 
          alt={event.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-85 group-hover:scale-103 transition-transform duration-700"
        />
        {/* Ambient Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/50" />
      </div>

      {/* Top Floating Badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5">
        <span className="bg-purple-600/90 text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full backdrop-blur-xs tracking-wider">
          {event.badge || '限时优选'}
        </span>
      </div>

      {/* Card Content (Overlaid at bottom) */}
      <div className="mt-auto relative z-10 p-4.5 flex flex-col h-full justify-between">
        <div className="pt-2">
          {/* Logo element representation */}
          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center mb-1 text-white backdrop-blur-xs border border-white/10">
            <Sparkles size={11} />
          </div>
        </div>

        <div>
          {/* Vertical styled Typography mimicking '宋韵明风' */}
          <div className="text-white space-y-1 mb-2">
            <h2 className="text-[20px] font-black tracking-widest leading-none text-purple-100">
              宋 韵 明 风
            </h2>
            <p className="text-[10px] text-purple-200/80 tracking-wide font-medium">
              国风剧目专场 共赴宋明风雅
            </p>
          </div>

          {/* Member exclusive footer box from Fig 2 */}
          <div className="bg-gradient-to-r from-purple-900/80 to-indigo-900/80 backdrop-blur-md rounded-xl p-2.5 border border-purple-500/30 text-[9px] text-white flex flex-col gap-0.5 mt-2">
            <span className="font-extrabold tracking-wide text-amber-300">莓塔会员专享</span>
            <div className="flex items-center justify-between text-neutral-200 uppercase tracking-widest leading-relaxed">
              <span>兑券购票 中轴好座</span>
              <span className="text-amber-300 font-bold hover:underline">[点击兑换]</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 3. Curated Small Card (Grid blocks stacked on the right)
export const CuratedSmallCard: React.FC<TicketCardProps & { badgeText?: string }> = ({ event, onClick, badgeText }) => {
  return (
    <div 
      onClick={() => onClick(event)}
      className="rounded-2xl overflow-hidden bg-white border border-neutral-200/50 shadow-xs hover:shadow-md transition-all duration-300 relative h-[154px] w-full cursor-pointer group text-left"
    >
      {/* Artwork with subtle shadow and overlays */}
      <div className="absolute inset-0 bg-neutral-900 pointer-events-none">
        <img 
          src={event.image} 
          alt={event.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-90 group-hover:scale-102 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35" />
      </div>

      {/* Float Badges */}
      {badgeText && (
        <div className="absolute top-2.5 left-2.5 z-10">
          <span className="bg-red-650 text-white text-[8px] font-extrabold px-2 py-0.5 rounded-lg uppercase tracking-wider">
            {badgeText}
          </span>
        </div>
      )}

      {/* Info Panel Overlaid */}
      <div className="absolute inset-x-0 bottom-0 p-3 z-10 flex flex-col justify-end">
        {/* Title / Description matching original logos */}
        <h5 className="text-[11px] font-extrabold text-white leading-normal tracking-wide line-clamp-2 mb-0.5">
          {event.title}
        </h5>
        <div className="flex items-center justify-between">
          <span className="text-[9.5px] text-neutral-300/90 font-mono scale-95 origin-left">
            ¥{event.price} 起
          </span>
          <span className="text-[8.5px] text-neutral-400 font-sans tracking-tight">
            更多精彩 <ChevronRight size={8} className="inline -mt-0.5" />
          </span>
        </div>
      </div>
    </div>
  );
};

// 4. Regular listing card for tickets catalog search result
export const StandardTicketRowCard: React.FC<TicketCardProps> = ({ event, onClick }) => {
  return (
    <div 
      onClick={() => onClick(event)}
      className="flex gap-4 p-4.5 bg-white border border-neutral-100 rounded-2xl hover:border-indigo-100 transition-all cursor-pointer shadow-xs hover:shadow-md text-left"
    >
      <div className="w-18.5 h-24 rounded-2xl overflow-hidden bg-neutral-100 shrink-0 relative border border-neutral-100">
        <img 
          src={event.image} 
          alt={event.title} 
          referrerPolicy="no-referrer" 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 left-2 bg-black/75 backdrop-blur-xs text-white text-[8px] font-bold px-1.5 py-0.5 rounded">
          {event.category}
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <h4 className="text-xs font-extrabold text-neutral-800 line-clamp-2 leading-snug">
            {event.title}
          </h4>
          <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1 font-mono">
            <Calendar size={10} className="stroke-slate-400" />
            {event.date}
          </p>
          {event.location && (
            <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
              <MapPin size={10} className="stroke-slate-400" />
              <span className="truncate">{event.location}</span>
            </p>
          )}
        </div>

        <div className="flex items-baseline justify-between mt-2">
          <span className="text-[13px] font-black text-rose-500 font-mono">
            ¥{event.price} <span className="text-[9px] font-normal text-slate-400">起</span>
          </span>
          <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-full">
            抢票中
          </span>
        </div>
      </div>
    </div>
  );
};
