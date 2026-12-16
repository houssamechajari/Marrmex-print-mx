import { useEffect, useId, useRef, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, X } from 'lucide-react';
import { DELIVERY_OPTIONS, buildWhatsAppUrl, type DeliveryOption } from '../config/site';
import type { Product } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface OrderModalProps {
  product: Product | null;
  onClose: () => void;
}

export function OrderModal({ product, onClose }: OrderModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [deliveryType, setDeliveryType] = useState<DeliveryOption>(DELIVERY_OPTIONS[0]);
  const [designNote, setDesignNote] = useState('');
  const [nameError, setNameError] = useState('');
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!product) return;

    setQuantity(1);
    setSelectedSize(product.sizes?.[1] ?? product.sizes?.[0] ?? 'M');
    setNameError('');
    setCopied(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const estimatedTotal = product.priceMxn * quantity;
  const trimmedName = customerName.trim();
  const trimmedNote = designNote.trim();

  const productLabel = product.sizes
    ? `${product.name} (Talla ${selectedSize})`
    : product.name;

  const formattedMessage = [
    'Hola MARRMEX PRINT MX, quiero hacer un pedido:',
    `- Nombre: ${trimmedName || '[Tu nombre]'}`,
    `- Producto: ${productLabel}`,
    `- Cantidad: ${quantity} pieza(s)`,
    `- Total estimado: $${estimatedTotal.toLocaleString('es-MX')} MXN (más envío si aplica)`,
    `- Entrega: ${deliveryType}`,
    `- Idea de diseño: ${trimmedNote || 'Por definir en el chat'}`,
    'Enseguida te envío mi imagen o logo por aquí.',
  ].join('\n');

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  const handleWhatsAppClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!trimmedName) {
      event.preventDefault();
      setNameError('Escribe tu nombre para incluirlo en tu pedido.');
      nameInputRef.current?.focus();
    }
  };

  const handleCopyMessage = async () => {
    if (!trimmedName) {
      setNameError('Escribe tu nombre antes de copiar el resumen del pedido.');
      nameInputRef.current?.focus();
      return;
    }

    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl">
        <div
          className="h-1 w-full bg-gradient-to-r from-[#0284C7] via-[#DB2777] to-[#EAB308]"
          aria-hidden="true"
        />

        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-100 bg-white px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              Personalizar pedido
            </p>
            <h2 id={titleId} className="font-display text-lg font-bold text-slate-900">
              {product.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de pedido"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          {/* Selected Product Summary */}
          <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
            <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
              <ResilientImage
                src={product.imageSrc}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                className="h-full w-full object-cover"
                containerClassName="h-full w-full"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-500">{product.categoryLabel}</p>
              <p className="truncate font-display text-base font-semibold text-slate-900">
                {product.name}
              </p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#0284C7]">
                ${product.priceMxn} MXN / pieza
              </p>
            </div>
          </div>

          {/* Customer Name */}
          <div>
            <label
              htmlFor="order-customer-name"
              className="block text-sm font-semibold text-slate-900"
            >
              Tu nombre <span className="text-[#0284C7]">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="order-customer-name"
              type="text"
              value={customerName}
              onChange={(event) => {
                setCustomerName(event.target.value);
                if (nameError && event.target.value.trim()) {
                  setNameError('');
                }
              }}
              placeholder="Ej. Ana López"
              autoComplete="name"
              aria-invalid={Boolean(nameError)}
              className={`mt-1.5 min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-0 ${
                nameError
                  ? 'border-red-600 focus-visible:outline-red-600'
                  : 'border-slate-300 focus-visible:border-[#0284C7] focus-visible:outline-sky-600'
              }`}
            />
            {nameError && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {nameError}
              </p>
            )}
          </div>

          {/* Optional Size Selector for T-Shirts */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <span className="block text-sm font-semibold text-slate-900">Talla</span>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isSelected}
                      className={`min-h-[44px] cursor-pointer rounded-lg border text-sm font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#0284C7] bg-[#0284C7] text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity & Real-Time Total */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center">
            <div>
              <span className="block text-sm font-semibold text-slate-900">Cantidad</span>
              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                  aria-label="Disminuir cantidad"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-900 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>

                <input
                  type="number"
                  min={1}
                  max={999}
                  aria-label="Cantidad de piezas"
                  value={quantity}
                  onChange={(event) => {
                    const parsed = Number.parseInt(event.target.value, 10);
                    if (!Number.isNaN(parsed) && parsed >= 1) {
                      setQuantity(Math.min(999, parsed));
                    } else if (event.target.value === '') {
                      setQuantity(1);
                    }
                  }}
                  className="h-11 w-16 rounded-lg border border-slate-300 bg-white text-center text-base font-semibold tabular-nums text-slate-900"
                />

                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.min(999, prev + 1))}
                  aria-label="Aumentar cantidad"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-900 transition-colors hover:bg-slate-100"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="sm:text-right">
              <span className="block text-xs font-medium uppercase tracking-wider text-slate-500">
                Total estimado
              </span>
              <p className="font-display mt-1 text-2xl font-bold tabular-nums text-slate-900">
                ${estimatedTotal.toLocaleString('es-MX')} MXN
              </p>
              <span className="text-xs text-slate-500">Más envío si aplica</span>
            </div>
          </div>

          {quantity >= 10 && (
            <p className="text-xs font-medium text-[#15803D]">
              A partir de 10 piezas manejamos precio especial de mayoreo. Te aplicamos el descuento
              directamente en WhatsApp.
            </p>
          )}

          {/* Delivery Type */}
          <fieldset>
            <legend className="text-sm font-semibold text-slate-900">Tipo de entrega</legend>
            <div className="mt-2 space-y-2">
              {DELIVERY_OPTIONS.map((option) => {
                const isSelected = deliveryType === option;
                return (
                  <label
                    key={option}
                    className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                      isSelected
                        ? 'border-[#0284C7] bg-sky-50/70 font-medium text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery-type"
                      value={option}
                      checked={isSelected}
                      onChange={() => setDeliveryType(option)}
                      className="h-4 w-4 accent-[#0284C7]"
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Optional Design Note */}
          <div>
            <label
              htmlFor="order-design-note"
              className="block text-sm font-semibold text-slate-900"
            >
              Nota de diseño <span className="font-normal text-slate-500">(opcional)</span>
            </label>
            <textarea
              id="order-design-note"
              rows={3}
              value={designNote}
              onChange={(event) => setDesignNote(event.target.value)}
              placeholder="Ej. Quiero poner una foto y una frase de cumpleaños"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#0284C7] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-sky-600"
            />
          </div>

          {/* Primary WhatsApp CTA + Copy fallback */}
          <div className="space-y-2.5 border-t border-slate-100 pt-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#166534] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Enviar pedido por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                  <span>Resumen copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copiar resumen del pedido</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
