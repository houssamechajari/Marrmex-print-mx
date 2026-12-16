import { MessageCircle, Quote } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/site';

interface Testimonial {
  id: string;
  customerName: string;
  city: string;
  productPurchased: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'huajuapan',
    customerName: 'Mariana Cortés',
    city: 'Huajuapan de León, Oaxaca',
    productPurchased: '12 tazas personalizadas normales',
    quote:
      'Pedimos doce tazas con el logotipo de nuestra cafetería y quedaron con colores muy nítidos. Nos las entregaron el mismo día en Huajuapan, listas para usar.',
  },
  {
    id: 'puebla',
    customerName: 'Alejandro Méndez',
    city: 'Puebla de Zaragoza, Puebla',
    productPurchased: 'Taza mágica y gorra personalizada',
    quote:
      'Encargué una taza mágica y una gorra para el cumpleaños de mi hermano. El envío llegó a Puebla de Zaragoza en dos días bien protegido y el diseño se revela clarísimo.',
  },
  {
    id: 'oaxaca-juarez',
    customerName: 'Valeria Ramírez',
    city: 'Oaxaca de Juárez, Oaxaca',
    productPurchased: '15 playeras personalizadas',
    quote:
      'Mandamos hacer playeras para un evento escolar en Oaxaca de Juárez. La tela es fresca, las tallas coincidieron exacto y todo se coordinó muy rápido por WhatsApp.',
  },
  {
    id: 'cuernavaca',
    customerName: 'Roberto Salazar',
    city: 'Cuernavaca, Morelos',
    productPurchased: 'Tazas con asa de corazón',
    quote:
      'Tenía duda por el envío hasta Cuernavaca, pero me mandaron foto antes de empacar y número de guía. Llegaron intactas y quedaron perfectas como recuerdos.',
  },
];

export function TestimonialsSection() {
  const quoteWhatsAppUrl = buildWhatsAppUrl(
    'Hola MARRMEX PRINT MX, vi las opiniones de sus clientes y quiero cotizar un pedido personalizado.'
  );

  return (
    <section
      id="testimonios"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#0284C7]">
              Clientes satisfechos
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Lo que opinan quienes ya recibieron su pedido
            </h2>
          </div>

          <a
            href={quoteWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#166534] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Hacer mi pedido</span>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-xs text-slate-500">
                  <span className="font-semibold uppercase tracking-wider text-[#0284C7]">
                    {item.city}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-slate-300">
                    ·
                  </span>
                  <span className="font-medium text-slate-600">{item.productPurchased}</span>
                </p>

                <Quote
                  className="h-5 w-5 shrink-0 text-slate-300"
                  aria-hidden="true"
                />
              </div>

              <blockquote className="mt-4 text-base leading-relaxed text-slate-700">
                “{item.quote}”
              </blockquote>

              <div className="mt-auto pt-5">
                <p className="border-t border-slate-200/80 pt-4 font-display text-sm font-semibold text-slate-900">
                  {item.customerName}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
