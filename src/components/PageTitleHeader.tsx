import React from 'react';
import { ChevronLeft } from 'lucide-react';

interface PageTitleHeaderProps {
  title: React.ReactNode;
  onBack?: () => void;
  showBack?: boolean;
  tone?: 'light' | 'dark';
  sticky?: boolean;
  border?: boolean;
  embedded?: boolean;
  className?: string;
  titleClassName?: string;
  backTitle?: string;
}

export const PageTitleHeader: React.FC<PageTitleHeaderProps> = ({
  title,
  onBack,
  showBack,
  tone = 'light',
  sticky = true,
  border = true,
  embedded = false,
  className = '',
  titleClassName = '',
  backTitle = '返回'
}) => {
  const hasBack = showBack ?? Boolean(onBack);
  const isDark = tone === 'dark';

  return (
    <div
      className={`${sticky ? 'sticky top-0' : 'relative'} ${isDark ? 'bg-transparent text-white' : 'bg-white text-neutral-900'} ${
        border && !isDark ? 'border-b border-neutral-100' : ''
      } ${embedded ? 'p-0' : 'px-4.5 pb-3.5 pt-12'} flex items-center justify-between z-30 shrink-0 ${className}`}
    >
      {hasBack ? (
        <button
          type="button"
          onClick={onBack}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer active:scale-90 ${
            isDark
              ? 'bg-black/10 hover:bg-black/20 text-white'
              : 'hover:bg-neutral-100 text-neutral-800'
          }`}
          title={backTitle}
        >
          <ChevronLeft size={20} className="stroke-[2.5]" />
        </button>
      ) : (
        <div className="w-9 h-9 opacity-0" aria-hidden="true" />
      )}

      <h4 className={`font-bold text-[15px] tracking-wide leading-none ${isDark ? 'text-white' : 'text-neutral-900'} ${titleClassName}`}>
        {title}
      </h4>

      <div className="w-9 h-9 opacity-0" aria-hidden="true" />
    </div>
  );
};
