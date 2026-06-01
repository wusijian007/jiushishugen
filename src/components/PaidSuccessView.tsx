import React, { useState, useEffect, useRef } from 'react';
import { TicketEvent } from '../types';
import { PageTitleHeader } from './PageTitleHeader';
import huodongBannerPng from '../resources/huodongbanner.png';
import lingquPng from '../resources/lingqu.png';
import lingquChenggongPng from '../resources/lingquchengggong.png';
import baoPng from '../resources/bao.png';
import xmxqPng from '../resources/xmxq.png';
import imlPng from '../resources/iml.png';
import ibailianHomePng from '../resources/ibailian.png';
import huodongActiveSvg from '../resources/huodong01.svg';
import quanbaoActiveSvg from '../resources/quanbao01.svg';
import wodeActiveSvg from '../resources/wode01.svg';
import profileIdentityPng from '../resources/0-001.png';
import shimingrenzhengSvg from '../resources/shimingrenzheng.svg';
import quanyihexiaoSvg from '../resources/quanyihexiao.svg';
import profileDataRootsPng from '../resources/0-002.png';
import profileBenefitsPng from '../resources/0-003.png';
import profileAgreementPng from '../resources/0-004.png';
import profileAuthorizationPng from '../resources/0-005.png';
import profileSupportPng from '../resources/0-006.png';
import { 
  ChevronLeft, 
  MapPin, 
  Check, 
  ChevronRight,
  Headphones,
  Sparkles,
  X,
  Plus,
  HelpCircle,
  Info,
  Search,
  Navigation
} from 'lucide-react';

const HuodongIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[20px] h-[20px] transition-all duration-305">
    <defs>
      <linearGradient id="huodongGrad" x1="0" y1="0.5" x2="1" y2="0.5" gradientTransform="rotate(264.38 .5 .5)">
        <stop offset="0%" stopColor="#84F6FF" />
        <stop offset="48.79%" stopColor="#D24CFF" />
        <stop offset="100%" stopColor="#FE9E30" />
      </linearGradient>
    </defs>
    <path d="M6.55159 6.76172C6.90104 6.78321 7.21102 6.59379 7.46273 6.36719C8.10081 5.79286 10.167 2.36592 10.2078 1.54785C10.2283 1.13725 10.0965 0.740675 9.81331 0.439453C9.50193 0.108328 9.15667 0.0172783 8.72054 0C8.1673 0.0142921 7.5775 0.249231 7.31917 0.75C6.6817 1.98568 5.89756 3.14053 5.21468 4.34473C4.5695 5.48255 5.24055 6.56016 6.49593 6.75684C6.51446 6.7586 6.53303 6.76059 6.55159 6.76172Z" fill={active ? "url(#huodongGrad)" : "#C8C8C8"} />
    <path d="M12.4803 6.13477C13.0547 6.17997 13.8952 6.13619 14.5008 6.14062C15.3249 6.12271 16.1723 6.19731 16.991 6.09863C17.635 6.02097 18.1955 5.40051 18.2694 4.77246C18.3145 4.3729 18.1955 3.97163 17.9403 3.66113C17.6199 3.26401 17.268 3.10994 16.7782 3.05273C16.7652 3.05113 16.7521 3.05004 16.7391 3.04883C16.2104 3.00013 12.6355 2.98936 12.1678 3.08398C11.887 3.14026 11.6251 3.26672 11.4051 3.4502C10.4222 4.27767 10.9623 5.97912 12.2254 6.11523C12.3097 6.1243 12.3957 6.12961 12.4803 6.13477Z" fill={active ? "url(#huodongGrad)" : "#C8C8C8"} />
    <path d="M3.34163 12.1045C3.75872 12.1624 4.18604 12.0503 4.52327 11.8096C5.87876 10.8419 4.60478 9.25375 4.0389 8.25098C3.55121 7.38669 3.22003 6.52417 2.57796 5.77051C2.35901 5.51372 2.0921 5.43048 1.78402 5.37207C1.46996 5.33127 1.19029 5.34737 0.895344 5.47266C0.527598 5.63216 0.237916 5.931 0.0896804 6.30371C-0.259693 7.18869 0.493767 8.2453 0.942219 8.9834C1.62474 10.1068 2.0499 11.597 3.34163 12.1045Z" fill={active ? "url(#huodongGrad)" : "#C8C8C8"} />
    <path d="M9.90706 13C10.1985 13.0029 10.329 12.8823 10.4969 12.6494C10.8019 12.2264 10.9903 11.7544 11.3485 11.3662C11.7787 10.8897 12.621 10.8604 12.8358 10.1816C13.013 9.62137 12.2641 9.27444 11.8787 9.04688C11.7107 8.94766 11.5791 8.8618 11.4227 8.74316C10.9068 8.35195 10.7305 7.30876 10.0828 7.11035C9.84919 7.11684 9.77853 7.13658 9.56234 7.20215C9.16691 7.60532 9.14441 8.19502 8.76449 8.58789C8.36077 9.00508 7.17184 9.34487 7.01741 9.92676C6.86152 10.5148 7.81364 10.8676 8.20492 11.0986C8.36762 11.1954 8.51712 11.3133 8.64925 11.4492C9.15523 11.9756 9.14098 12.8055 9.90706 13Z" fill={active ? "url(#huodongGrad)" : "#C8C8C8"} />
    <path d="M18.0701 14.5439C19.4206 14.634 20.433 13.8124 19.8153 12.4336C19.5775 11.9032 19.2456 11.3537 18.9422 10.8564C18.3177 9.83281 17.9394 8.42879 16.7498 7.94238C16.3759 7.84288 16.1965 7.85614 15.8455 8.00586C14.7707 8.46442 14.5791 9.30326 15.119 10.2861C15.5488 11.0687 15.9939 11.8534 16.4012 12.6494C16.6459 13.1191 16.9251 13.6154 17.2576 14.0244C17.4725 14.2885 17.7535 14.4377 18.0701 14.5439Z" fill={active ? "url(#huodongGrad)" : "#C8C8C8"} />
    <path d="M11.0018 19.9961C12.3068 20.0422 12.4634 19.6234 13.0311 18.5518C13.6591 17.3664 14.511 16.3296 14.9793 15.0596C15.2669 14.2795 14.5535 13.5131 13.8553 13.2939C13.5206 13.2027 13.1284 13.1979 12.8299 13.3936C12.5234 13.5946 12.2395 13.8834 12.0291 14.1826C11.5612 14.8526 11.1966 15.6042 10.7879 16.3096C10.3666 17.0415 etc L7" fill={active ? "url(#huodongGrad)" : "#C8C8C8"} />
    <path d="M5.0389 16.9697C5.71221 16.9796 7.47839 17.0065 8.04964 16.8291C8.27889 16.7562 8.48744 16.6297 8.65902 16.4609C9.25629 15.8826 9.3033 14.8963 8.70687 14.3223C8.06899 13.7088 6.66972 13.8648 5.82991 13.873C4.9067 13.8855 4.02001 13.8297 3.07991 13.8975C1.77947 13.9538 1.28626 15.5452 2.12874 16.4336C2.73606 17.074 4.20257 16.9561 5.0389 16.9697Z" fill={active ? "url(#huodongGrad)" : "#C8C8C8"} />
  </svg>
);

const QuanbaoSvgIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg width="20" height="17" viewBox="0 0 20 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[20px] h-[17px] transition-all duration-305">
    <defs>
      <linearGradient id="quanbaoGrad" x1="0" y1="0.5" x2="1" y2="0.5" gradientTransform="rotate(264.38 .5 .5)">
        <stop offset="0%" stopColor="#84F6FF" />
        <stop offset="48.79%" stopColor="#D24CFF" />
        <stop offset="100%" stopColor="#FE9E30" />
      </linearGradient>
    </defs>
    <path fillRule="evenodd" clipRule="evenodd" d="M14.4268 5C15.2963 5.00005 15.9998 5.68088 16 6.52246V8.81934C16 9.37344 15.532 9.82227 14.9639 9.82227H14.4053C13.7323 9.82227 13.1856 10.3506 13.1855 11.002C13.1855 11.6533 13.7322 12.1826 14.4053 12.1826H14.96C15.5324 12.1827 15.996 12.6348 15.9961 13.1846V15.4727C15.9917 16.3186 15.2877 17 14.418 17H1.57812C0.708512 17 0.00405894 16.3191 0.00390625 15.4775V13.168C0.00390625 12.6139 0.47194 12.1651 1.04004 12.165H1.52539C2.19821 12.165 2.74875 11.6326 2.74902 10.9814C2.74902 10.3301 2.19837 9.79694 1.52539 9.79688H1.03613C0.756583 9.79688 0.498384 9.69112 0.301758 9.50098C0.105198 9.31074 0.00011455 9.05667 0 8.78613L0.00878906 6.51465C0.0131594 5.67716 0.716717 5.00003 1.58203 5H14.4268ZM5.51074 12.0693C5.22249 12.0696 4.98633 12.2981 4.98633 12.5771C4.9865 12.856 5.22259 13.0838 5.51074 13.084H10.6377C10.926 13.084 11.1619 12.8562 11.1621 12.5771C11.1621 12.298 10.9261 12.0694 10.6377 12.0693H5.51074ZM5.53809 8.84863C5.24971 8.84872 5.01367 9.07733 5.01367 9.35645C5.01391 9.63537 5.24986 9.8632 5.53809 9.86328H10.6602C10.9528 9.86328 11.1892 9.63542 11.1895 9.35645C11.1895 9.07738 10.9533 8.8488 10.665 8.84863H5.53809Z" fill={active ? "url(#quanbaoGrad)" : "#C8C8C8"} />
    <path d="M17.3317 0.0085734C18.1734 -0.108408 17.9926 1.00211 18.5586 1.48793C18.9451 1.81977 19.3853 1.85344 19.7216 2.09639C20.5299 2.68894 19.3659 3.15203 18.9105 3.29753C18.1557 3.53864 18.1234 4.87697 17.6179 4.99287C17.0399 5.06543 16.9773 4.57052 16.7994 4.14102C16.4475 3.29184 15.9904 3.28616 15.2432 2.93384C14.9251 2.78381 14.9011 2.26142 15.2784 2.07038C15.6466 1.88415 16.0755 1.76769 16.3947 1.50419C16.8262 1.15727 16.8887 0.244406 17.3317 0.0085734Z" fill={active ? "url(#quanbaoGrad)" : "#C8C8C8"} />
    <path d="M18.9327 6.00343C19.2694 5.95664 19.197 6.40084 19.4234 6.59517C19.5781 6.72791 19.7541 6.74138 19.8887 6.83856C20.212 7.07558 19.7464 7.26081 19.5642 7.31901C19.2623 7.41546 19.2493 7.95079 19.0472 7.99715C18.816 8.02617 18.7909 7.82821 18.7198 7.65641C18.579 7.31673 18.3962 7.31447 18.0973 7.17354C17.97 7.11352 17.9604 6.90457 18.1113 6.82815C18.2586 6.75366 18.4302 6.70708 18.5579 6.60167C18.7305 6.46291 18.7555 6.09776 18.9327 6.00343Z" fill={active ? "url(#quanbaoGrad)" : "#C8C8C8"} />
    <path d="M12.9327 2.00343C13.2694 1.95664 13.197 2.40084 13.4234 2.59517C13.5781 2.72791 13.7541 2.74138 13.8887 2.83856C14.212 3.07558 13.7464 3.26081 13.5642 3.31901C13.2623 3.41546 13.2493 3.95079 13.0472 3.99715C12.816 4.02617 12.7909 3.82821 12.7198 3.65641C12.579 3.31673 12.3962 3.31446 12.0973 3.17354C11.97 3.11352 11.9604 2.90457 12.1113 2.82815C12.2586 2.75366 12.4302 2.70708 12.5579 2.60167C12.7305 2.46291 12.7555 2.09776 12.9327 2.00343Z" fill={active ? "url(#quanbaoGrad)" : "#C8C8C8"} />
  </svg>
);

const WodeSvgIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg width="17" height="19" viewBox="0 0 17 19" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[17px] h-[19px] transition-all duration-305">
    <defs>
      <linearGradient id="wodeGrad" x1="0" y1="0.5" x2="1" y2="0.5" gradientTransform="rotate(264.38 .5 .5)">
        <stop offset="0%" stopColor="#84F6FF" />
        <stop offset="48.79%" stopColor="#D24CFF" />
        <stop offset="100%" stopColor="#FE9E30" />
      </linearGradient>
    </defs>
    <path d="M3.24534 12.5816C3.853 12.5426 4.18346 12.7302 4.76141 12.8814C5.18893 12.9933 5.60135 13.0745 6.04502 13.0878C6.63958 13.1028 7.23289 13.0257 7.80404 12.8593C8.16068 12.7573 8.57436 12.6039 8.93998 12.5819C9.70841 12.5357 10.6752 12.9783 11.2196 13.5113C13.1736 15.4249 12.8285 18.8245 9.64953 18.9844C9.37984 19.0113 8.78186 18.9954 8.48752 18.9948L6.28328 18.9889L4.12343 18.9898C3.60037 18.9914 3.02939 19.0125 2.51207 18.9474C-1.62004 18.4266 -0.139915 12.9684 3.24534 12.5816Z" fill={active ? "url(#wodeGrad)" : "#C8C8C8"} />
    <path d="M5.73051 3.8173C7.89064 3.53387 9.86951 5.06365 10.1456 7.23037C10.4216 9.39709 8.88988 11.3765 6.72808 11.6467C4.57557 11.9157 2.61172 10.388 2.33684 8.23059C2.06198 6.07318 3.57969 4.09948 5.73051 3.8173Z" fill={active ? "url(#wodeGrad)" : "#C8C8C8"} />
    <path d="M14.3852 0.00801389C14.5489 -0.0177457 14.6053 0.0211926 14.7535 0.0876616C14.9327 0.480657 15.0255 0.920847 15.1902 1.31134C15.4093 1.78097 15.9719 1.99408 16.4317 2.14682C16.5994 2.19096 16.9288 2.23112 16.9899 2.43636C17.0966 2.79516 16.3294 2.98422 16.1423 3.04024C15.4151 3.25791 15.1421 3.62646 14.9584 4.34159C14.9192 4.49426 14.8458 4.7461 14.7711 4.89779C14.7107 4.93449 14.6199 4.97569 14.5542 5.00782C14.0889 5.07988 14.119 4.42553 13.98 4.12596C13.8748 3.89914 13.7847 3.66429 13.6256 3.46523C13.2395 2.9821 12.4834 3.0698 12.059 2.66799C12.0028 2.61247 11.9921 2.50495 12.0048 2.42362C12.189 2.15078 13.1348 2.08081 13.5114 1.69377C13.8607 1.37435 13.9953 0.94939 14.1161 0.505473C14.1702 0.30648 14.2031 0.133937 14.3852 0.00801389Z" fill={active ? "url(#wodeGrad)" : "#C8C8C8"} />
    <path d="M12.0773 6.73953C13.4846 6.66246 14.6175 8.14529 14.2943 9.48712C14.1404 10.1469 13.7282 10.7169 13.1506 11.0686C12.7027 11.2947 12.0592 11.4217 11.5906 11.2005C11.3774 11.0999 11.2797 10.9791 11.1309 10.806C11.1625 10.7368 11.2035 10.664 11.2405 10.5971C11.7121 9.74306 12.0242 8.70199 11.9932 7.721C11.9838 7.42423 11.9243 7.11538 11.8802 6.81618C11.9392 6.75009 11.9745 6.76204 12.0773 6.73953Z" fill={active ? "url(#wodeGrad)" : "#C8C8C8"} />
    <path d="M13.7222 12.1142C14.0811 12.1531 14.2568 12.1663 14.5942 12.3112C15.7071 12.7895 16.2111 14.1963 15.6994 15.2858C15.4753 15.7631 15.0785 15.9329 14.6036 16.0965C14.3646 16.144 14.2281 16.1496 13.9825 16.16C13.9494 15.9002 13.9427 15.6233 13.8985 15.3608C13.7336 14.3816 13.254 13.1037 12.4258 12.5011C13.0058 12.3858 13.1792 12.3481 13.7222 12.1142 Z" fill={active ? "url(#wodeGrad)" : "#C8C8C8"} />
  </svg>
);

