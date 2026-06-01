import React from 'react';
import type { CbestBottomTabKey } from './CbestBottomTabs.types';
import huodongSvg from '../resources/huodong.svg';
import huodongActiveSvg from '../resources/huodong01.svg';
import quanbaoSvg from '../resources/quanbao.svg';
import quanbaoActiveSvg from '../resources/quanbao01.svg';
import wodeSvg from '../resources/wode.svg';
import wodeActiveSvg from '../resources/wode01.svg';

interface CbestBottomTabsV2Props {
  activeTab: CbestBottomTabKey;
  onTabChange: (tab: CbestBottomTabKey) => void;
}

const tabs = [
  {
    key: 'huodong',
    label: '活动',
    activeIcon: huodongActiveSvg,
    inactiveIcon: huodongSvg,
    iconClassName: 'w-[20px] h-[20px]',
  },
  {
    key: 'quanbao',
    label: '券包',
    activeIcon: quanbaoActiveSvg,
    inactiveIcon: quanbaoSvg,
    iconClassName: 'w-[20px] h-[17px]',
  },
  {
    key: 'wode',
    label: '我的',
    activeIcon: wodeActiveSvg,
    inactiveIcon: wodeSvg,
    iconClassName: 'w-[17px] h-[19px]',
  },
] as const;

export const CbestBottomTabsV2: React.FC<CbestBottomTabsV2Props> = ({
  activeTab,
  onTabChange,
}) => (
  <div className="absolute left-[5px] bottom-6 z-40 w-[64px] rounded-full bg-white shadow-[0_8px_32px_rgba(229,69,85,0.1)] border border-rose-100/50 flex flex-col items-center gap-[15px] py-[15px] transition-all duration-300">
    {tabs.map((tab) => {
      const isActive = activeTab === tab.key;

      return (
        <button
          key={tab.key}
          type="button"
          onClick={() => onTabChange(tab.key)}
          className="w-full flex flex-col items-center gap-1 cursor-pointer select-none active:scale-95 transition-transform group"
        >
          <img
            src={isActive ? tab.activeIcon : tab.inactiveIcon}
            alt={tab.label}
            className={`${tab.iconClassName} object-contain transition-all duration-305`}
          />
          <span
            className={`text-[10px] tracking-wider transition-all duration-200 ${
              isActive
                ? 'text-black/85 font-black'
                : 'text-neutral-400 font-bold group-hover:text-neutral-600'
            }`}
          >
            {tab.label}
          </span>
        </button>
      );
    })}
  </div>
);
