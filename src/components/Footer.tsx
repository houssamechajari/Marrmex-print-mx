import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

export function Footer() {
  const contactWhatsAppUrl = buildWhatsAppUrl(
    'Hola MARRMEX PRINT MX, tengo una duda sobre un pedido personalizado.'
  );

  return (
    <footer
      id="contacto"
      className="scroll-mt-20 border-t border-slate-200 bg-white"
    >
      <div
        className="h-[3px] w-full bg-gradient-to-r from-[#0284C7] via-[#DB2777] to-[#EAB308]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Info */}
          <div className="md:col-span-5">
            <a href="#" aria-label={SITE_CONFIG.brandName} className="inline-block">
              <img
                src={SITE_CONFIG.logoSrc}
                alt={SITE_CONFIG.brandName}
                className="h-14 w-auto object-contain"
              />
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={contactWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#166534] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Location, Phone & Hours */}
          <div className="space-y-4 md:col-span-4">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
              Ubicación y contacto
            </h2>

            <div className="flex items-start gap-2.5 text-sm text-slate-700">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              <span>{SITE_CONFIG.location}</span>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-slate-700">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              <a
                href={contactWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium tabular-nums text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-[#0284C7]"
              >
                WhatsApp: {SITE_CONFIG.whatsappDisplay}
              </a>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-slate-700">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-[#0284C7]"
              >
                {SITE_CONFIG.email}
              </a>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-slate-700">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              <span>{SITE_CONFIG.hours}</span>
            </div>
          </div>

          {/* Navigation & Socials */}
          <div className="space-y-4 md:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
              Redes y enlaces
            </h2>

            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <a href="#catalogo" className="transition-colors hover:text-slate-950">
                  Catálogo de productos
                </a>
              </li>
              <li>
                <a href="#como-comprar" className="transition-colors hover:text-slate-950">
                  Cómo comprar
                </a>
              </li>
              <li>
                <a href="#envios" className="transition-colors hover:text-slate-950">
                  Entregas y envíos
                </a>
              </li>
              <li>
                <a href="#testimonios" className="transition-colors hover:text-slate-950">
                  Testimonios
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-[#1877F2] underline decoration-blue-200 underline-offset-4 transition-colors hover:text-[#145DBB] hover:decoration-[#145DBB]"
                >
                  <FacebookIcon className="h-4 w-4 shrink-0" />
                  <span>Facebook</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-[#E1306C] underline decoration-pink-200 underline-offset-4 transition-colors hover:text-[#B82055] hover:decoration-[#B82055]"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  <span>Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-100 pt-6">
          <p className="text-xs text-slate-500">
            © 2026 MARRMEX PRINT MX. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
