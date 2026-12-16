import { MapPin, PackageCheck, Truck } from 'lucide-react';
import { SHIPPING_DESTINATIONS } from '../config/site';
import { ResilientImage } from './ResilientImage';

const SHIPPING_OPTIONS = [
  {
    icon: MapPin,
    title: 'Entrega local en Huajuapan de León',
    timing: 'Entrega directa',
    description:
      'Coordinación directa y entrega rápida en puntos acordados o domicilio.',
  },
  {
    icon: Truck,
    title: 'Envíos rápidos a Oaxaca y Puebla',
    timing: '1 a 3 días hábiles',
    description:
      'Cobertura frecuente con entrega estimada de 1 a 3 días hábiles.',
  },
  {
    icon: PackageCheck,
    title: 'Envíos a todo México',
    timing: '3 a 5 días hábiles',
    description:
      'Empaque protegido y número de guía con seguimiento hasta tu domicilio (3 a 5 días hábiles).',
  },
];

export function ShippingSection() {
  return (
    <section id="envios" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[#0284C7]">
            Entregas y envíos
          </p>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Recibe en Huajuapan, Oaxaca, Puebla o cualquier estado de México
          </h2>
        </div>

        {/* 3 Shipping Option Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {SHIPPING_OPTIONS.map((option) => {
            const Icon = option.icon;
            return (
              <article
                key={option.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0284C7]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#15803D]">{option.timing}</span>
                </div>

                <h3 className="font-display mt-4 text-lg font-semibold text-slate-900">
                  {option.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {option.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* 4 Regional & National Destination Photos */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SHIPPING_DESTINATIONS.map((dest) => (
            <figure
              key={dest.id}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-xs"
            >
              <ResilientImage
                src={dest.imageSrc}
                alt={dest.imageAlt}
                fallbackTitle={dest.city}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                containerClassName="h-full w-full"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="text-xs font-medium text-sky-300">{dest.region}</p>
                <p className="font-display text-lg font-bold leading-tight">{dest.city}</p>
                <p className="mt-0.5 text-xs text-slate-200">{dest.deliveryLabel}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-sm font-medium text-slate-600">
          Cotizamos el costo exacto de tu envío por WhatsApp antes de que realices tu pago.
        </p>
      </div>
    </section>
  );
}
