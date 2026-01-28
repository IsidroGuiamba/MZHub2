
import { SubscriptionPlan, SubscriptionTier, Business, Post } from './types';

export const CATEGORIES = [
  'Restaurantes', 'Barbearias', 'Salões de Beleza', 'Mecânicos',
  'Costureiras', 'Canalizadores', 'Electricistas', 'Clínicas',
  'Educação', 'Tecnologia', 'Vendedores Ambulantes', 'Lojas Físicas'
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  { 
    id: 'basic', 
    tier: SubscriptionTier.BASIC,
    name: 'Perfil Profissional', 
    price: 350, 
    durationDays: 30,
    features: ['Perfil Landing Page', 'Botões de Contacto', 'Aparecer no Mapa', 'Postagens Normais']
  },
  { 
    id: 'pro', 
    tier: SubscriptionTier.PRO,
    name: 'Negócio Digital', 
    price: 750, 
    durationDays: 30,
    features: ['Tudo do Básico', 'Galeria de Fotos', 'Avaliações Ativas', 'Destaque no Feed', 'Posts Promocionais']
  },
  { 
    id: 'premium', 
    tier: SubscriptionTier.PREMIUM,
    name: 'Meu Site MZHub', 
    price: 1500, 
    durationDays: 30,
    features: ['Tudo do Pro', 'Site Próprio (URL)', 'Páginas Internas', 'Editor de Cores', 'SEO Otimizado', 'Suporte Prioritário']
  }
];

export const MOCK_BUSINESSES: Business[] = [
  {
    id: 'b1',
    ownerId: 'u2',
    name: 'Corte Real Maputo',
    category: 'Barbearias',
    description: 'A melhor barbearia da cidade. Estilo e tradição desde 2015.',
    rating: 4.8,
    reviewCount: 124,
    tier: SubscriptionTier.PRO,
    location: { 
      lat: -25.9692, 
      lng: 32.5732, 
      address: 'Av. Eduardo Mondlane, Maputo',
      neighborhood: 'Malhangalene'
    },
    image: 'https://picsum.photos/seed/barber/800/600',
    gallery: ['https://picsum.photos/seed/b1/400/300', 'https://picsum.photos/seed/b2/400/300'],
    phoneNumber: '+258840000001',
    isVerified: true
  },
  {
    id: 'b2',
    ownerId: 'u3',
    name: 'Sabor da Terra',
    category: 'Restaurantes',
    description: 'Comida tradicional moçambicana com um toque moderno.',
    rating: 4.5,
    reviewCount: 89,
    tier: SubscriptionTier.PREMIUM,
    location: { 
      lat: -25.9650, 
      lng: 32.5890, 
      address: 'Sommerschield, Maputo',
      neighborhood: 'Sommerschield'
    },
    image: 'https://picsum.photos/seed/food/800/600',
    gallery: [],
    phoneNumber: '+258840000002',
    isVerified: true,
    siteConfig: {
      layout: 'modern',
      sections: ['home', 'services', 'gallery', 'contact'],
      customSlug: 'sabor-da-terra',
      themeColor: '#ef4444'
    }
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    businessId: 'b1',
    businessName: 'Corte Real Maputo',
    businessImage: 'https://picsum.photos/seed/barber/100/100',
    content: 'Grande promoção de Sexta-feira! Todos os cortes com 20% de desconto. Aproveita!',
    media: 'https://picsum.photos/seed/barber-promo/600/400',
    likes: 45,
    date: '2023-10-27T10:00:00Z',
    type: 'PROMO',
    isBoosted: true
  }
];
