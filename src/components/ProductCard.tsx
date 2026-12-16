import { SlidersHorizontal } from 'lucide-react';
import type { Product } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      {/* Imagen del producto */}
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
        <ResilientImage
          src={product.imageSrc}
          alt={product.imageAlt}
          fallbackTitle={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          containerClassName="h-full w-full"
        />
      </div>

      {/* Información y acción */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold uppercase tracking-wider text-slate-500">
            {product.categoryLabel}
          </span>
          {product.highlightLabel && (
            <>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-semibold uppercase tracking-wider text-[#BE185D]">
                {product.highlightLabel}
              </span>
            </>
          )}
        </div>

        <h3 className="font-display mt-2 text-xl font-semibold leading-snug text-slate-900">
          {product.name}
        </h3>

        <p className="mt-2 flex items-baseline gap-1.5 text-slate-900">
          <span className="font-display text-2xl font-bold tabular-nums text-[#0284C7]">
            ${product.priceMxn} MXN
          </span>
          <span className="text-sm text-slate-500">/ pieza</span>
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600">
          {product.specs.map((spec) => (
            <li key={spec} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7]/70" aria-hidden="true" />
              <span>{spec}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#166534] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Personalizar y comprar</span>
          </button>
        </div>
      </div>
    </article>
  );
}
