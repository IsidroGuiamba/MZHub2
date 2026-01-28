
export enum UserRole {
  USER = 'USER',
  BUSINESS = 'BUSINESS',
  ADMIN = 'ADMIN'
}

export enum SubscriptionTier {
  FREE = 'FREE',
  BASIC = 'BASIC',
  PRO = 'PRO',
  PREMIUM = 'PREMIUM'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  tier: SubscriptionTier;
  avatar?: string;
  isBusinessActive?: boolean;
}

export interface BusinessSiteConfig {
  layout: 'default' | 'modern' | 'minimal';
  sections: string[]; // ['home', 'services', 'gallery', 'contact']
  customSlug?: string; // mzhub.co.mz/p/nome-do-negocio
  themeColor?: string;
}

export interface Business {
  id: string;
  ownerId: string;
  name: string;
  category: string;
  description: string;
  rating: number;
  reviewCount: number;
  tier: SubscriptionTier;
  location: {
    lat: number;
    lng: number;
    address: string;
    neighborhood: string;
  };
  image: string;
  gallery: string[];
  phoneNumber: string;
  isVerified: boolean;
  subscriptionExpires?: string;
  siteConfig?: BusinessSiteConfig;
}

export interface Post {
  id: string;
  businessId: string;
  businessName: string;
  businessImage: string;
  content: string;
  media?: string;
  likes: number;
  date: string;
  type: 'PROMO' | 'JOB' | 'UPDATE';
  isBoosted?: boolean;
}

export interface SubscriptionPlan {
  id: string;
  tier: SubscriptionTier;
  name: string;
  price: number;
  durationDays: number;
  features: string[];
}
