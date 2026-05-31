import { TicketEvent, BannerPromo } from './types';
import footballBanner from './resources/banner001.png';

export const mockBanners: BannerPromo[] = [
  {
    id: 'banner-01',
    title: '观赛领专属权益',
    subtitle: '好礼一键解锁',
    tag: '中超联赛',
    matchInfo: '上海申花 vs. 天津津门虎',
    image: footballBanner,
    color: 'from-blue-700/90 via-[#0A1128]/95 to-[#050B14]'
  },
  {
    id: 'banner-02',
    title: '急速狂飙 引擎轰鸣',
    subtitle: 'CHINA GT 巅峰门票限量秒杀',
    tag: '赛车大赏',
    matchInfo: '2026 CHINA GT 宁波超级大奖赛',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800',
    color: 'from-amber-600/90 via-[#1C120C]/95 to-[#0D0805]'
  }
];

export const mockEvents: TicketEvent[] = [
  {
    id: 'event-fe2026',
    title: '上海·国际汽联2026FE电动方程式世界锦标赛上海站',
    date: '2026-07-04至2026-07-05',
    location: '上海国际赛车场',
    address: '上海市嘉定区伊宁路2000号',
    price: 229,
    originalPrice: 480,
    category: '推荐',
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=600',
    badge: '热门抢票',
    badgeColor: '#EF4444',
    status: 'hot',
    subText: 'ABB FORMULA E WORLD CHAMPIONSHIP',
    vipDetails: '享VIP看台与赛车维修区入场权限 (Pit Lane Walk)',
    services: ['电子票', '实名制观演', '条件退', '不支持选座'],
    detailsImage: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1000',
    description: '上海·国际汽联2026FE电动方程式世界锦标赛上海站将于2026年7月4日至7月5日在上海国际赛车场举行。绿色、环保、高科技的电动方程式大赛，带你在极速和静音中体验纯电竞速的巅峰快感！'
  },
  {
    id: 'event-gt2026',
    title: '【宁波】2026 CHINA GT 中国超级跑车锦标赛宁波站',
    date: '2026-05-23至2026-05-24',
    location: '宁波国际赛道',
    price: 180,
    originalPrice: 380,
    category: '票务',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=600',
    badge: '热门抢票',
    badgeColor: '#EF4444',
    status: 'hot',
    subText: '小米中国超级跑车锦标赛',
    vipDetails: '享VIP看台与赛车维修区入场权限 (Pit Lane Walk)',
    description: 'CHINA GT是中国最高级别的超级跑车锦标赛，包含GT3、GTC、GT4等顶级跑车组，法拉利、保时捷、阿斯顿马丁同台竞技，赛车发烧友的年度盛大狂欢！'
  },
  {
    id: 'event-sharks2025',
    title: '【上海】2025-2026赛季上海久事男篮主场CBA常规赛',
    date: '2025-11-15至2026-03-24',
    location: '上海东方体育中心',
    price: 120,
    originalPrice: 280,
    category: '推荐',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=600',
    badge: '正在热卖',
    badgeColor: '#10B981',
    status: 'selling',
    subText: 'SHANGHAI SHARKS 男篮主场',
    vipDetails: '内场极速席，赠送限定款球迷大礼包',
    description: '上海久事大鲨鱼男篮携手超级外援，坐镇豪华上海东方体育中心。超燃主场音效，全场欢呼，期待同申城球迷共迎胜利！'
  },
  {
    id: 'event-songyun2026',
    title: '【上海】国风剧目专场《宋韵明风》· 共赴宋明风雅',
    date: '2026-06-18至2026-06-20',
    location: '上海大剧院-大剧场',
    price: 280,
    originalPrice: 480,
    category: '推荐',
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=600',
    badge: '限时优选',
    badgeColor: '#8B5CF6',
    status: 'hot',
    subText: '国风剧目专场 共赴宋明风雅',
    vipDetails: '莓塔会员专享 | 兑券购票中轴好座 [点击兑换]',
    description: '传承国风大雅，复刻大宋风骨。结合现代数字多媒体光影与传统古典器乐，上海华服乐团呈现绝伦东方美学。'
  },
  {
    id: 'event-shenhua2026',
    title: '【上海】中超联赛 2026上海绿地申花队年度会员套票',
    date: '2026-03-01至2026-11-20',
    location: '上海八万人体育场',
    price: 880,
    originalPrice: 1280,
    category: '莓塔甄选',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=600',
    badge: '官方正版',
    badgeColor: '#3B82F6',
    status: 'selling',
    subText: '上海申花主场季票',
    vipDetails: '含足协杯及亚冠精英联赛小组赛主场观赛资格',
    description: '魔都申花，主场争锋！蓝色荣耀闪耀八万人。2026赛季中超火热激战，诚邀申花球迷并肩作战，为青春与城市呐喊奋斗。'
  },
  {
    id: 'event-venue-indoor',
    title: '【场馆】上海八万人体育场·球场草坪互动游览门票',
    date: '2026-05-01至2026-12-31',
    location: '上海八万人体育场',
    price: 45,
    category: '场馆',
    image: 'https://images.unsplash.com/photo-1486282421857-91c11e50556b?auto=format&fit=crop&q=80&w=600',
    badge: '预约入场',
    badgeColor: '#10B981',
    description: '走进顶级足球圣地，零距离感受绝佳顶级草坪与专业球员更衣室，拍照录像、追寻足球梦想的最佳打卡游览项目。'
  },
  {
    id: 'event-mall-tshirt',
    title: '【商城】上海久事大鲨鱼 2025-2026 球迷官方限定纪念T恤',
    date: '现货速发',
    price: 159,
    originalPrice: 199,
    category: '商城',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600',
    badge: '折扣现货',
    badgeColor: '#EF4444',
    description: '高端速干排汗面料，前胸印刻SHARKS冲天力量猛鲨图腾，官方授权正版运动球衣，让激情在球场尽兴流淌。'
  },
  {
    id: 'event-train-basketball',
    title: '【培训】青少年篮球大师夏季集训营 (原国家队教练授课)',
    date: '2026-07-10开营',
    location: '东方体育中心室内训练馆',
    price: 1200,
    category: '培训',
    image: 'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&q=80&w=600',
    badge: '专业特训',
    badgeColor: '#F59E0B',
    description: '针对8-16岁青少年，由退役职业联赛教头亲临定制基本技巧与篮球心战特训，培养未来的运动之星。'
  }
];
