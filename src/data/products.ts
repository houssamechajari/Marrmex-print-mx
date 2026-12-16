import { withBase } from '../config/site';

export type ProductCategory = 'tazas' | 'gorras' | 'playeras';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  priceMxn: number;
  highlightLabel?: string;
  specs: string[];
  description: string;
  /**
   * Para usar tus propias fotos locales, guarda tus archivos en /public/images/
   * y actualiza esta ruta (ej. withBase('images/taza-normal.jpg')).
   */
  imageSrc: string;
  imageAlt: string;
  sizes?: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'taza-normal',
    name: 'Taza personalizada normal',
    category: 'tazas',
    categoryLabel: 'Cerámica 11 oz',
    priceMxn: 80,
    specs: [
      'Cerámica blanca de 11 oz',
      'Impresión nítida y duradera',
      'Ideal para uso diario',
    ],
    description:
      'Taza clásica de cerámica blanca lista para estampar tu foto, logotipo, frase o ilustración favorita a todo color.',
    imageSrc: withBase('src/assets/images/product_taza_normal_1795150142833.jpg'),
    imageAlt: 'Taza blanca personalizada de cerámica de 11 oz con diseño sublimado a todo color',
  },
  {
    id: 'taza-corazon',
    name: 'Taza personalizada con asa de corazón',
    category: 'tazas',
    categoryLabel: 'Cerámica 11 oz',
    priceMxn: 100,
    highlightLabel: 'Para regalar',
    specs: [
      'Cerámica de 11 oz con asa en forma de corazón',
      'Acabado brillante',
      'Perfecta para parejas y fechas especiales',
    ],
    description:
      'Un detalle especial con asa moldeada en forma de corazón y superficie brillante de alta definición para cumpleaños o aniversarios.',
    imageSrc: withBase('src/assets/images/product_taza_corazon_1795150142824.jpg'),
    imageAlt: 'Taza blanca de cerámica de 11 oz con asa en forma de corazón y diseño personalizado',
  },
  {
    id: 'taza-magica',
    name: 'Taza personalizada mágica',
    category: 'tazas',
    categoryLabel: 'Efecto térmico 11 oz',
    priceMxn: 120,
    highlightLabel: 'Más pedida',
    specs: [
      'Capacidad de 11 oz',
      'Acabado negro mate en frío',
      'Revela tu foto o diseño al agregar bebida caliente',
    ],
    description:
      'Sorprende al servir café o té caliente: su recubrimiento negro mate desaparece con el calor para descubrir tu diseño oculto.',
    imageSrc: withBase('src/assets/images/product_taza_magica_1795150143494.jpg'),
    imageAlt: 'Taza mágica negra mate de 11 oz revelando una ilustración a color con bebida caliente',
  },
  {
    id: 'gorra-personalizada',
    name: 'Gorra personalizada',
    category: 'gorras',
    categoryLabel: 'Accesorios',
    priceMxn: 100,
    specs: [
      'Corte cómodo con ajuste trasero',
      'Frente sublimable de alta definición',
      'Ideal para negocios, eventos o uso personal',
    ],
    description:
      'Gorra con panel frontal blanco de gran nitidez para lucir el logotipo de tu marca, equipo escolar o diseño personal.',
    imageSrc: withBase('src/assets/images/product_gorra_sublimada_1795150143141.jpg'),
    imageAlt: 'Gorra sublimada con frente blanco estampado a color y malla trasera ajustable',
  },
  {
    id: 'playera-personalizada',
    name: 'Playera personalizada',
    category: 'playeras',
    categoryLabel: 'Textil sublimado',
    priceMxn: 150,
    specs: [
      'Tela ligera y cómoda con estampado de alta durabilidad',
      'Tallas disponibles: CH, M, G, EG',
      'Para foto, frase o logo',
    ],
    description:
      'Playera fresca con tinta integrada directamente en la fibra para que no se cuartee ni pierda color con las lavadas.',
    imageSrc: withBase('src/assets/images/product_playera_sublimada_1795150143092.jpg'),
    imageAlt: 'Playera blanca ligera con estampado personalizado a todo color por sublimación',
    sizes: ['CH', 'M', 'G', 'EG'],
  },
];
