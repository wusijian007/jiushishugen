import React from 'react';
import type { CbestBottomTabKey } from './CbestBottomTabs.types';
import quanbaoSvg from '../resources/quanbao.svg';
import quanbaoActiveSvg from '../resources/quanbao01.svg';
import wodeSvg from '../resources/wode.svg';
import wodeActiveSvg from '../resources/wode01.svg';

interface CbestBottomTabsV5Props {
  activeTab: CbestBottomTabKey;
  onTabChange: (tab: CbestBottomTabKey) => void;
}

const tabs = [
  {
    key: 'quanbao',
    label: '券包',
    activeIcon: quanbaoActiveSvg,
    inactiveIcon: quanbaoSvg,
    iconClassName: 'w-[20px] h-[17px]',
    textDurationClassName: 'duration-200',
  },
  {
    key: 'wode',
    label: '我的',
    activeIcon: wodeActiveSvg,
    inactiveIcon: wodeSvg,
    iconClassName: 'w-[17px] h-[19px]',
    textDurationClassName: 'duration-205',
  },
] as const;

export const CbestBottomTabsV5: React.FC<CbestBottomTabsV5Props> = ({
  activeTab,
  onTabChange,
}) => (
  <div className="absolute top-11 right-0 w-fit rounded-l-full rounded-r-none py-1 px-[20px] bg-[#FBECEC]/80 backdrop-blur-[7px] shadow-[0_8px_32px_rgba(229,69,85,0.1)] border border-rose-200/10 flex justify-center gap-[20px] items-center z-40 transition-all duration-300">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;

        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onTabChange(tab.key)}
            className="shrink-0 flex flex-col items-center gap-1 cursor-pointer select-none py-0.5 group active:scale-95 transition-transform"
          >
            <div className="relative">
              <img
                src={isActive ? tab.activeIcon : tab.inactiveIcon}
                alt={tab.label}
                className={`${tab.iconClassName} object-contain transition-all duration-305 ${
                  isActive ? '' : 'brightness-[0.78] group-hover:brightness-[0.68]'
                }`}
              />
            </div>
            <span
              className={`whitespace-nowrap text-[10px] tracking-wider transition-all ${tab.textDurationClassName} ${
                isActive
                  ? 'text-black/85 font-black'
                  : 'text-neutral-500 font-bold group-hover:text-neutral-600'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
  </div>
);
