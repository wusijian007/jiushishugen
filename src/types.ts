export interface TicketEvent {
  id: string;
  title: string;
  date: string;
  location?: string;
  address?: string;
  services?: string[];
  detailsImage?: string;
  price: number;
  originalPrice?: number;
  category: string; // 推荐, 场馆, 票务, 莓塔甄选, 商城, etc.
  image: string;
  badge?: string;
  badgeColor?: string; // bg hex or tailwind class
  status?: 'selling' | 'hot' | 'soldout' | 'presale';
  subText?: string;
  vipDetails?: string;
  description?: string;
}

export interface BannerPromo {
  id: string;
  title: string;
  subtitle: string;
  tag?: string;
  matchInfo?: string;
  image: string;
  color?: string;
}

export interface MyTicket {
  id: string;
  event: TicketEvent;
  seat: string;
  purchaseDate: string;
  barcodeValue: string;
  status: 'active' | 'used';
}