const AuthConnectionIllustration: React.FC = () => (
  <svg
    viewBox="0 0 220 92"
    role="img"
    aria-label="授权连接动画"
    className="mx-auto h-[86px] w-[210px] overflow-visible"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="authPurpleGrad" x1="140" y1="20" x2="188" y2="70" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9B5CFF" />
        <stop offset="100%" stopColor="#6E1BFF" />
      </linearGradient>
      <linearGradient id="authLineGrad" x1="82" y1="46" x2="138" y2="46" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F8A6B1" stopOpacity="0.1" />
        <stop offset="45%" stopColor="#E54555" stopOpacity="0.52" />
        <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.12" />
      </linearGradient>
      <filter id="authSoftShadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#E54555" floodOpacity="0.08" />
      </filter>
      <filter id="authVioletShadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#7C3AED" floodOpacity="0.08" />
      </filter>
    </defs>

    <g filter="url(#authSoftShadow)">
      <circle cx="56" cy="46" r="32" fill="#FFF0F2">
        <animate attributeName="r" values="31;34;31" dur="4.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="56" cy="46" r="24" fill="#FFF7F8" />
      <circle cx="56" cy="46" r="30.5" stroke="#FFE0E5" strokeWidth="1.2" opacity="0.9" />
      <g transform="translate(56 46)">
        <animateTransform
          attributeName="transform"
          type="scale"
          additive="sum"
          values="1;1.045;1"
          dur="4.2s"
          repeatCount="indefinite"
        />
        <g transform="matrix(0.43 0 0 0.43 -15.05 -13.33)">
          <path d="M58.9887 35.9811L44.2924 61.9997H5.52772C1.27939 61.9997 -1.37666 57.4071 0.747446 53.7331L4.72987 46.8454H35.9193C41.8013 46.845 44.3828 39.433 39.8422 35.6989C38.6477 34.7162 38.3345 33.0051 39.1166 31.6715L47.8724 16.7546L58.9887 35.9811Z" fill="#E60012" />
          <path d="M69.2523 53.7331C71.3765 57.4071 68.7214 61.9997 64.473 61.9997H50.1449C50.148 61.9943 50.1505 61.9885 50.1537 61.9831L62.1791 41.4987L69.2523 53.7331Z" fill="#E60012" />
          <path d="M30.2211 2.75553C32.3453 -0.918497 37.6555 -0.918525 39.7797 2.75553L44.7455 11.3454L31.8285 34.2135C30.9658 35.7408 31.1193 37.6383 32.2162 39.0075C32.9671 39.945 32.2973 41.3337 31.0951 41.3337H7.91639L30.2211 2.75553Z" fill="#E60012" />
        </g>
      </g>
    </g>

    <path
      d="M88 46H132"
      stroke="#D6D8DE"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeDasharray="1 8"
      opacity="0.75"
    />
    <path
      d="M88 46H132"
      stroke="url(#authLineGrad)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeDasharray="18 54"
      strokeDashoffset="72"
    >
      <animate attributeName="stroke-dashoffset" values="72;0;-72" dur="3.8s" repeatCount="indefinite" />
    </path>
    <circle cx="88" cy="46" r="2.6" fill="#FCA5B2">
      <animate attributeName="cx" values="88;132;88" dur="3.8s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;1;0" dur="3.8s" repeatCount="indefinite" />
      <animate attributeName="r" values="1.8;3.2;1.8" dur="3.8s" repeatCount="indefinite" />
    </circle>

    <g filter="url(#authVioletShadow)">
      <circle cx="164" cy="46" r="32" fill="#F5F3FF">
        <animate attributeName="r" values="32;30.5;32" dur="4.2s" begin="0.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="164" cy="46" r="24" fill="#FAF9FF" />
      <circle cx="164" cy="46" r="30.5" stroke="#E9E1FF" strokeWidth="1.2" opacity="0.9" />
      <g transform="translate(164 46)">
        <animateTransform
          attributeName="transform"
          type="rotate"
          additive="sum"
          values="0;8;0;-6;0"
          dur="5.2s"
          repeatCount="indefinite"
        />
        <path
          d="M0 -16C3.2 -6.8 6.8 -3.2 16 0C6.8 3.2 3.2 6.8 0 16C-3.2 6.8 -6.8 3.2 -16 0C-6.8 -3.2 -3.2 -6.8 0 -16Z"
          fill="url(#authPurpleGrad)"
        >
          <animate attributeName="opacity" values="0.88;1;0.88" dur="3.8s" repeatCount="indefinite" />
        </path>
        <path d="M0 -7C1.35 -3 3 -1.35 7 0C3 1.35 1.35 3 0 7C-1.35 3 -3 1.35 -7 0C-3 -1.35 -1.35 -3 0 -7Z" fill="white" fillOpacity="0.18" />
      </g>
    </g>

    <g opacity="0.9">
      <circle cx="31" cy="25" r="2.3" fill="#FFE5EA">
        <animate attributeName="opacity" values="0.25;0.9;0.25" dur="4.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="190" cy="24" r="2.1" fill="#EEE7FF">
        <animate attributeName="opacity" values="0.2;0.8;0.2" dur="4.8s" begin="0.4s" repeatCount="indefinite" />
      </circle>
      <circle cx="145" cy="69" r="1.7" fill="#E54555" opacity="0.2">
        <animate attributeName="opacity" values="0.1;0.45;0.1" dur="4.1s" begin="1s" repeatCount="indefinite" />
      </circle>
    </g>
  </svg>
);

const confettiColors = ['#E54555', '#FF8A00', '#FFD43B', '#25B971', '#3B82F6', '#8B5CF6', '#FF5DA2'];

const confettiParticles = Array.from({ length: 150 }, (_, index) => {
  const angle = (index * 137.5 * Math.PI) / 180;
  const distance = 160 + ((index * 37) % 230);
  const drift = ((index % 9) - 4) * 6;
  const endX = Math.cos(angle) * distance + drift;
  const endY = Math.sin(angle) * distance + ((index % 5) - 2) * 8;
  return {
    id: index,
    color: confettiColors[index % confettiColors.length],
    width: index % 5 === 0 ? 5 : 4 + (index % 4),
    height: index % 3 === 0 ? 12 : 7 + (index % 6),
    midX: endX * 0.5,
    midY: endY * 0.5,
    endX,
    endY,
    spin: (index % 2 === 0 ? 1 : -1) * (260 + (index * 23) % 720),
    delay: (index % 14) * 8,
    duration: 980 + (index % 6) * 40,
    shape: index % 6 === 0 ? 'dot' : index % 4 === 0 ? 'ribbon' : 'strip'
  };
});

const ConfettiBurst: React.FC = () => (
  <div className="confetti-burst-layer" aria-hidden="true">
    {confettiParticles.map((particle) => (
      <span
        key={particle.id}
        className={`confetti-piece confetti-piece-${particle.shape}`}
        style={{
          '--confetti-mid-x': `${particle.midX}px`,
          '--confetti-mid-y': `${particle.midY}px`,
          '--confetti-end-x': `${particle.endX}px`,
          '--confetti-end-y': `${particle.endY}px`,
          '--confetti-spin': `${particle.spin}deg`,
          '--confetti-delay': `${particle.delay}ms`,
          '--confetti-duration': `${particle.duration}ms`,
          '--confetti-width': `${particle.width}px`,
          '--confetti-height': `${particle.height}px`,
          backgroundColor: particle.color
        } as React.CSSProperties}
      />
    ))}
  </div>
);

const ProfileMenuIcon: React.FC<{ src: string; alt: string }> = ({ src, alt }) => (
  <img
    src={src}
    alt={alt}
    className="w-[45px] h-[45px] object-contain shrink-0 select-none"
    referrerPolicy="no-referrer"
  />
);

const isQrFinderCell = (row: number, col: number, top: number, left: number) => {
  const r = row - top;
  const c = col - left;
  if (r < 0 || c < 0 || r > 6 || c > 6) return false;
  return r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
};

const qrCells = Array.from({ length: 21 * 21 }, (_, index) => {
  const row = Math.floor(index / 21);
  const col = index % 21;
  if (isQrFinderCell(row, col, 0, 0) || isQrFinderCell(row, col, 0, 14) || isQrFinderCell(row, col, 14, 0)) {
    return true;
  }
  if ((row < 8 && col < 8) || (row < 8 && col > 12) || (row > 12 && col < 8)) {
    return false;
  }
  return ((row * 7 + col * 11 + row * col) % 9 < 4) || ((row + col * 2) % 13 === 0);
});

const CouponQrCode: React.FC = () => (
  <div className="grid grid-cols-[repeat(21,minmax(0,1fr))] w-[188px] h-[188px] bg-white [image-rendering:pixelated]">
    {qrCells.map((isDark, index) => (
      <div key={index} className={isDark ? 'bg-black' : 'bg-white'} />
    ))}
  </div>
);

type BenefitPackageName = '权益包一' | '权益包二' | '权益包三';

const benefitPackageConfigs: Record<BenefitPackageName, {
  tag: string;
  fixedBenefits: string[];
  optionalBenefits: string[];
  optionalLimit: number;
  defaultOptionalSelection: number[];
}> = {
  '权益包一': {
    tag: '赛事观演',
    fixedBenefits: [
      '建国宾馆特价房498元/晚',
      '申迪度假区一日游299元/人',
      '上海之巅观光早鸟票60元优惠',
      '上海之礼商店9折'
    ],
    optionalBenefits: [
      'i百联线上购物300减20',
      '百联线下门店200减10',
      '连锁超市便利店满58减6'
    ],
    optionalLimit: 2,
    defaultOptionalSelection: [1]
  },
  '权益包二': {
    tag: '亲子出行',
    fixedBenefits: [
      '上海体育博物馆亲子导览免预约',
      '浦东机场快线接驳券1张',
      '迪士尼小镇餐饮95折',
      '儿童运动装备满300减30'
    ],
    optionalBenefits: [
      '亲子乐园门票第二张半价',
      '家庭摄影套餐立减80',
      '儿童餐饮套餐满128减20'
    ],
    optionalLimit: 2,
    defaultOptionalSelection: [0]
  },
  '权益包三': {
    tag: '城市生活',
    fixedBenefits: [
      '久事美术馆双人参观权益',
      '城市咖啡精选门店买一赠一',
      '上海商圈停车2小时优惠',
      '文旅伴手礼专享85折'
    ],
    optionalBenefits: [
      '精品酒店下午茶满300减50',
      '演艺票务满200减25',
      '运动康复体验课立减60'
    ],
    optionalLimit: 2,
    defaultOptionalSelection: [2]
  }
};

interface PaidSuccessViewProps {
  nav?: {
    push: (component: any, props: any) => void;
    pop: () => void;
    reset: () => void;
  };
  event: TicketEvent;
  bookingDetails: {
    sessionLabel: string;
    tierName: string;
    tierPrice: number;
    quantity: number;
    totalPrice: number;
  };
  onViewTickets: () => void;
  onViewProfile?: () => void;
  setStatusBarTheme?: (theme: { bg: string; isDark: boolean }) => void;
}

