export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}

export const SITE_CONFIG = {
  brandName: 'MARRMEX PRINT MX',
  tagline: 'Sublimación y regalos personalizados hechos en Oaxaca.',
  location: 'Fovissste 2 Sección, Huajuapan de León, Oaxaca, México.',
  cityShort: 'Heroica Ciudad de Huajuapan de León, Oaxaca',
  hours: 'Lunes a Sábado de 9:00 a 19:00 hrs',
  whatsappNumber: '5212213276563',
  whatsappDisplay: '221 327 6563',
  email: 'marrmex@outlook.com',
  social: {
    facebook:
      'https://www.facebook.com/people/Marrmex-Print-Mx/61560507995052/?rdid=TuAH2vPAjMJXZIXs&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F17a87WeZ8m%2F',
    instagram: 'https://www.instagram.com/marrmexprintmx?igsh=aGxhZ2ZjMWZhMHVi',
  },
  logoSrc: withBase('assets/aistudio/logo-marrmex-oGCoGR5F_c44c640f.png'),
  heroImage: withBase('src/assets/images/hero_sublimation_studio_1795150143005.jpg'),
} as const;

export interface ShippingDestination {
  id: string;
  city: string;
  region: string;
  deliveryLabel: string;
  imageSrc: string;
  imageAlt: string;
}

export const SHIPPING_DESTINATIONS: ShippingDestination[] = [
  {
    id: 'huajuapan',
    city: 'Huajuapan de León',
    region: 'Oaxaca',
    deliveryLabel: 'Entrega local directa',
    imageSrc: withBase('src/assets/images/destino_huajuapan_oaxaca_1795150825041.jpg'),
    imageAlt: 'Centro de Heroica Ciudad de Huajuapan de León, Oaxaca',
  },
  {
    id: 'puebla',
    city: 'Puebla de Zaragoza',
    region: 'Puebla',
    deliveryLabel: 'Envío rápido · 1 a 3 días hábiles',
    imageSrc: withBase('src/assets/images/destino_puebla_zaragoza_1795150824872.jpg'),
    imageAlt: 'Centro histórico de Puebla de Zaragoza, México',
  },
  {
    id: 'oaxaca',
    city: 'Oaxaca',
    region: 'Oaxaca de Juárez y Valles Centrales',
    deliveryLabel: 'Envío rápido · 1 a 3 días hábiles',
    imageSrc: withBase('src/assets/images/destino_oaxaca_ciudad_1795150824765.jpg'),
    imageAlt: 'Templo de Santo Domingo en la ciudad de Oaxaca, México',
  },
  {
    id: 'mexico',
    city: 'Todo México',
    region: 'Envíos nacionales con guía',
    deliveryLabel: '3 a 5 días hábiles a domicilio',
    imageSrc: withBase('src/assets/images/destino_mexico_nacional_1795150824604.jpg'),
    imageAlt: 'Vista panorámica de Paseo de la Reforma y Ángel de la Independencia en México',
  },
];

export const DELIVERY_OPTIONS = [
  'Entrega local en Huajuapan de León',
  'Envío a Oaxaca o Puebla',
  'Envío nacional (México)',
] as const;

export type DeliveryOption = (typeof DELIVERY_OPTIONS)[number];

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/[^\dA-Za-z]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}
