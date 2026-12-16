import { ArrowDown, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  const quoteWhatsAppUrl = buildWhatsAppUrl(
    'Hola MARRMEX PRINT MX, quiero cotizar un pedido personalizado.'
  );

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Copy & Primary Conversion Actions */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-[#0284C7]">
              Sublimación y regalos personalizados · Huajuapan de León, Oaxaca
            </p>

            <h1
              className="font-display mt-3 font-bold tracking-tight text-slate-900"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.35rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              Productos personalizados en Huajuapan de León, Oaxaca
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Tazas, gorras y playeras sublimadas desde $80 MXN. Elige tu producto, calcula tu
              total y confirma tu diseño directamente por WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#catalogo"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0284C7] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#0369A1] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                <span>Ver catálogo</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={quoteWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#15803D] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#166534] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Cotizar por WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-5">
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-slate-600">
                <span>Envíos rápidos a Oaxaca y Puebla</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Envíos a todo México</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Pedidos desde 1 pieza o mayoreo</span>
              </p>
            </div>
          </div>

          {/* Right column: Studio Product Showcase */}
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <ResilientImage
                src={SITE_CONFIG.heroImage}
                alt="Taza, gorra y playera personalizadas por sublimación en el taller de MARRMEX PRINT MX"
                fallbackTitle="MARRMEX PRINT MX — Sublimación personalizada"
                loading="eager"
                className="aspect-[4/3] h-full w-full object-cover"
                containerClassName="aspect-[4/3] h-full w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