export const PaidSuccessView: React.FC<PaidSuccessViewProps> = ({
  nav,
  event,
  bookingDetails,
  onViewTickets,
  onViewProfile,
  setStatusBarTheme
}) => {
  const [showBenefitModal, setShowBenefitModal] = useState(false);
  const [benefitClaimed, setBenefitClaimed] = useState(false);
  const [pendingBenefitClaim, setPendingBenefitClaim] = useState(false);
  const [showCSModal, setShowCSModal] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'huodong' | 'quanbao' | 'wode'>('huodong');

  // Stage state for SMS authorization flow
  const [stage, setStage] = useState<'details' | 'authorize' | 'benefits'>('details');
  const [smsCode, setSmsCode] = useState('');
  const [isSmsInputActive, setIsSmsInputActive] = useState(false);
  const smsInputRef = useRef<HTMLInputElement>(null);
  const activityScrollRef = useRef<HTMLDivElement>(null);

  const [timer, setTimer] = useState(26);
  const [isVerifying, setIsVerifying] = useState(false);
  const [localToast, setLocalToast] = useState<string | null>(null);
  const [isAgreed, setIsAgreed] = useState(true);

  // Live selections on the claim benefits screen
  const [selectedOptions, setSelectedOptions] = useState<number[]>([1]); // Index 1 is selected by default
  const [selectedBenefitPackage, setSelectedBenefitPackage] = useState<BenefitPackageName>('权益包一');
  const [showFixedBenefitDetailModal, setShowFixedBenefitDetailModal] = useState(false);
  const [showClaimSuccessModal, setShowClaimSuccessModal] = useState(false);

  // Coupon Package Tab specific states
  const [activeFilterTab, setActiveFilterTab] = useState<'usable' | 'soon' | 'used' | 'expired'>('usable');
  const [activeCategories, setActiveCategories] = useState<Array<'wenlv' | 'shenghuo' | 'yule'>>(['shenghuo']);
  const [couponSearchKeyword, setCouponSearchKeyword] = useState('');
  const [activeCouponVoucher, setActiveCouponVoucher] = useState<{ merchantName: string; couponName: string; code: string } | null>(null);
  const [showBailianOpenModal, setShowBailianOpenModal] = useState(false);
  const [showBailianLogin, setShowBailianLogin] = useState(false);
  const [showBailianHome, setShowBailianHome] = useState(false);
  const [showBailianGrantModal, setShowBailianGrantModal] = useState(false);
  const [profileModalType, setProfileModalType] = useState<'identity' | 'dataroots' | 'benefits' | 'agreement' | 'authorizations' | null>(null);

  useEffect(() => {
    setIsSmsInputActive(false);
    if (stage === 'authorize') {
      setSmsCode('');
    }
  }, [stage]);

  // Update status bar dynamically in real-time matching iOS viewport behavior
  useEffect(() => {
    if (!setStatusBarTheme) return;

    // Check if any popup dialog modal is open, which dims the background
    if (showBenefitModal) {
      // Background is dimmed with black/65 opacity over the current active view color
      if (stage === 'details') {
        setStatusBarTheme({ bg: '#50181D', isDark: true });
      } else if (stage === 'benefits' && activeSubTab === 'huodong') {
        setStatusBarTheme({ bg: '#0A0A0A', isDark: true });
      } else if (stage === 'benefits' && activeSubTab === 'quanbao') {
        setStatusBarTheme({ bg: '#595959', isDark: true });
      } else if (stage === 'benefits' && activeSubTab === 'wode') {
        setStatusBarTheme({ bg: '#52121B', isDark: true });
      } else {
        setStatusBarTheme({ bg: '#50181D', isDark: true });
      }
      return;
    }

    if (showCSModal) {
      // Customer Service sub-page (full-screen white)
      setStatusBarTheme({ bg: '#FFFFFF', isDark: false });
      return;
    }

    if (showBailianOpenModal) {
      setStatusBarTheme({ bg: '#808080', isDark: true });
      return;
    }

    if (showBailianLogin) {
      setStatusBarTheme({ bg: '#FFFFFF', isDark: false });
      return;
    }

    if (showBailianHome) {
      if (showBailianGrantModal) {
        setStatusBarTheme({ bg: '#808080', isDark: true });
      } else {
        setStatusBarTheme({ bg: '#FFFFFF', isDark: false });
      }
      return;
    }

    if (activeCouponVoucher) {
      setStatusBarTheme({ bg: '#EC3450', isDark: true });
      return;
    }

    if (showClaimSuccessModal || showFixedBenefitDetailModal) {
      // Claim success dims white page with black/60
      setStatusBarTheme({ bg: '#666666', isDark: true });
      return;
    }

    if (profileModalType) {
      // Profile sub-pages (full-screen white)
      setStatusBarTheme({ bg: '#FFFFFF', isDark: false });
      return;
    }

    if (stage === 'authorize') {
      setStatusBarTheme({ bg: '#FFFFFF', isDark: false });
    } else if (stage === 'benefits') {
      if (activeSubTab === 'huodong') {
        // Football banner active: stadium gradient matching background
        setStatusBarTheme({ 
          bg: 'linear-gradient(to right, #004fc4 0%, #00359b 45%, #064fcf 70%, #a8ecff 100%)', 
          isDark: true 
        });
      } else if (activeSubTab === 'quanbao') {
        // Coupons active: elegant pure white
        setStatusBarTheme({ bg: '#FFFFFF', isDark: false });
      } else if (activeSubTab === 'wode') {
        // User profile active: elegant linear gradient top starts with red #EC3450
        setStatusBarTheme({ bg: '#EC3450', isDark: true });
      }
    } else {
      // stage === 'details' (Solid crimson order details header block)
      setStatusBarTheme({ bg: '#E54555', isDark: true });
    }
  }, [stage, activeSubTab, showBenefitModal, showCSModal, activeCouponVoucher, showBailianOpenModal, showBailianLogin, showBailianHome, showBailianGrantModal, showClaimSuccessModal, showFixedBenefitDetailModal, profileModalType, setStatusBarTheme]);

  // Timer countdown
  useEffect(() => {
    if (stage !== 'authorize') return;
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [stage, timer]);

  // Handle successful SMS code entry
  useEffect(() => {
    if (smsCode.length === 6) {
      if (!isAgreed) {
        setLocalToast('⚠️ 请先阅读并同意相关用户及授权协议');
        setTimeout(() => setLocalToast(null), 2500);
        setSmsCode(prev => prev.slice(0, 5));
        return;
      }
      setIsVerifying(true);
      const delay = setTimeout(() => {
        setIsVerifying(false);
        setStage('benefits');
        setSmsCode('');
        if (pendingBenefitClaim) {
          setPendingBenefitClaim(false);
          setBenefitClaimed(true);
          setShowClaimSuccessModal(true);
        } else {
          setLocalToast('🎉 授权并登录成功！');
          setTimeout(() => setLocalToast(null), 2500);
        }
      }, 1000);
      return () => clearTimeout(delay);
    }
  }, [smsCode, isAgreed, pendingBenefitClaim]);

  // Trigger modal "resend countdown" reset
  const handleResend = () => {
    setTimer(60);
    setLocalToast('验证码短信已重新发送');
    setTimeout(() => setLocalToast(null), 2000);
  };

  const activateSmsInput = () => {
    if (isVerifying) return;
    setIsSmsInputActive(true);
    window.setTimeout(() => smsInputRef.current?.focus(), 80);
  };

  // Helper to handle manual keystrokes from simulated keyboard
  const handleKeyClick = (key: string) => {
    if (isVerifying) return;
    setIsSmsInputActive(true);
    if (key === 'delete') {
      setSmsCode(prev => prev.slice(0, -1));
    } else if (key === '+ * #') {
      // Do nothing or toggle
    } else {
      setSmsCode(prev => {
        if (prev.length < 6) return prev + key;
        return prev;
      });
    }
  };

  // Keyboard layout digits matching standard iOS dialer
  const keyboardKeys = [
    { num: '1', sub: '' },
    { num: '2', sub: 'ABC' },
    { num: '3', sub: 'DEF' },
    { num: '4', sub: 'GHI' },
    { num: '5', sub: 'JKL' },
    { num: '6', sub: 'MNO' },
    { num: '7', sub: 'PQRS' },
    { num: '8', sub: 'TUV' },
    { num: '9', sub: 'WXYZ' },
    { num: '+ * #', sub: '' },
    { num: '0', sub: '' },
    { num: 'delete', sub: '' },
  ];

  // Fallbacks
  const displayAddress = event.address || '上海市嘉定区伊宁路2000号';
  const displayLocation = event.location || '上海国际赛车场';
  const displayServices = event.services || ['电子票', '实名制观演', '条件退', '可选座'];

  // Random generate seat numbers for visual aesthetics as shown in the screenshot ("看台 2号看台 10排/Rov")
  const seatDescription = `R${Math.floor(1 + Math.random() * 4)}排 ${Math.floor(1 + Math.random() * 20)}座 (优先连坐配票已锁定)`;
  const selectedPackageConfig = benefitPackageConfigs[selectedBenefitPackage];

  const handleBenefitPackageChange = (packageName: BenefitPackageName) => {
    setSelectedBenefitPackage(packageName);
    setSelectedOptions(benefitPackageConfigs[packageName].defaultOptionalSelection);
  };

  const returnToActivityTop = () => {
    setShowClaimSuccessModal(false);
    setStage('benefits');
    setActiveSubTab('huodong');
    window.requestAnimationFrame(() => {
      activityScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  const toggleCouponCategory = (category: 'wenlv' | 'shenghuo' | 'yule') => {
    setActiveCategories(prev => (
      prev.includes(category)
        ? prev.filter(item => item !== category)
        : [...prev, category]
    ));
  };

  const toggleSelectable = (idx: number) => {
    if (selectedOptions.includes(idx)) {
      // Allow unselecting at any time
      setSelectedOptions(prev => prev.filter(i => i !== idx));
    } else {
      // Check if already selected the package-specific limit
      if (selectedOptions.length >= selectedPackageConfig.optionalLimit) {
        setLocalToast(`⚠️ ${selectedBenefitPackage}自选权益最多只能选择${selectedPackageConfig.optionalLimit}项`);
        setTimeout(() => setLocalToast(null), 2500);
        return;
      }
      setSelectedOptions(prev => [...prev, idx]);
    }
  };

  const renderBenefitAuthModal = () => showBenefitModal ? (
    <div className="absolute inset-0 bg-black/65 z-50 flex items-center justify-center p-5 backdrop-blur-xs transition-opacity duration-300">
      <div className="bg-white rounded-3xl w-full max-w-[285px] p-6 text-center space-y-4 shadow-2xl relative animate-scaleUp">
        
        <button 
          onClick={() => {
            setShowBenefitModal(false);
            setPendingBenefitClaim(false);
          }}
          className="absolute top-4 right-4 w-6 h-6 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-500 flex items-center justify-center transition-all cursor-pointer active:scale-90"
          title="关闭"
        >
          <X size={11} />
        </button>

        <AuthConnectionIllustration />

        <div className="space-y-1.5 pt-1.5">
          <h4 className="font-extrabold text-[15px] text-neutral-900 tracking-wide">授权登录Cbest</h4>
          <p className="text-[11.5px] text-neutral-500 font-semibold leading-relaxed px-2">
            需要先授权登录才能领取权益
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => {
              setShowBenefitModal(false);
              setPendingBenefitClaim(false);
            }}
            className="w-full py-2.5 bg-neutral-100 hover:bg-neutral-205 text-neutral-600 text-[11px] font-black rounded-xl active:scale-95 transition-all cursor-pointer border border-neutral-200/40"
          >
            取消
          </button>
          <button
            onClick={() => {
              setStage('authorize');
              setShowBenefitModal(false);
            }}
            className="w-full py-2.5 bg-[#E54555] hover:bg-[#d03d4c] text-white text-[11px] font-black tracking-wide rounded-xl active:scale-95 transition-all cursor-pointer shadow-md shadow-rose-500/10"
          >
            去授权
          </button>
        </div>

      </div>
    </div>
  ) : null;

  const renderBailianOpenModal = () => showBailianOpenModal ? (
    <div className="absolute inset-0 z-70 flex items-center justify-center bg-black/35 px-8 backdrop-blur-[1px] animate-fadeIn">
      <div className="w-full max-w-[282px] overflow-hidden rounded-[18px] bg-white shadow-[0_18px_46px_rgba(15,23,42,0.18)] border border-neutral-200/80 text-center">
        <div className="px-5 py-8">
          <p className="text-[16px] font-medium text-[#111827] tracking-wide">
            即将打开 “i百联” 小程序
          </p>
        </div>
        <div className="grid grid-cols-2 border-t border-neutral-200">
          <button
            type="button"
            onClick={() => setShowBailianOpenModal(false)}
            className="h-[50px] border-r border-neutral-200 text-[16px] font-medium text-[#111827] active:bg-neutral-100 transition-colors cursor-pointer"
          >
            取消
          </button>
          <button
            type="button"
            onClick={() => {
              setShowBailianOpenModal(false);
              setShowBailianLogin(true);
            }}
            className="h-[50px] text-[16px] font-medium text-[#007AFF] active:bg-blue-50 transition-colors cursor-pointer"
          >
            允许
          </button>
        </div>
      </div>
    </div>
  ) : null;

  const renderBailianLogo = () => (
    <div className="relative w-[78px] h-[78px] rounded-full bg-white shadow-[0_12px_28px_rgba(15,23,42,0.12)] flex items-center justify-center">
      <img src={imlPng} alt="i百联" className="w-[48px] h-[48px] object-contain select-none" />
    </div>
  );

  const renderBailianLoginPage = () => showBailianLogin ? (
    <div className="absolute inset-0 z-80 flex flex-col overflow-hidden bg-white text-left font-sans select-none">
      <div className="absolute left-[-68px] top-[80px] w-[132px] h-[132px] rounded-full bg-gradient-to-br from-[#FFE7EB] to-transparent opacity-80" />
      <div className="absolute right-[-58px] top-[98px] w-[126px] h-[126px] rounded-full bg-gradient-to-bl from-[#FFE7EB] to-transparent opacity-80" />
      <div className="absolute left-[-36px] top-[308px] w-[72px] h-[72px] rounded-full bg-gradient-to-br from-[#FFE7EB] to-transparent opacity-70" />
      <div className="absolute right-[-26px] top-[334px] w-[84px] h-[34px] rounded-full bg-[#FFE8EC]/80 rotate-45" />
      <div className="absolute left-[56px] top-[128px] w-6 h-6 rounded-full bg-[#FFC8D5]/80 blur-[1px]" />
      <div className="absolute right-[63px] top-[188px] w-4 h-4 rounded-full bg-[#FF95AD]/90" />
      <div className="absolute left-[30px] top-[228px] w-2.5 h-2.5 rounded-full bg-[#FFC2CF]" />

      <PageTitleHeader
        title="登录"
        onBack={() => setShowBailianLogin(false)}
        sticky={false}
        border={false}
        className="relative z-10"
      />

      <div className="relative z-10 flex-1 px-8 pt-20">
        <div className="flex flex-col items-center">
          {renderBailianLogo()}
          <h1 className="mt-5 text-[24px] font-semibold text-[#4A4A4A] tracking-wide">i百联</h1>
        </div>

        <div className="mt-24 space-y-5">
          <button
            type="button"
            onClick={() => {
              setShowBailianLogin(false);
              setShowBailianHome(true);
              setShowBailianGrantModal(true);
            }}
            className="w-full h-[48px] rounded-[4px] bg-[#28C66F] text-white text-[17px] font-semibold tracking-wide shadow-[0_5px_12px_rgba(40,198,111,0.14)] active:scale-[0.99] transition-all cursor-pointer"
          >
            手机号快捷登录
          </button>
          <button
            type="button"
            onClick={() => {
              setLocalToast('请使用手机号快捷登录继续');
              setTimeout(() => setLocalToast(null), 2500);
            }}
            className="w-full h-[48px] rounded-[4px] border border-neutral-200 bg-[#F0F0F0] text-[#8A8A8A] text-[17px] font-semibold tracking-wide active:scale-[0.99] transition-all cursor-pointer"
          >
            其他手机号码登录
          </button>
          <p className="text-center text-[13px] font-medium text-neutral-300">
            未注册的手机号码验证后自动创建百联通账号
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center gap-2 pb-8 text-[11px] font-medium text-neutral-500">
        <span className="w-[18px] h-[18px] rounded-[3px] bg-[#28C66F] flex items-center justify-center text-white">
          <Check size={12} className="stroke-[2.6]" />
        </span>
        <span>我已阅读并同意百联用户注册协议、百联隐私政策</span>
      </div>
    </div>
  ) : null;

  const renderBailianHomePage = () => showBailianHome ? (
    <div className="absolute inset-0 z-80 overflow-hidden bg-white select-none">
      <img
        src={ibailianHomePng}
        alt="i百联首页"
        className="block w-full h-full object-cover object-top"
        draggable={false}
      />
      <button
        type="button"
        onClick={() => {
          setShowBailianHome(false);
          setShowBailianLogin(false);
          setShowBailianOpenModal(false);
          setShowBailianGrantModal(false);
        }}
        aria-label="返回券包"
        className="absolute top-[52px] left-3 w-9 h-9 rounded-full bg-black/35 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-all cursor-pointer"
      >
        <ChevronLeft size={22} className="stroke-[2.2]" />
      </button>

      {showBailianGrantModal && (
        <div className="absolute inset-0 z-90 flex items-center justify-center bg-black/45 px-6 animate-fadeIn">
          <div className="relative w-full max-w-[332px] rounded-[22px] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)] overflow-hidden">
            <button
              type="button"
              onClick={() => setShowBailianGrantModal(false)}
              aria-label="关闭"
              className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center text-neutral-500 active:scale-95 transition-all cursor-pointer"
            >
              <X size={18} className="stroke-[2.2]" />
            </button>

            <div className="pt-6 pb-5 px-6 text-center">
              <h3 className="text-[17px] font-semibold text-neutral-900 tracking-wide">权益已发放到您的券包</h3>
            </div>

            <div className="px-5 pb-5 space-y-3">
              {[
                { title: '经典果饮免费兑换', issuer: '久事体育通过Cbest发放' },
                { title: 'I百联100元代金券', issuer: 'I百联通过Cbest发放' },
                { title: '免费健身卡 10次', issuer: '久事体育通过Cbest发放' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-[14px] bg-[#FFF5F5] px-3 py-3"
                >
                  <span className="shrink-0 px-2 py-2 rounded-[8px] bg-[#FFE4D9] text-[11px] font-semibold text-[#E5644A] tracking-wide leading-tight text-center w-[44px]">
                    免费<br />兑换
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-semibold text-neutral-900 truncate">{item.title}</p>
                    <p className="text-[11px] font-medium text-[#E54555] mt-0.5">后天23:59过期</p>
                    <p className="text-[11px] font-medium text-neutral-400 mt-0.5 truncate">{item.issuer}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-5 pb-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowBailianGrantModal(false)}
                className="flex-1 h-[42px] rounded-full bg-[#F0F0F0] text-[15px] font-semibold text-neutral-700 active:scale-[0.98] transition-all cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => setShowBailianGrantModal(false)}
                className="flex-1 h-[42px] rounded-full bg-[#E54555] text-[15px] font-semibold text-white shadow-[0_5px_12px_rgba(229,69,85,0.18)] active:scale-[0.98] transition-all cursor-pointer"
              >
                去使用
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  ) : null;

  const legacyCouponVoucherFlowEnabled = Boolean(false);

  if (stage === 'benefits') {
    // Legacy "权益核销码" page is disabled. Coupon actions now request opening the i百联 mini program.
    if (legacyCouponVoucherFlowEnabled && activeCouponVoucher) {
      const couponDisplayCode = activeCouponVoucher.code.startsWith('CBEST') ? '4A2E-9FR5-03JE' : activeCouponVoucher.code;

      return (
        <div className="absolute inset-0 bg-white z-70 flex flex-col h-full w-full overflow-hidden text-left font-sans select-none">
          <div
            className="absolute inset-x-0 top-0 pointer-events-none z-0"
            style={{
              height: '640px',
              background: 'linear-gradient(180deg, #EC3450 0%, #FF9083 52.1%, rgba(244, 247, 247, 0.0001) 88.64%)'
            }}
          />

          <PageTitleHeader
            title="权益核销"
            onBack={() => setActiveCouponVoucher(null)}
            tone="dark"
            sticky={false}
            border={false}
            className="relative z-10 pb-10"
          />

          <div className="flex-1 overflow-y-auto scrollbar-none px-3 pb-10 -mt-8 space-y-4 relative z-20">
            <section className="bg-white rounded-xl px-4 pt-4 pb-5 shadow-[0_6px_18px_rgba(15,23,42,0.03)] border border-neutral-100/70">
              <div className="mb-4 flex items-center gap-2">
                <img src={quanyihexiaoSvg} alt="权益核销码" className="w-[18px] h-[18px] shrink-0" />
                <h2 className="text-[14px] font-medium text-[#1F2430] leading-none">权益核销码</h2>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-full h-px bg-neutral-200/70 mb-4" />
                <p className="text-[13px] text-neutral-500 font-medium mb-3">请向商家出示以下二维码</p>
                <div className="mt-2 mb-4">
                  <CouponQrCode />
                </div>
                <p className="text-[13px] text-neutral-400 font-medium mb-4">线下扫码核销</p>
                <div className="w-[240px] h-[43px] rounded-lg border border-neutral-200 bg-white flex items-center justify-center shadow-[inset_0_1px_1px_rgba(15,23,42,0.02)]">
                  <span className="text-[18px] font-black tracking-wide bg-gradient-to-r from-[#FF8A55] via-[#D24CFF] to-[#3B82F6] bg-clip-text text-transparent">
                    {couponDisplayCode}
                  </span>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-xl px-4 py-4 shadow-[0_6px_18px_rgba(15,23,42,0.03)] border border-neutral-100/80 space-y-5">
              <h2 className="text-[17px] font-black text-[#1F2430] leading-none">使用说明</h2>

              <div className="space-y-3 text-[16px] text-[#1F2430] leading-relaxed">
                <div>
                  <h3 className="font-medium mb-1">权益服务</h3>
                  <p className="text-neutral-500 text-[15px]">·{activeCouponVoucher.couponName}</p>
                </div>

                <div>
                  <h3 className="font-medium mb-1">服务方及联系方式</h3>
                  <p className="text-neutral-500 text-[15px]">·百联集团(百联)，客服热线400-900-8800(服务时间09:00-21:00)</p>
                </div>

                <div>
                  <h3 className="font-medium mb-1">发放时间</h3>
                  <p className="text-neutral-500 text-[15px]">·2026/07/01 09:00</p>
                </div>

                <div>
                  <h3 className="font-medium mb-1">到期时间</h3>
                  <p className="text-neutral-500 text-[15px]">·2026/07/31 23:59</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      );
    }

    return (
      <div className="absolute inset-0 bg-[#FBECEC] z-55 flex flex-col h-full w-full overflow-hidden text-left font-sans select-none pb-0">
        {/* Local Toast inside benefits stage */}
        {localToast && (
          <div className="fixed top-[72px] left-1/2 -translate-x-1/2 z-[95] bg-neutral-900/95 backdrop-blur-md text-white border border-neutral-800 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-scaleUp">
            <div className="w-5 h-5 rounded-full bg-white text-rose-500 flex items-center justify-center shrink-0">
              <Sparkles size={11} className="stroke-[3px]" />
            </div>
            <span>{localToast}</span>
          </div>
        )}

        {/* Dynamic sub-tab context switcher */}
        {activeSubTab === 'huodong' ? (
          <>
            {/* Back button (fixed — does NOT scroll with content) */}
            <button
              type="button"
              onClick={() => {
                nav?.reset?.();
              }}
              className="absolute top-[52px] left-4 w-9 h-9 rounded-full bg-black/25 backdrop-blur-md hover:bg-black/40 flex items-center justify-center text-white transition-all cursor-pointer active:scale-95 z-40"
              title="返回"
            >
              <ChevronLeft size={22} className="stroke-[2]" />
            </button>

          <div ref={activityScrollRef} className="flex-1 overflow-y-auto scrollbar-none flex flex-col">
            {/* Header background with football stadium banner */}
            <div className="relative w-full h-[390px] shrink-0 overflow-hidden bg-neutral-900 flex flex-col justify-end">
              <img
                src={huodongBannerPng}
                alt="观赛专属福利"
                className="absolute inset-0 w-full h-full object-cover object-top opacity-100"
              />

              {/* Semi-translucent gradient on banner */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Benefits selection container with negative margin overlap */}
            <div className="px-4.5 -mt-4 pb-32 space-y-4 relative z-20 flex-1">
            
              {/* Main Container Card */}
              <div className="bg-white rounded-3xl px-5 pt-4 pb-5 shadow-[0_4px_24px_rgba(229,69,85,0.06)] border border-rose-100/40 space-y-5 text-left">
                
                {/* Action Duration Header */}
                <div className="text-center pb-4 border-b border-rose-100/60 flex flex-col items-center">
                  <span className="text-[15px] font-extrabold text-neutral-805 tracking-wide">
                    领取时间 2026年7月1日–7月31日
                  </span>
                </div>

                {/* User benefit package selector */}
                <div className="space-y-3" style={{ marginTop: 4 }}>
                  <div className="grid grid-cols-3 gap-2 pt-2 overflow-visible">
                    {(['权益包一', '权益包二', '权益包三'] as const).map((packageName) => {
                      const isSelected = selectedBenefitPackage === packageName;
                      const packageConfig = benefitPackageConfigs[packageName];
                      return (
                        <button
                          key={packageName}
                          type="button"
                          onClick={() => handleBenefitPackageChange(packageName)}
                          className={`relative h-[50px] rounded-2xl border-[1.5px] text-[12px] font-black transition-all active:scale-[0.98] flex flex-col items-center justify-center gap-0.5 overflow-visible ${
                            isSelected
                              ? 'border-[#E54555] bg-[#E54555] text-white shadow-xs shadow-rose-500/20'
                              : 'border-neutral-200/80 bg-white text-neutral-600 hover:border-neutral-300'
                          }`}
                        >
                          {isSelected && (
                            <img
                              src={baoPng}
                              alt=""
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-[14px] left-1/2 h-[22px] w-[32px] -translate-x-1/2 object-contain select-none"
                            />
                          )}
                          <span className={isSelected ? 'text-white' : ''}>{packageName}</span>
                          <span className={`text-[8px] font-extrabold ${isSelected ? 'text-white' : 'text-neutral-400'}`}>
                            {packageConfig.tag}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* List 1: 固定权益4项 */}
                <div className="space-y-3">
                  <h3 className="text-[13.5px] font-black text-neutral-800 flex items-center gap-1.5">
                    <span className="w-[3px] h-[13px] bg-[#E54555] rounded-full" />
                    固定权益{selectedPackageConfig.fixedBenefits.length}项
                  </h3>
                  
                  <div className="space-y-2.5 pl-1">
                    {selectedPackageConfig.fixedBenefits.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-[12.5px] text-neutral-700 font-semibold py-0.5">
                        <span className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-neutral-300" />
                          {item}
                        </span>
                        <button 
                          type="button"
                          onClick={() => setShowFixedBenefitDetailModal(true)}
                          className="text-neutral-400 hover:text-neutral-600 transition-colors cursor-pointer"
                        >
                          <HelpCircle size={14} className="stroke-[1.6]" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Separator line */}
                <div className="w-full h-[0.5px] bg-neutral-100" />

                {/* List 2: 自选权益3选2 */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-[13.5px] font-black text-neutral-800 flex items-center gap-1.5">
                      <span className="w-[3px] h-[13px] bg-[#E54555] rounded-full" />
                      自选权益{selectedPackageConfig.optionalBenefits.length}选{selectedPackageConfig.optionalLimit}
                    </h3>
                    <span className="text-[10px] bg-rose-50 text-[#E54555] font-black px-2 py-0.5 rounded-full select-none">
                      已选 {selectedOptions.length}/{selectedPackageConfig.optionalLimit} 项
                    </span>
                  </div>

                  {/* Selectable grid block container */}
                  <div className="space-y-2.5 pl-1">
                    {selectedPackageConfig.optionalBenefits.map((itemText, idx) => {
                      const isSelected = selectedOptions.includes(idx);
                      return (
                        <div 
                          key={idx}
                          onClick={() => toggleSelectable(idx)}
                          className={`flex items-center justify-between border-[1.5px] rounded-2xl p-3.5 transition-all duration-150 cursor-pointer select-none active:scale-[0.99] ${
                            isSelected 
                              ? 'border-[#E54555] bg-[#FFF2F3] shadow-xs' 
                              : 'border-neutral-200/80 bg-white hover:border-neutral-300'
                          }`}
                        >
                          <div className="flex items-center gap-2 text-[12.5px] text-neutral-850 font-bold">
                            <span>{itemText}</span>
                            <button 
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setLocalToast(`⭐ ${itemText}：${selectedBenefitPackage}自选权益，领取后发放到卡包中使用`);
                                setTimeout(() => setLocalToast(null), 2500);
                              }}
                              className="text-neutral-400 hover:text-neutral-600 transition-colors"
                            >
                              <HelpCircle size={14} className="stroke-[1.6]" />
                            </button>
                          </div>

                          {/* Checkbox representation with matching pixel quality */}
                          <div className="shrink-0">
                            {isSelected ? (
                              <div className="w-5 h-5 rounded-full bg-[#E54555] flex items-center justify-center text-white scale-100 transition-all shadow-xs">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="w-[10px] h-[10px]">
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                              </div>
                            ) : (
                              <div className="w-5 h-5 rounded-full border-[1.5px] border-neutral-300 bg-white transition-all" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* "一键领取" red trigger button */}
              <div>
                <button
                  type="button"
                  onClick={() => {
                    if (selectedOptions.length === 0) {
                      setLocalToast('⚠️ 请至少勾选1项自选权益进行领取');
                      setTimeout(() => setLocalToast(null), 2500);
                      return;
                    }
                    setPendingBenefitClaim(true);
                    setShowBenefitModal(true);
                  }}
                  className="w-full py-4 rounded-2xl bg-[#E54555] hover:bg-[#d03d4c] active:scale-97 transition-all text-white text-[15px] font-black tracking-widest text-center shadow-lg shadow-rose-500/10 cursor-pointer"
                >
                  一键领取
                </button>
              </div>

              {/* Activity rules module at the bottom */}
              <div className="bg-white rounded-3xl p-5 shadow-xs border border-rose-100/30 text-neutral-500 text-[11px] leading-relaxed space-y-3.5">
                <div className="text-center font-bold text-neutral-700 tracking-wider flex items-center justify-center gap-2">
                  <span className="w-6 h-[0.5px] border-t border-dashed border-neutral-300" />
                  <span>活动规则</span>
                  <span className="w-6 h-[0.5px] border-t border-dashed border-neutral-300" />
                </div>

                <div className="space-y-3 text-left">
                  <div>
                    <p className="font-extrabold text-neutral-700">一、活动时间</p>
                    <p className="font-medium text-neutral-400 mt-0.5">2026年7月1日00:00至7月31日23:59</p>
                  </div>

                  <div className="space-y-1">
                    <p className="font-extrabold text-neutral-700">二、规则说明</p>
                    <p className="font-medium pl-1 text-[10.5px]">1. 活动期间每位用户限领1次，权益数量有限，先到先得。</p>
                    <p className="font-medium pl-1 text-[10.5px]">2. 优惠券将自动发放至您的卡包，需在2026年7月31日前使用。</p>
                    <p className="font-medium pl-1 text-[10.5px]">3. 赛事巴士权益需提前48小时预约，仅限指定线路。</p>
                    <p className="font-medium pl-1 text-[10.5px]">4. 在法律允许范围内，本活动最终解释权归主办方所有。</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
          </>
        ) : activeSubTab === 'quanbao' ? (
          <div className="flex-1 overflow-y-auto scrollbar-none flex flex-col bg-[#FAF7F7] relative">
            {/* Header representing User Coupon package view */}
            <PageTitleHeader title="我的券包" showBack={false} className="z-10" />

            {/* 1. Dynamic active Search bar */}
            <div className="bg-white px-4 pt-1.5 pb-2 shrink-0 flex items-center">
              <div className="relative flex-1">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                <input 
                  type="text" 
                  value={couponSearchKeyword}
                  onChange={(e) => setCouponSearchKeyword(e.target.value)}
                  placeholder="搜索权益或门店" 
                  className="w-full pl-9.5 pr-8 py-2 bg-[#F3F4F6] text-[12px] font-bold rounded-full placeholder-neutral-400 text-neutral-700 outline-none border border-transparent focus:border-rose-200 focus:bg-white transition-all duration-200"
                />
                {couponSearchKeyword && (
                  <button 
                    type="button" 
                    onClick={() => setCouponSearchKeyword('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors cursor-pointer"
                  >
                    <X size={14} className="stroke-[2.5]" />
                  </button>
                )}
              </div>
            </div>

            {/* 2. Horizontal status filtering tabs with gradient active indicator line under active selection */}
            <div className="bg-white border-b border-neutral-100 px-4 py-2 flex items-center justify-around text-[14px] shrink-0 select-none">
              {[
                { key: 'usable', label: '全部可用' },
                { key: 'soon', label: '即将过期' },
                { key: 'used', label: '已使用' },
                { key: 'expired', label: '已过期' }
              ].map((tab) => {
                const isActive = activeFilterTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setActiveFilterTab(tab.key as any);
                    }}
                    className={`relative pb-2 px-1 transition-all duration-200 cursor-pointer ${
                      isActive ? 'text-[#EF549F] font-black scale-102' : 'text-neutral-400 font-medium hover:text-neutral-700'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {isActive && (
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] w-5 rounded-full bg-gradient-to-r from-[#FFB3C6]/85 via-[#D8AEFF]/80 to-[#9DD9FF]/85" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* 3. Horizontal category selection row with multi-select filters */}
            <div className="bg-white py-3 px-4 flex gap-2.5 shrink-0 overflow-x-auto scrollbar-none select-none">
              {[
                { key: 'wenlv', label: '文旅类' },
                { key: 'shenghuo', label: '生活类' },
                { key: 'yule', label: '娱乐类' }
              ].map((cat) => {
                const isActive = activeCategories.includes(cat.key as 'wenlv' | 'shenghuo' | 'yule');
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => {
                      toggleCouponCategory(cat.key as 'wenlv' | 'shenghuo' | 'yule');
                    }}
                    className={`px-4.5 py-1.5 text-xs rounded-full transition-all duration-300 cursor-pointer active:scale-95 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#FF7295] via-[#B981FC] to-[#5CA4FA] text-white font-black shadow-sm shadow-[#BA81FC]/10'
                        : 'bg-[#F3F4F6] text-neutral-500 font-medium hover:bg-neutral-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* 4. Active dynamically filtered card container wrapper scroll list with generous layout */}
            <div className="flex-1 p-4.5 space-y-4 pb-32 overflow-y-auto scrollbar-none text-left">
              {(() => {
                // Static interactive database matching Image 2 design
                const ALL_COUPONS_DATA = [
                  {
                    id: 'heytea-hengshan',
                    category: 'shenghuo',
                    merchantName: 'i百联 (徐家汇衡山路店)',
                    address: '徐家汇衡山路8899弄1号楼',
                    icon: '🍹',
                    coupons: [
                      { id: 'h1', title: '经典果饮免费兑换', tag: '免费兑换', duration: '后天23:59过期', code: 'CBEST-9921-XJH', actionLabel: '去激活' },
                      { id: 'h2', title: '经典果饮免费兑换', tag: '免费兑换', duration: '后天23:59过期', code: 'CBEST-9922-XJH', actionLabel: '去使用' },
                      { id: 'h3', title: '经典果饮免费兑换', tag: '免费兑换', duration: '后天23:59过期', code: 'CBEST-9923-XJH', actionLabel: '去激活' }
                    ]
                  },
                  {
                    id: 'heytea-xujiahui',
                    category: 'shenghuo',
                    merchantName: 'i百联 (徐家汇店)',
                    address: '徐家汇衡山路8899弄1号楼',
                    icon: '🍹',
                    coupons: [
                      { id: 'h4', title: '经典果饮免费兑换', tag: '免费兑换', duration: '后天23:59过期', code: 'CBEST-8812-HSA' }
                    ]
                  },
                  {
                    id: 'yule-1',
                    category: 'yule',
                    merchantName: 'i百联国际影城 (久事徐家汇店)',
                    address: '徐汇区肇嘉浜路1111号',
                    icon: '🍿',
                    coupons: [
                      { id: 'y1', title: '观影尊享爆米花兑换券', tag: '随票附赠', duration: '后天23:59过期', code: 'CBEST-FILM-91A' }
                    ]
                  },
                  {
                    id: 'wenlv-1',
                    category: 'wenlv',
                    merchantName: 'i百联上海博物馆历代特展',
                    address: '黄浦区人民大道201号',
                    icon: '🏛️',
                    coupons: [
                      { id: 'w1', title: 'VIP贵宾早鸟优惠券', tag: '文旅名额', duration: '后天23:59过期', code: 'CBEST-MUSEUM-22' }
                    ]
                  }
                ];

                // Comprehensive filter logic. If status tab isn't usable/soon, we can return empty to simulate consumed lists perfectly!
                const showsNoData = activeFilterTab !== 'usable' && activeFilterTab !== 'soon';
                const filtered = showsNoData ? [] : ALL_COUPONS_DATA.filter((merchant) => {
                  if (activeCategories.length > 0 && !activeCategories.includes(merchant.category as 'wenlv' | 'shenghuo' | 'yule')) return false;
                  if (couponSearchKeyword.trim() !== '') {
                    const kw = couponSearchKeyword.toLowerCase();
                    const shopMatch = merchant.merchantName.toLowerCase().includes(kw);
                    const addressMatch = merchant.address.toLowerCase().includes(kw);
                    const copuonMatch = merchant.coupons.some(c => c.title.toLowerCase().includes(kw));
                    return shopMatch || addressMatch || copuonMatch;
                  }
                  return true;
                });

                if (filtered.length === 0) {
                  return (
                    <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                      <div className="w-[72px] h-[72px] rounded-full bg-rose-50/50 flex items-center justify-center text-[#E54555] shadow-[inset_0_2px_8px_rgba(229,69,85,0.04)] border border-rose-100/60">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="opacity-90">
                          <rect width="20" height="12" x="2" y="6" rx="2.5" />
                          <line x1="12" x2="12" y1="12" y2="12" />
                        </svg>
                      </div>

                      <div className="space-y-1.5 px-4">
                        <h4 className="font-extrabold text-[14px] text-neutral-800 tracking-tight">专属券包为空</h4>
                        <p className="text-[11px] text-neutral-400 leading-relaxed max-w-[240px] mx-auto font-medium">
                          在该状态分类下无匹配的卡券。您可以切换到“全部可用”分类或“生活类”查看！
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveFilterTab('usable');
                          setActiveCategories(['shenghuo']);
                          setCouponSearchKeyword('');
                        }}
                        className="px-6 py-2 bg-[#E54555] hover:bg-[#d03d4c] text-white font-extrabold rounded-full text-[11px] tracking-wide cursor-pointer transition-all active:scale-95 duration-150"
                      >
                        返回生活类可用卡券
                      </button>
                    </div>
                  );
                }

                return filtered.map((merchant) => (
                  <div key={merchant.id} className="bg-white rounded-2xl p-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-neutral-100 space-y-3.5">
                    
                    {/* Card Merchant Header Info exactly modeled from Image 2 */}
                    <div className="flex items-center gap-2.5 pb-2 border-b border-neutral-100">
                      <div className="w-[30px] h-[30px] rounded-full bg-neutral-100 flex items-center justify-center shrink-0">
                        <span className="text-[16px]">{merchant.icon}</span>
                      </div>
                      <span className="font-black text-[14px] text-neutral-800 tracking-tight leading-none">
                        {merchant.merchantName}
                      </span>
                    </div>

                    {/* Coupons list under the shop */}
                    <div className="space-y-2.5">
                      {merchant.coupons.map((coupon) => (
                        <div 
                          key={coupon.id} 
                          className="bg-[#FFF2F4]/55 p-3 rounded-2xl flex items-center justify-between border border-rose-100/10 hover:bg-[#FFF2F4]/80 transition-all duration-200"
                        >
                          <div className="flex items-center gap-2.5 text-left min-w-0 flex-1 mr-2">
                            {/* "免费兑换" tagged badge */}
                            <div className="shrink-0 bg-[#FFF2EA] border border-orange-100 px-2 py-0.5 rounded-md text-center">
                              <span className="text-[#FF7332] text-[10px] font-black leading-none select-none block">
                                {coupon.tag}
                              </span>
                            </div>

                            <div className="space-y-0.5 min-w-0">
                              <h5 className="font-black text-[13px] text-neutral-850 truncate leading-snug">
                                {coupon.title}
                              </h5>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] text-[#E54555] font-black">
                                  {coupon.duration}
                                </span>
                                <button 
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setLocalToast(`📋 经典规则：本券为久事贵宾看台专属果饮，离场前有效。`);
                                    setTimeout(() => setLocalToast(null), 2500);
                                  }}
                                  className="text-[10px] text-neutral-400 font-bold hover:text-neutral-500"
                                >
                                  规则 &gt;
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* "去使用" primary action button with deep rose colors */}
                          <button
                            type="button"
                            onClick={() => {
                              setShowBailianOpenModal(true);
                            }}
                            className="bg-[#E54555] hover:bg-[#d03d4c] active:scale-95 transition-all text-white text-[11px] font-black px-4 py-2 rounded-full cursor-pointer shrink-0 select-none border-0 shadow-sm shadow-rose-550/10"
                          >
                            {coupon.actionLabel || '去使用'}
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* View all (查看全部) button for merchants with multiple vouchers */}
                    {merchant.coupons.length > 1 && (
                      <button 
                        type="button"
                        onClick={() => {
                          setLocalToast('✨ 已为您显示当前分店的所有卡券福利。');
                          setTimeout(() => setLocalToast(null), 1505);
                        }}
                        className="w-full py-2.5 bg-white hover:bg-neutral-50 border border-neutral-100/90 rounded-2xl text-[11.5px] font-extrabold text-neutral-500 transition-all text-center flex items-center justify-center cursor-pointer select-none"
                      >
                        查看全部
                      </button>
                    )}

                    {/* Footer alignment bar supporting detailed location and navigate */}
                    <div className="border-t border-neutral-100/90 pt-3 flex items-center justify-between text-xs font-bold text-neutral-600">
                      <div className="flex items-center gap-1 text-left min-w-0 max-w-[70%]">
                        <span className="p-1 rounded-full bg-neutral-100 shrink-0 text-[10px]">📍</span>
                        <span className="truncate text-neutral-500 text-[11px] font-extrabold leading-none">
                          地址：{merchant.address}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setLocalToast(`🧭 正在规划公交、驾车及步行路线至：${merchant.merchantName}`);
                          setTimeout(() => setLocalToast(null), 2500);
                        }}
                        className="flex items-center gap-1 px-2 py-1 rounded-full bg-rose-50/10 text-neutral-800 hover:bg-rose-50/30 transition-all cursor-pointer active:scale-95 text-[11px] font-black shrink-0"
                      >
                        {/* Custom visual compass symbol representing navigational route */}
                        <div className="w-[14px] h-[14px] rounded-full bg-gradient-to-tr from-[#FF7295] via-[#B981FC] to-[#5CA4FA] flex items-center justify-center text-white shrink-0 shadow-3xs">
                          <Navigation size={8} className="stroke-[3.5] rotate-45" />
                        </div>
                        <span className="text-neutral-850 font-black text-[11.5px] select-none">导航</span>
                      </button>
                    </div>

                  </div>
                ));
              })()}
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto scrollbar-none flex flex-col bg-white relative">
            {/* Absolute background gradient block matching user's requested specification */}
            <div 
              className="absolute inset-x-0 top-0 pointer-events-none z-0"
              style={{
                height: '640px',
                background: 'linear-gradient(180deg, #EC3450 0%, #FF9083 52.1%, rgba(244, 247, 247, 0.0001) 88.64%)'
              }}
            />

            {/* 1. Primary transparent header block to allow gradient transition to shine through */}
            <PageTitleHeader
              title="我的"
              showBack={false}
              tone="dark"
              sticky={false}
              border={false}
              className="relative z-10 pb-14"
            />

            {/* 2. Floating overlapping container with negative margin */}
            <div className="px-4.5 -mt-9 pb-32 space-y-4 relative z-20 flex-1">
              
              {/* Main Container Card in pure white with soft elegant drop shadow */}
              <div className="bg-white rounded-3xl p-5 shadow-[0_8px_32px_rgba(229,69,85,0.03)] border border-rose-100/10 space-y-6 text-left relative">
                
                {/* User detailed avatar block */}
                <div className="flex items-center gap-3 pb-3.5 border-b border-neutral-100/70">
                  {/* Rounded avatar representing cute doll character Toy Duck wearing red bow hat */}
                  <div className="w-[66px] h-[66px] rounded-full border border-neutral-100 overflow-hidden shrink-0 shadow-xs bg-neutral-50 relative">
                    <img
                      src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=150"
                      alt="达可小丫"
                      className="w-full h-full object-cover scale-102"
                    />
                  </div>

                  <div className="flex-1 space-y-1.5 text-left min-w-0">
                    <h4 className="font-black text-[17px] text-neutral-850 tracking-tight leading-none">
                      达可小丫
                    </h4>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13px] text-neutral-500 font-bold tracking-normal leading-none font-mono">
                        156****6378
                      </p>

                      {/* Verified certificate Badge button in pink-rose border */}
                      <button
                        type="button"
                        onClick={() => {
                          setLocalToast('✓ 账户安全等级：极高 (已实名认证)');
                          setTimeout(() => setLocalToast(null), 2500);
                        }}
                        className="border border-[#E54555]/30 bg-[#FFF5F6] px-1.5 py-0.5 rounded-sm flex items-center gap-1 shrink-0 select-none shadow-3xs cursor-pointer active:scale-95 transition-all text-left"
                      >
                        <img src={shimingrenzhengSvg} alt="已实名认证" width={10} height={11} className="shrink-0" />
                        <span className="text-[#E54555] text-[10px] font-black tracking-wider leading-none">已实名认证</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2x3 Grid of pastel elements exactly copying Image 1 */}
                <div className="grid grid-cols-2 gap-3.5">
                  
                  {/* Grid element 1: 数字身份 */}
                  <div 
                    onClick={() => setProfileModalType('identity')}
                    className="bg-[#EFF1FE] p-4.5 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 transition-all duration-200 cursor-pointer hover:bg-[#E4E6FB] active:scale-[0.98] select-none shadow-3xs"
                  >
                    <ProfileMenuIcon src={profileIdentityPng} alt="数字身份" />
                    <span className="text-[13.5px] font-extrabold text-neutral-800 tracking-wide select-none">数字身份</span>
                  </div>

                  {/* Grid element 2: 我的数根 */}
                  <div 
                    onClick={() => setProfileModalType('dataroots')}
                    className="bg-[#FFF5E9] p-4.5 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 transition-all duration-200 cursor-pointer hover:bg-[#FFEBD3] active:scale-[0.98] select-none shadow-3xs"
                  >
                    <ProfileMenuIcon src={profileDataRootsPng} alt="我的数根" />
                    <span className="text-[13.5px] font-extrabold text-neutral-800 tracking-wide select-none">我的数根</span>
                  </div>

                  {/* Grid element 3: 我的权益 */}
                  <div 
                    onClick={() => setProfileModalType('benefits')}
                    className="bg-[#FEF9E6] p-4.5 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 transition-all duration-200 cursor-pointer hover:bg-[#FDF2CD] active:scale-[0.98] select-none shadow-3xs"
                  >
                    <ProfileMenuIcon src={profileBenefitsPng} alt="我的权益" />
                    <span className="text-[13.5px] font-extrabold text-neutral-800 tracking-wide select-none">我的权益</span>
                  </div>

                  {/* Grid element 4: 服务协议 */}
                  <div 
                    onClick={() => setProfileModalType('agreement')}
                    className="bg-[#ECF5FF] p-4.5 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 transition-all duration-200 cursor-pointer hover:bg-[#D7EAFF] active:scale-[0.98] select-none shadow-3xs"
                  >
                    <ProfileMenuIcon src={profileAgreementPng} alt="服务协议" />
                    <span className="text-[13.5px] font-extrabold text-[#111827] tracking-wide select-none">服务协议</span>
                  </div>

                  {/* Grid element 5: 授权管理 */}
                  <div 
                    onClick={() => setProfileModalType('authorizations')}
                    className="bg-[#FFF5F5] p-4.5 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 transition-all duration-200 cursor-pointer hover:bg-[#FFE5E5] active:scale-[0.98] select-none shadow-3xs"
                  >
                    <ProfileMenuIcon src={profileAuthorizationPng} alt="授权管理" />
                    <span className="text-[13.5px] font-extrabold text-neutral-800 tracking-wide select-none">授权管理</span>
                  </div>

                  {/* Grid element 6: 客服咨询 (Linked directly to CS dialog modal) */}
                  <div 
                    onClick={() => {
                      setShowCSModal(true);
                      setLocalToast('💬 已为您转接专属人工贵宾数字通路客服');
                      setTimeout(() => setLocalToast(null), 2500);
                    }}
                    className="bg-[#F3EFFF] p-4.5 rounded-2xl flex flex-col items-center justify-center text-center gap-2.5 transition-all duration-200 cursor-pointer hover:bg-[#E9E1FF] active:scale-[0.98] select-none shadow-3xs"
                  >
                    <ProfileMenuIcon src={profileSupportPng} alt="客服咨询" />
                    <span className="text-[13.5px] font-extrabold text-neutral-800 tracking-wide select-none">客服咨询</span>
                  </div>

                </div>

              </div>

              {/* Technology support bottom brand footers matching Image 1 exactly */}
              <div className="pt-10 pb-12 text-center flex flex-col items-center justify-center space-y-1 block">
                <span className="text-[11px] text-neutral-400/80 font-bold tracking-wide select-none">
                  浦江数链提供技术支持
                </span>
                <span className="text-[9.5px] text-neutral-400/60 font-bold tracking-wide select-none">
                  沪ICP备2023032312号-2
                </span>
              </div>

            </div>
          </div>
        )}

        {/* Bottom glassmorphism blur panel protecting tab bar content from scrolling list text clash */}
        <div className="absolute bottom-0 inset-x-0 h-[108px] bg-[#FBECEC]/25 backdrop-blur-[7px] border-t border-rose-200/10 pointer-events-none z-30" />

        {/* Floating bottom tabs component exactly modeled on user layout */}
        <div className="absolute bottom-6 inset-x-0 mx-auto w-[88%] max-w-[340px] bg-white rounded-full py-2 px-4 shadow-[0_8px_32px_rgba(229,69,85,0.1)] border border-rose-100/50 flex justify-around items-center z-40 transition-all duration-300">
          {/* Tap Option 1: 活动 (Active stage) */}
          <button 
            type="button"
            onClick={() => {
              setActiveSubTab('huodong');
            }}
            className="flex flex-col items-center gap-1 cursor-pointer select-none py-1 group active:scale-95 transition-transform"
          >
            <div className="relative">
              {activeSubTab === 'huodong' ? (
                <img src={huodongActiveSvg} alt="活动" className="w-[20px] h-[20px] object-contain" />
              ) : (
                <HuodongIcon active={false} />
              )}
            </div>
            <span className={`text-[10px] tracking-wider transition-all duration-200 ${
              activeSubTab === 'huodong' ? 'text-black/85 font-black' : 'text-neutral-400 font-bold group-hover:text-neutral-600'
            }`}>
              活动
            </span>
          </button>

          {/* Tap Option 2: 券包 */}
          <button 
            type="button"
            onClick={() => {
              setActiveSubTab('quanbao');
            }}
            className="flex flex-col items-center gap-1 cursor-pointer select-none py-1 group active:scale-95 transition-transform"
          >
            <div className="relative">
              {activeSubTab === 'quanbao' ? (
                <img src={quanbaoActiveSvg} alt="券包" className="w-[20px] h-[17px] object-contain" />
              ) : (
                <QuanbaoSvgIcon active={false} />
              )}
            </div>
            <span className={`text-[10px] tracking-wider transition-all duration-200 ${
              activeSubTab === 'quanbao' ? 'text-black/85 font-black' : 'text-neutral-400 font-bold group-hover:text-neutral-600'
            }`}>
              券包
            </span>
          </button>

          {/* Tap Option 3: 我的 */}
          <button 
            type="button"
            onClick={() => {
              setActiveSubTab('wode');
            }}
            className="flex flex-col items-center gap-1 cursor-pointer select-none py-1 group active:scale-95 transition-transform"
          >
            <div className="relative">
              {activeSubTab === 'wode' ? (
                <img src={wodeActiveSvg} alt="我的" className="w-[17px] h-[19px] object-contain" />
              ) : (
                <WodeSvgIcon active={false} />
              )}
            </div>
            <span className={`text-[10px] tracking-wider transition-all duration-205 ${
              activeSubTab === 'wode' ? 'text-black/85 font-black' : 'text-neutral-400 font-bold group-hover:text-neutral-600'
            }`}>
              我的
            </span>
          </button>
        </div>

        {/* PROFILE SECONDARY SUB-PAGES (二级页面) */}
        {profileModalType && (
          <div className="absolute inset-0 bg-white z-60 flex flex-col animate-fadeIn">
            <PageTitleHeader
              title={
                profileModalType === 'identity' ? '数字身份' :
                profileModalType === 'dataroots' ? '我的数根' :
                profileModalType === 'benefits' ? '我的权益' :
                profileModalType === 'agreement' ? '服务协议' :
                '授权管理'
              }
              onBack={() => setProfileModalType(null)}
              sticky={false}
              border
              className="shrink-0 z-10"
            />

            <div className="flex-1 overflow-y-auto scrollbar-none px-5 pb-10 pt-2 text-left">
              {profileModalType === 'identity' ? (
                <div className="space-y-4 pt-1">
                  <div className="flex items-center gap-2.5">
                    <div className="w-[34px] h-[34px] rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500">
                      <Sparkles size={16} />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-extrabold text-[14px] text-neutral-850 leading-none">数字身份凭证</h4>
                      <span className="text-[9px] text-[#A1A1AA]/90 font-bold block">SECURE IDENTIFICATION METADATA</span>
                    </div>
                  </div>

                  {/* Blockchain metadata digital pass */}
                  <div className="bg-gradient-to-tr from-[#3B82F6] to-[#8B5CF6] text-white p-4 rounded-2xl relative overflow-hidden space-y-4 shadow-md select-none">
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/10 rounded-full border border-white/5 pointer-events-none" />
                    
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9.5px] font-black text-rose-100 bg-white/15 px-2.5 py-0.5 rounded-full">浦江数链 DID</span>
                        <h5 className="font-black text-[16px] mt-2.5 tracking-wide">达可小丫</h5>
                      </div>
                      <span className="text-[17px]">🛡️</span>
                    </div>

                    <div className="space-y-2 font-mono text-[10.5px]">
                      <div className="flex justify-between opacity-90 border-b border-white/10 pb-1.5">
                        <span className="font-bold text-neutral-200">元身份标识:</span>
                        <span className="font-extrabold">did:puj:cbest:6378</span>
                      </div>
                      <div className="flex justify-between opacity-90 border-b border-white/10 pb-1.5">
                        <span className="font-bold text-neutral-200">存储哈希:</span>
                        <span className="font-extrabold truncate w-[120px] text-right">0x8B358F...C2A4</span>
                      </div>
                      <div className="flex justify-between opacity-90">
                        <span className="font-bold text-neutral-200">认证状况:</span>
                        <span className="font-black text-emerald-300">✓ 链上存证完成</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-neutral-50 p-3 rounded-2xl border border-neutral-100 space-y-1">
                    <span className="text-[10px] text-neutral-400 font-extrabold block">证书核验机构:</span>
                    <p className="text-[11px] text-neutral-600 font-bold leading-normal">
                      本身份经上海 **浦江数链 (Pujiang Distributed Network)** 分布式存证保护，任何核验行为均记录审计日志。
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setProfileModalType(null);
                      setLocalToast('✓ 已为您导出加密的 DID 身份源自述证书');
                      setTimeout(() => setLocalToast(null), 2500);
                    }}
                    className="w-full py-3 bg-[#E54555] text-white text-[12px] font-black rounded-2xl cursor-pointer active:scale-95 transition-all shadow-sm text-center"
                  >
                    安全导出元身份证书
                  </button>
                </div>
              ) : profileModalType === 'dataroots' ? (
                <div className="space-y-4 pt-1">
                  <div className="flex items-center gap-2.5">
                    <div className="w-[34px] h-[34px] rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
                      <Sparkles size={16} />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-extrabold text-[14px] text-neutral-850 leading-none">我的分布式数根</h4>
                      <span className="text-[9px] text-neutral-400 font-bold block">PERSONAL DATA ROOT REPOSITORIES</span>
                    </div>
                  </div>

                  <div className="space-y-2 max-h-[220px] overflow-y-auto scrollbar-none pr-1">
                    {[
                      { label: '元身份登记存储区', p: '浦江数链公共节点', size: '128 B' },
                      { label: '久事观赛历史事务记录', p: '主办方分布式机房', size: '256 B' },
                      { label: 'i百联联动消费数根', p: '本地加密区与商户节点', size: '512 B' },
                      { label: '上海博物馆特许身份认证', p: '文旅联动数根节点', size: '192 B' }
                    ].map((node, i) => (
                      <div key={i} className="bg-[#FAF8F8] border border-neutral-100 p-2.5 rounded-xl flex items-center justify-between text-xs">
                        <div className="space-y-1 text-left">
                          <span className="font-extrabold text-neutral-800 text-[11.5px] block">{node.label}</span>
                          <span className="text-[9.5px] text-neutral-400 font-bold block">
                            数据提供方: {node.p} • {node.size}
                          </span>
                        </div>
                        <span className="text-emerald-500 font-extrabold text-[10px] shrink-0 select-none">校验通过</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-amber-50/25 border border-amber-100 rounded-xl">
                    <p className="text-[9.5px] text-neutral-500 font-bold leading-normal">
                      💡 **数根 (Data Roots)** 是您自主掌控的链上存储结构。您可以单独断开或转移向第三方授予的访问许可。
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setProfileModalType(null);
                      setLocalToast('✓ 分布式数根备份数据下载成功');
                      setTimeout(() => setLocalToast(null), 2500);
                    }}
                    className="w-full py-3 bg-neutral-900 text-white text-[12px] font-black rounded-2xl cursor-pointer active:scale-95 transition-all text-center"
                  >
                    下载并备份本级数根 (Backup)
                  </button>
                </div>
              ) : profileModalType === 'benefits' ? (
                <div className="space-y-4 pt-1">
                  <div className="flex items-center gap-2.5">
                    <div className="w-[34px] h-[34px] rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
                      <Sparkles size={16} />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-extrabold text-[14px] text-neutral-850 leading-none">贵宾级专属权益</h4>
                      <span className="text-[9px] text-[#A1A1AA]/90 font-bold block">MEDALLION SPECTATOR PRIVILEGES</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[#FFFBEB] to-[#FEF3C7] border border-amber-200 rounded-2xl p-3.5 text-center">
                    <span className="text-[9px] text-amber-700 font-black tracking-wider uppercase block">当前等级</span>
                    <h5 className="font-black text-[15px] text-amber-900 mt-0.5">申迪贵宾会员 (Lv.2)</h5>
                  </div>

                  <div className="space-y-3.5 text-left">
                    {[
                      { title: '🟢 快速看台绿色通道', d: '免除体育场常规检票排队，享专用通道快速入座观赏。' },
                      { title: '🍹 餐饮及i百联优先核销', d: '专属券包内含免费兑换特权，享尊享调配及自取服务。' },
                      { title: '🏛️ 上博文旅特展预约特许', d: '尊享早鸟名额直接登记，无需抽签排队。' }
                    ].map((item, i) => (
                      <div key={i} className="border-l-2 border-amber-400 pl-3.5 space-y-0.5">
                        <span className="font-extrabold text-neutral-800 text-[12.5px] block">{item.title}</span>
                        <p className="text-[10.5px] text-neutral-500 font-medium leading-relaxed">{item.d}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setProfileModalType(null)}
                    className="w-full py-2.5 bg-[#E54555] text-white text-[11.5px] font-black rounded-xl cursor-pointer active:scale-95 transition-all text-center"
                  >
                    我知道了
                  </button>
                </div>
              ) : profileModalType === 'agreement' ? (
                <div className="space-y-4 pt-1">
                  <div className="flex items-center gap-2.5">
                    <div className="w-[34px] h-[34px] rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                      <Sparkles size={15} />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-extrabold text-[14px] text-neutral-850 leading-none">Cbest 观赛服务使用协议</h4>
                      <span className="text-[9px] text-neutral-400 font-bold block">USER POLICIES & TERMS OF COMPLIANCE</span>
                    </div>
                  </div>

                  <div className="bg-neutral-50 border border-neutral-100 rounded-2xl p-3 h-[180px] overflow-y-auto scrollbar-none text-[11px] text-neutral-500 leading-relaxed font-bold font-medium space-y-3.5 text-left">
                    <div>
                      <p className="text-neutral-800 font-black">一、 平台服务与确权声明</p>
                      <p className="text-[10.5px] mt-1 font-semibold">Cbest 为久事体育赛事与商户联合定制生态。我们采用第三方分布式数据根证书，承诺不读取与个人隐私无关的无关信息。</p>
                    </div>
                    <div>
                      <p className="text-neutral-800 font-black">二、 优惠券领取核销细则</p>
                      <p className="text-[10.5px] mt-1 font-semibold">用户所领取的好礼卡券限领受本人核销，不允许以篡改、技术攻击等方式进行多领取或套现获取差额。</p>
                    </div>
                    <div>
                      <p className="text-neutral-800 font-black">三、 上海浦江数链国密鉴权</p>
                      <p className="text-[10.5px] mt-1 font-semibold">用户身份由上海浦江数链系统做元身份签名。区块链单次验证授权，数据离线不留底，保障极高安全水平。</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setProfileModalType(null)}
                    className="w-full py-2.5 bg-neutral-900 text-white text-[12px] font-black rounded-xl cursor-pointer active:scale-95 transition-all text-center"
                  >
                    接受并返回个人中心
                  </button>
                </div>
              ) : (
                <div className="space-y-4 pt-1">
                  <div className="flex items-center gap-2.5">
                    <div className="w-[34px] h-[34px] rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                      <Sparkles size={16} />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-extrabold text-[14px] text-neutral-850 leading-none">第三方机构确权授权</h4>
                      <span className="text-[9px] text-neutral-400 font-bold block">PARTNER AGENCY DATA AUTHORIZATIONS</span>
                    </div>
                  </div>

                  <p className="text-[10.5px] text-neutral-400 font-semibold leading-relaxed text-left">
                    您可以开启或阻断对应实体的链上数根读取。授权后，商户即可安全核验您的卡券并直接提供专属待遇。
                  </p>

                  <div className="space-y-2 max-h-[180px] overflow-y-auto scrollbar-none pr-1">
                    {[
                      { name: '上海久事体育发展集团有限公司', scope: '核验赛事VIP看台优先检票资格' },
                      { name: 'i百联 (徐家汇衡山路及联名店)', scope: '模拟核销果饮贵宾兑换卡券' },
                      { name: '上海博物馆展务组织组', scope: '验证贵宾专属预约通道人员' },
                      { name: '申迪控股集团有限公司', scope: '验证景区看台活动资格' }
                    ].map((agency, idx) => (
                      <div key={idx} className="bg-[#FAF8F8] border border-neutral-100 p-2.5 rounded-xl flex items-center justify-between text-xs text-left">
                        <div className="space-y-0.5 max-w-[80%]">
                          <span className="font-extrabold text-neutral-800 text-[11.5px] block">{agency.name}</span>
                          <span className="text-[9.5px] text-neutral-400 font-bold block leading-normal">{agency.scope}</span>
                        </div>
                        
                        <button
                          type="button"
                          onClick={() => {
                            setLocalToast(`⚖️ 已重新配置对 ${agency.name} 的分布式鉴权方案`);
                            setTimeout(() => setLocalToast(null), 2500);
                          }}
                          className="w-9 h-5 bg-emerald-500 hover:bg-emerald-600 rounded-full p-0.5 transition-colors duration-200 shrink-0 cursor-pointer text-left"
                        >
                          <div className="bg-white w-4 h-4 rounded-full shadow-md translate-x-3.5 transition-transform duration-200" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setProfileModalType(null)}
                    className="w-full py-3 bg-[#E54555] text-white text-[12px] font-black rounded-2xl cursor-pointer active:scale-95 transition-all text-center shadow-md shadow-rose-500/10"
                  >
                    保存并返回
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

        {/* FIXED BENEFIT DETAIL MODAL */}
        {showFixedBenefitDetailModal && (
          <div className="absolute inset-0 bg-black/60 z-60 flex items-center justify-center p-6 backdrop-blur-xs animate-fadeIn">
            <button
              type="button"
              aria-label="关闭权益详情"
              className="absolute inset-0 cursor-default"
              onClick={() => setShowFixedBenefitDetailModal(false)}
            />

            <div className="relative bg-white w-full max-w-[326px] rounded-xl shadow-2xl overflow-hidden animate-scaleUp">
              <div className="px-5.5 pt-6 pb-5 text-left">
                <h4 className="text-center text-[18px] font-black text-neutral-900 tracking-wide mb-5">
                  权益详情
                </h4>

                <div className="text-[16px] leading-[1.8] text-neutral-500 font-medium space-y-0.5">
                  <p>1.活动期间每位用户限领1次，权益数量有限，先到先得。</p>
                  <p>2.优惠券将自动发放至您的卡包，需在2026年7月31日前使用。</p>
                  <p>3.赛事巴士权益需提前48小时预约，仅限指定线路。</p>
                  <p>4.在法律允许范围内，本活动最终解释权归主办方所有。</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowFixedBenefitDetailModal(false)}
                className="w-full border-t border-neutral-100 py-4 text-[#E54555] text-[16px] font-black text-center cursor-pointer active:bg-rose-50 transition-colors"
              >
                我知道了
              </button>
            </div>
          </div>
        )}

        {/* CLAIM SUCCESS DIALOG CONFIRMATION MODAL */}
        {showClaimSuccessModal && (
          <div className="absolute inset-0 bg-black/65 z-60 flex items-center justify-center p-5 backdrop-blur-xs transition-opacity duration-300 animate-fadeIn overflow-hidden">
            <ConfettiBurst />
            <div className="relative z-10 bg-white rounded-3xl w-full max-w-[285px] px-6 pb-6 pt-[92px] text-center space-y-5 shadow-2xl animate-scaleUp">
              <img
                src={lingquChenggongPng}
                alt="领取成功"
                className="absolute left-1/2 top-0 w-[185px] h-auto -translate-x-1/2 -translate-y-[55%] object-contain select-none pointer-events-none drop-shadow-[0_12px_20px_rgba(168,79,27,0.18)]"
                referrerPolicy="no-referrer"
              />

              <div className="space-y-2">
                <h4 className="font-black text-[15.5px] text-neutral-900 tracking-wide leading-tight">恭喜你领取成功！</h4>
                <p className="text-[11.5px] text-neutral-500 font-semibold leading-relaxed px-1">
                  您选择的{selectedBenefitPackage}已领取成功，{selectedPackageConfig.fixedBenefits.length}项固定福利及{selectedOptions.length}项自选权益优惠券已发放到您的卡包中。
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={returnToActivityTop}
                  className="w-full py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 text-[11px] font-black rounded-xl active:scale-95 transition-all cursor-pointer border border-neutral-100"
                >
                  返回详情
                </button>
                <button
                  onClick={() => {
                    setShowClaimSuccessModal(false);
                    setStage('benefits');
                    setActiveSubTab('quanbao');
                    setActiveFilterTab('usable');
                    setActiveCategories(['shenghuo']);
                    setCouponSearchKeyword('');
                  }}
                  className="w-full py-2.5 bg-[#E54555] hover:bg-[#d03d4c] text-white text-[11px] font-black tracking-wide rounded-xl active:scale-95 transition-all cursor-pointer shadow-md shadow-rose-500/10"
                >
                  查看我的卡包
                </button>
              </div>
            </div>
          </div>
        )}

        {/* HIGH-FIDELITY ACTIVE COUPON USE CASE MODAL WINDOW */}
        {activeCouponVoucher && (
          <div className="absolute inset-0 bg-black/75 backdrop-blur-xs z-60 flex items-end justify-center animate-fadeIn">
            {/* Click backdrop to dismiss */}
            <div className="absolute inset-0" onClick={() => setActiveCouponVoucher(null)} />
            
            <div className="relative bg-white w-full rounded-t-[32px] pb-10 pt-5 px-6 shadow-2xl z-61 text-center animate-slideUp border-t border-rose-100 text-left">
              {/* Decorative slider notch line */}
              <div className="w-12 h-1 bg-neutral-200 rounded-full mx-auto mb-5" />
              
              {/* Close button icon */}
              <button
                type="button"
                onClick={() => setActiveCouponVoucher(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-500 hover:text-neutral-700 flex items-center justify-center transition-colors cursor-pointer"
                title="关闭"
              >
                <X size={15} className="stroke-[3]" />
              </button>

              {/* Header Info */}
              <div className="space-y-1 mt-1 text-center">
                <span className="inline-block text-[10px] bg-rose-50 text-[#E54555] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider select-none">
                  久事观赛贵宾专享卡券
                </span>
                <h4 className="font-extrabold text-[16px] text-neutral-800 mt-2 tracking-tight">
                  {activeCouponVoucher.couponName}
                </h4>
                <p className="text-xs text-neutral-400 font-bold">
                  {activeCouponVoucher.merchantName}
                </p>
              </div>

              {/* Voucher barcode simulator view */}
              <div className="bg-[#FAF8F8] border border-dashed border-neutral-200 rounded-3xl p-5 my-4 space-y-4 flex flex-col items-center">
                
                {/* procedural barcode lines */}
                <div className="w-full flex flex-col items-center space-y-1">
                  <div className="flex gap-[1.5px] items-stretch h-[48px] w-[90%] bg-white p-1 rounded-sm overflow-hidden opacity-90 select-none">
                    {[1,3,2,1,4,1,2,3,1,2,4,1,3,1,2,3,4,1,2,1,3,2,4,1,2,3,1,2,4,1,3,1,2,2].map((weight, i) => (
                      <div 
                        key={i} 
                        className="flex-grow h-full" 
                        style={{ 
                          backgroundColor: i % 2 === 0 ? '#111827' : '#FFFFFF',
                          width: `${weight * 2.5}px`
                        }} 
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[12px] font-extrabold tracking-[3px] text-neutral-600 mt-0.5">
                    {activeCouponVoucher.code}
                  </span>
                </div>

                {/* procedural QR Code */}
                <div className="relative p-2.5 bg-white border border-neutral-100 rounded-2xl shadow-3xs">
                  <div className="w-[105px] h-[105px] flex flex-col justify-between p-1 relative opacity-95">
                    {/* Corner anchors */}
                    <div className="flex justify-between h-[22px]">
                      <div className="w-[22px] h-[22px] border-4 border-neutral-800 rounded-xs shrink-0 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-neutral-800" />
                      </div>
                      <div className="w-[22px] h-[22px] border-4 border-neutral-800 rounded-xs shrink-0 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-neutral-800" />
                      </div>
                    </div>
                    {/* QR Noise */}
                    <div className="h-10 flex flex-wrap gap-0.5 p-0.5 justify-center overflow-hidden opacity-80 select-none">
                      {Array.from({ length: 48 }).map((_, i) => (
                        <div 
                          key={i} 
                          className="w-1 h-1 rounded-2xs bg-neutral-800" 
                          style={{ opacity: (i * 7) % 5 === 0 || (i * 3) % 4 === 0 ? 0.9 : 0.1 }}
                        />
                      ))}
                    </div>
                    {/* Bottom anchors */}
                    <div className="flex justify-between items-end h-[22px]">
                      <div className="w-[22px] h-[22px] border-4 border-neutral-800 rounded-xs shrink-0 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-neutral-800" />
                      </div>
                      <div className="w-2 h-2 bg-neutral-800 rounded-xs mr-1 mb-1" />
                    </div>

                    {/* Logo sticker */}
                    <div className="absolute inset-0 m-auto w-[24px] h-[24px] bg-white rounded-full flex items-center justify-center border border-rose-100 shadow-2xs text-[11px] select-none">
                      🍹
                    </div>
                  </div>
                </div>

                <p className="text-[10px] text-neutral-400 font-extrabold text-center leading-normal max-w-[210px] select-none">
                  📣 请将条形码或二维码出示给门店服务员进行核销使用
                </p>

              </div>

              {/* Sim verify use-trigger action buttons */}
              <div className="space-y-2 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCouponVoucher(null);
                    setLocalToast('🎉 模拟核销成功！快去免费品尝您的专属美味吧！');
                    setTimeout(() => setLocalToast(null), 3000);
                  }}
                  className="w-full py-3 bg-[#E54555] hover:bg-[#d03d4c] active:scale-[0.98] text-white font-black rounded-2xl text-[13px] tracking-widest cursor-pointer select-none transition-all shadow-md shadow-rose-500/10 text-center"
                >
                  确认出示并核销
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCouponVoucher(null)}
                  className="w-full py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-500 font-bold rounded-2xl text-[12px] tracking-wide cursor-pointer transition-all active:scale-[0.99] text-center"
                >
                  暂不出示，返回
                </button>
              </div>

            </div>
          </div>
        )}
        {renderBailianOpenModal()}
        {renderBailianLoginPage()}
        {renderBailianHomePage()}
        {renderBenefitAuthModal()}
      </div>
    );
  }

  if (stage === 'authorize') {
    return (
      <div className="absolute inset-0 bg-white z-55 flex flex-col h-full w-full overflow-hidden text-left font-sans select-none pb-0">
        {/* Verification Loader animation overlay */}
        {isVerifying && (
          <div className="absolute inset-0 bg-white/85 backdrop-blur-xs z-55 flex flex-col items-center justify-center space-y-3">
            <div className="w-8 h-8 rounded-full border-2 border-[#E54555] border-t-transparent animate-spin" />
            <span className="text-xs font-semibold text-neutral-600">正在验证并绑定...</span>
          </div>
        )}

        {/* Content of the Authorize screen */}
        <div className={`flex-1 px-5 pt-16 overflow-y-auto space-y-5 transition-[padding-bottom] duration-300 ease-out ${isSmsInputActive ? 'pb-[230px]' : 'pb-4'}`}>
          {/* Back Button matching screenshot */}
          <div className="pt-2 pb-1.5 shrink-0">
            <button 
              type="button"
              onClick={() => {
                setStage('details');
                setPendingBenefitClaim(false);
                setSmsCode('');
              }}
              className="w-9 h-9 rounded-full hover:bg-neutral-55 flex items-center justify-start text-neutral-800 transition-all cursor-pointer active:scale-95"
              title="返回"
            >
              <ChevronLeft size={24} className="stroke-[1.5]" />
            </button>
          </div>

          <h1 className="text-[28px] font-bold text-[#1E2024] tracking-tight leading-tight">授权登录</h1>
          
          <div className="space-y-4 pt-1">
            <h3 className="text-[14px] font-semibold text-[#1F2024]">
              授权使用您的“久事体育”账号登录Cbest
            </h3>
            
            <div className="w-full h-[0.5px] bg-[#EBEBEB]" />
            
            <div className="text-[11.5px] text-[#868C96] leading-relaxed relative pl-3.5 pr-2 font-medium">
              <span className="absolute left-0 text-[#868C96] font-bold">·</span>
              若您的“久事体育”账号未绑定“Cbest”账号，将使用您的账号158****1031为您注册Cbest
            </div>
          </div>

          {/* SMS Countdown Display Header */}
          <div className="pt-3 flex justify-between items-center text-[11.5px] font-bold text-[#868C96]">
            <span className="text-[#5F6671]">已发送至158****1031</span>
            {timer > 0 ? (
              <span className="text-[#868C96] font-medium">{timer}秒后可重发</span>
            ) : (
              <button 
                type="button"
                onClick={handleResend}
                className="text-[#E54555] hover:underline cursor-pointer active:scale-95 font-semibold transition-all"
              >
                重新发送
              </button>
            )}
          </div>

          {/* SMS Code Grids Input wrapper with click support to trigger focusing */}
          <div
            className="relative w-full pt-1 cursor-text"
            onClick={activateSmsInput}
          >
            <input
              ref={smsInputRef}
              type="text"
              pattern="[0-9]*"
              inputMode="numeric"
              maxLength={6}
              value={smsCode}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                if (val.length <= 6) {
                  setSmsCode(val);
                }
              }}
              onFocus={() => setIsSmsInputActive(true)}
              disabled={isVerifying}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-35"
            />
            
            {/* Visual 6 boxes with blink animations and real placeholders */}
            <div className="grid grid-cols-6 gap-2">
              {Array(6).fill(null).map((_, idx) => {
                const digit = smsCode[idx] || '';
                const isCurrent = idx === smsCode.length;
                const shouldShowFocus = isSmsInputActive && isCurrent && !isVerifying;
                return (
                  <div 
                    key={idx}
                    className={`h-[56px] rounded-xl flex items-center justify-center font-bold text-[22px] text-neutral-800 transition-all duration-150 ${
                      shouldShowFocus
                        ? 'bg-[#F4F5F7] border border-[#E54555] ring-1 ring-[#E54555]/10 shadow-xs' 
                        : 'bg-[#F2F3F5] border border-transparent'
                    }`}
                  >
                    {digit}
                    {shouldShowFocus && (
                      <span className="w-[1.5px] h-6 bg-[#E54555] animate-pulse ml-0.5" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Agreement Checkbox Line requested by user to fit in one single line */}
          <div className="flex items-center space-x-1.5 pt-4 select-none">
            <button
              type="button"
              onClick={() => setIsAgreed(!isAgreed)}
              className="focus:outline-none flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-all"
            >
              {isAgreed ? (
                <div className="w-4 h-4 rounded-full bg-[#E54555] flex items-center justify-center text-white scale-100 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              ) : (
                <div className="w-4 h-4 rounded-full border-[1.5px] border-neutral-300 bg-white transition-all" />
              )}
            </button>
            <div className="text-[12px] text-neutral-500 font-medium whitespace-nowrap overflow-hidden text-ellipsis flex items-center tracking-tighter">
              <span>我已阅读并同意</span>
              <span className="text-[#E54555] cursor-pointer hover:underline font-semibold">《用户协议》</span>
              <span className="text-[#E54555] cursor-pointer hover:underline font-semibold">《隐私协议》</span>
              <span className="text-[#E54555] cursor-pointer hover:underline font-semibold">《授权协议》</span>
            </div>
          </div>


        </div>

        {/* CUSTOM SIMULATED iOS SLIDING NUMERIC KEYBOARD */}
        <div className={`absolute left-0 right-0 bottom-0 z-40 bg-[#E2E4E9] border-t border-neutral-300 px-1.5 pt-2 pb-6 w-full shadow-[0_-10px_28px_rgba(15,23,42,0.08)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isSmsInputActive ? 'translate-y-0 pointer-events-auto' : 'translate-y-full pointer-events-none'}`}>
          {/* iOS SMS Autofill suggestion bar */}
          <button
            type="button"
            onClick={() => {
              if (!isVerifying) {
                setSmsCode('168629');
              }
            }}
            className="w-full text-center pb-2 pt-1 flex flex-col items-center justify-center cursor-pointer group select-none active:opacity-75 transition-all text-neutral-800"
          >
            <span className="text-[11px] text-[#5A5E66] tracking-wide">来自“信息”</span>
            <span className="text-[16px] font-semibold text-neutral-900 tracking-wider mt-0.5 group-hover:text-[#E54555] transition-colors">168629</span>
          </button>

          <div className="grid grid-cols-3 gap-1.5 max-w-sm mx-auto">
            {keyboardKeys.map((key, idx) => {
              const isActionKey = key.num === 'delete' || key.num === '+ * #';
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleKeyClick(key.num)}
                  className={`h-[42px] rounded-lg flex flex-col items-center justify-center transition-all cursor-pointer select-none active:scale-95 duration-75 ${
                    isActionKey
                      ? 'bg-transparent text-neutral-700 active:bg-neutral-300/40 shadow-none'
                      : 'bg-white hover:bg-neutral-50 text-neutral-900 active:bg-neutral-250 shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                  }`}
                >
                  {key.num === 'delete' ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="opacity-85 text-neutral-800">
                      <path d="M20 5H9l-7 7 7 7h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z" />
                      <line x1="18" x2="12" y1="9" y2="15" />
                      <line x1="12" x2="18" y1="9" y2="15" />
                    </svg>
                  ) : key.num === '+ * #' ? (
                    <span className="text-[13px] font-semibold text-neutral-500 font-sans tracking-wide mt-1 select-none">{key.num}</span>
                  ) : (
                    <div className="flex flex-col items-center justify-center leading-none">
                      <span className="font-extrabold text-[19px] text-neutral-900 select-none">{key.num}</span>
                      {key.sub && (
                        <span className="text-[7.5px] text-neutral-400 font-black tracking-widest leading-none mt-0.5 select-none uppercase">
                          {key.sub}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-[#F6F7F6] z-50 flex flex-col h-full w-full overflow-hidden text-left font-sans select-none pb-0">
      
      {/* 0. LOCAL CUSTOM TOAST NOTIFICATION OVERLAY */}
      {localToast && (
        <div className="fixed top-[72px] left-1/2 -translate-x-1/2 z-[95] bg-neutral-900/95 backdrop-blur-md text-white border border-neutral-800 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-scaleUp">
          <div className="w-5 h-5 rounded-full bg-white text-emerald-500 flex items-center justify-center shrink-0">
            <Check size={11} className="stroke-[3px]" />
          </div>
          <span>{localToast}</span>
        </div>
      )}
      {/* 1. PAYMENT STATUS HEADER */}
      <div className="relative overflow-hidden bg-linear-to-b from-[#E54555] via-[#EB5B6A] to-[#F27683] px-4.5 pt-12.5 pb-10 text-white shrink-0">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_46%)] pointer-events-none" />

        <PageTitleHeader
          title="订单详情"
          onBack={() => {
            if (nav) nav.pop();
          }}
          tone="dark"
          sticky={false}
          border={false}
          embedded
          className="relative z-10 pb-2"
        />

        <div className="relative z-10 mt-2 rounded-2xl bg-white/13 border border-white/20 p-3 shadow-[0_12px_28px_rgba(112,18,32,0.16)] backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-linear-to-br from-rose-50 to-white border border-rose-100 flex items-center justify-center text-[#E54555] shrink-0 shadow-[0_3px_10px_rgba(120,18,32,0.1)]">
              <Check size={14} className="stroke-[3]" />
            </div>
            <div className="min-w-0 flex-1 text-left">
              <div className="flex items-center gap-2">
                <h1 className="text-[18px] font-black tracking-wide leading-none">已支付</h1>
                <span className="px-2 py-0.5 rounded-full bg-white/18 border border-white/20 text-[8px] font-black tracking-widest">
                  已出票
                </span>
              </div>
              <p className="text-[10px] text-white/86 font-bold leading-relaxed mt-1">
                可在票夹中查看电子票、入场凭证与核验信息
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. OVERHUNG WHITE CONTENT CONTAINER */}
      <div className="flex-1 overflow-y-auto scrollbar-none px-4.5 -mt-8 pb-5 relative z-30 space-y-4">
        
        {/* Event Detail Module */}
        <div className="bg-white rounded-2xl p-4.5 shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-neutral-100 flex flex-col gap-4 text-left">
          
          {/* Top Poster & Meta Section */}
          <div className="flex gap-4 items-start pb-4 border-b border-neutral-100/60">
            <div className="w-[85px] h-[115px] rounded-lg overflow-hidden shrink-0 border border-neutral-100 shadow-sm bg-neutral-900">
              <img 
                src={xmxqPng} 
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between h-[115px] py-0.5 flex-1 min-w-0">
              <h2 className="font-black text-[16px] text-neutral-900 leading-snug line-clamp-3">
                {event.title}
              </h2>
              <div className="space-y-1">
                <p className="text-[11.5px] text-neutral-400 font-extrabold">
                  {bookingDetails.sessionLabel}
                </p>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-neutral-400 font-bold">购买须知</span>
                  <ChevronRight size={12} className="text-neutral-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & Ticket details row */}
          <div className="flex items-center justify-between text-left">
            <span className="text-[13px] font-black text-neutral-800">
              {bookingDetails.tierName}
            </span>
            <span className="text-[13px] font-black text-neutral-400 font-mono">
              ¥{bookingDetails.tierPrice.toFixed(2)} X {bookingDetails.quantity}张
            </span>
          </div>

          {/* Seat pill matching requirements */}
          <div className="self-start">
            <div className="px-3 py-1.5 rounded-lg border border-[#F29EA6] bg-[#FDF1F2] text-[#E54555] text-[11px] font-extrabold leading-none flex items-center gap-1.5">
              <Sparkles size={11} className="fill-[#E54555]/10 animate-pulse" />
              <span>看台: {seatDescription}</span>
            </div>
          </div>

          {/* Location & GPS Info block */}
          <div className="flex items-center justify-between gap-2 border-t border-b border-neutral-100/60 py-3.5 -mx-4.5 px-4.5">
            <div className="space-y-0.5 text-left flex-1 min-w-0">
              <h3 className="text-[13px] font-extrabold text-neutral-900 truncate">
                {displayLocation}
              </h3>
              <p className="text-[10.5px] text-neutral-400 font-medium truncate">
                {displayAddress}
              </p>
            </div>
            
            <div className="flex items-center gap-4.5 shrink-0 pl-2">
              <button 
                onClick={() => setShowCSModal(true)}
                className="flex flex-col items-center cursor-pointer active:scale-95 transition-all text-neutral-600 gap-0.5"
              >
                <Headphones size={15} className="stroke-[2.2]" />
                <span className="text-[9px] font-extrabold text-neutral-400">客服</span>
              </button>
              <div className="w-[1px] h-6 bg-neutral-200"></div>
              <div className="flex flex-col items-center text-neutral-600 gap-0.5">
                <MapPin size={15} className="stroke-[2.2]" />
                <span className="text-[9px] font-extrabold text-neutral-400">路线</span>
              </div>
            </div>
          </div>

          {/* Checklist Services list */}
          <div className="flex items-center justify-between gap-3 text-[11px]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-neutral-900 font-black shrink-0">服务</span>
              <div className="flex items-center gap-2.5 min-w-0">
                {displayServices.map((service, sI) => (
                  <div key={sI} className="flex items-center gap-1 shrink-0">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#3F7FE5] flex items-center justify-center shrink-0 shadow-[inset_0_-1px_1px_rgba(0,0,0,0.14)]">
                      <Check size={9} className="text-white stroke-[3.5]" />
                    </div>
                    <span className="text-neutral-900 font-semibold text-[10.5px] whitespace-nowrap">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <ChevronRight size={17} className="text-neutral-900 shrink-0 stroke-[2.6] ml-3" />
          </div>

        </div>

        {/* 3. PROMOTIONAL BRIDGING CARD / ALLIANCE BENEFITS */}
        <button
          type="button"
          onClick={() => {
            setStage('benefits');
            setActiveSubTab('huodong');
            setPendingBenefitClaim(false);
            window.requestAnimationFrame(() => {
              activityScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
            });
          }}
          className="block w-full rounded-2xl overflow-hidden shadow-md cursor-pointer active:scale-[0.99] transition-transform bg-white"
        >
          <img
            src={lingquPng}
            alt={benefitClaimed ? '已领取，查看Cbest活动页' : '点击查看Cbest活动页'}
            className="block w-full h-auto"
            referrerPolicy="no-referrer"
          />
        </button>

      </div>

      {/* BENEFIT CLAIM INTERACTIVE DIALOG MODAL WITH LOGIN AUTHENTICATION */}
      {renderBenefitAuthModal()}

      {/* CUSTOMER SERVICE SECONDARY SUB-PAGE (二级页面) */}
      {showCSModal && (
        <div className="absolute inset-0 bg-white z-60 flex flex-col animate-fadeIn">
          <PageTitleHeader
            title="客服咨询"
            onBack={() => setShowCSModal(false)}
            sticky={false}
            border
            className="shrink-0 z-10"
          />

          <div className="flex-1 overflow-y-auto scrollbar-none px-5 pt-8 pb-10 text-center space-y-5">
            <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto border border-blue-100">
              <Headphones size={24} />
            </div>

            <div className="space-y-1.5">
              <h4 className="font-extrabold text-[15px] text-neutral-900">官方赛事在线客服</h4>
              <p className="text-[11px] text-neutral-500 font-semibold leading-relaxed px-2">
                当前排队咨询人数较多。如果是关于退改问题，本场可在票档详情须知中查看。如有紧急事宜，可拨打客服热线：
              </p>
              <p className="text-[15px] font-black text-blue-600 font-mono pt-2">
                400-820-8820
              </p>
            </div>

            <button
              onClick={() => setShowCSModal(false)}
              className="w-full py-3 bg-neutral-900 hover:bg-black text-white text-[12px] font-black tracking-wide rounded-2xl active:scale-95 transition-all cursor-pointer"
            >
              我知道了
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
