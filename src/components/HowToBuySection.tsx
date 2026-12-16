const STEPS = [
  {
    number: '01.',
    accentColor: 'text-[#0284C7]',
    title: 'Elige tu producto',
    description:
      'Revisa precios y especificaciones y haz clic en "Personalizar y comprar".',
  },
  {
    number: '02.',
    accentColor: 'text-[#BE185D]',
    title: 'Calcula tu pedido',
    description:
      'Escribe tu nombre, ajusta la cantidad y elige tu tipo de entrega.',
  },
  {
    number: '03.',
    accentColor: 'text-[#15803D]',
    title: 'Envía tu diseño por WhatsApp',
    description:
      'Se abrirá el chat con tu pedido listo; solo adjunta tu foto, logo o idea y confirmamos pago y entrega.',
  },
];

export function HowToBuySection() {
  return (
    <section
      id="como-comprar"
      className="scroll-mt-20 border-y border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[#0284C7]">
            Proceso sencillo
          </p>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Cómo comprar tu producto personalizado
          </h2>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
            >
              <span className={`font-display text-2xl font-bold tabular-nums ${step.accentColor}`}>
                {step.number}
              </span>
              <h3 className="font-display mt-3 text-xl font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
