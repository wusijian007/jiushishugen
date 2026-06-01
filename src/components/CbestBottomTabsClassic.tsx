import React from 'react';
import type { CbestBottomTabKey } from './CbestBottomTabs.types';
import huodongSvg from '../resources/huodong.svg';
import huodongActiveSvg from '../resources/huodong01.svg';
import quanbaoSvg from '../resources/quanbao.svg';
import quanbaoActiveSvg from '../resources/quanbao01.svg';
import wodeSvg from '../resources/wode.svg';
import wodeActiveSvg from '../resources/wode01.svg';

interface CbestBottomTabsClassicProps {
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
    textDurationClassName: 'duration-200',
  },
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

export const CbestBottomTabsClassic: React.FC<CbestBottomTabsClassicProps> = ({
  activeTab,
  onTabChange,
}) => (
  <>
    <div className="absolute bottom-0 inset-x-0 h-[108px] bg-[#FBECEC]/25 backdrop-blur-[7px] border-t border-rose-200/10 pointer-events-none z-30" />

    <div className="absolute bottom-6 inset-x-0 mx-auto w-[88%] max-w-[340px] bg-white rounded-full py-2 px-4 shadow-[0_8px_32px_rgba(229,69,85,0.1)] border border-rose-100/50 flex justify-around items-center z-40 transition-all duration-300">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;

        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onTabChange(tab.key)}
            className="flex flex-col items-center gap-1 cursor-pointer select-none py-1 group active:scale-95 transition-transform"
          >
            <div className="relative">
              <img
                src={isActive ? tab.activeIcon : tab.inactiveIcon}
                alt={tab.label}
                className={`${tab.iconClassName} object-contain transition-all duration-305`}
              />
            </div>
            <span
              className={`text-[10px] tracking-wider transition-all ${tab.textDurationClassName} ${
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
  </>
);
