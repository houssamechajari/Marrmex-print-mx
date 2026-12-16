import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { PRODUCTS, type Product, type ProductCategory } from '../data/products';
import { buildWhatsAppUrl } from '../config/site';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  onSelectProduct: (product: Product) => void;
}

type FilterOption = 'all' | ProductCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'tazas', label: 'Tazas' },
  { id: 'gorras', label: 'Gorras' },
  { id: 'playeras', label: 'Playeras' },
];

export function CatalogSection({ onSelectProduct }: CatalogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const filteredProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeFilter);

  const wholesaleWhatsAppUrl = buildWhatsAppUrl(
    'Hola MARRMEX PRINT MX, me interesa cotizar un pedido por mayoreo (10 piezas o más).'
  );

  return (
    <section id="catalogo" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#0284C7]">
              Catálogo de productos
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Elige tu producto y personalízalo a tu gusto
            </h2>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filtrar productos por categoría"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    isSelected
                      ? 'bg-[#0284C7] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>

        {/* Wholesale Banner */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] text-white shadow-md">
          <div
            className="h-1 w-full bg-gradient-to-r from-[#0284C7] via-[#DB2777] to-[#EAB308]"
            aria-hidden="true"
          />
          <div className="flex flex-col items-start justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Pedidos por volumen
              </p>
              <h3 className="font-display mt-1.5 text-xl font-bold text-white sm:text-2xl">
                Precios especiales de mayoreo a partir de 10 piezas
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Ideales para negocios, escuelas, recuerdos familiares, graduaciones y eventos
                especiales. Escríbenos cuántas piezas necesitas y te armamos una cotización rápida.
              </p>
            </div>

            <a
              href={wholesaleWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#166534] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Cotizar mayoreo por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
