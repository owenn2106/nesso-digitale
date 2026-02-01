import Image from "next/image";

const valuePropositions = [
  {
    title: "Integrazione sito web e CRM",
    description:
      "Sincronizzazione automatica dei lead e tempi di risposta ridotti da ore a pochi minuti.",
    position: "left-top",
  },
  {
    title: "Automazione dei report di vendita mensili",
    description:
      "Tempo di reporting ridotto del 70%, con un risparmio di circa 40 ore uomo al mese.",
    position: "left-bottom",
  },
  {
    title: "Gestionale leggero su misura",
    description:
      "Processi centralizzati e attività amministrative quotidiane ridotte del 50%.",
    position: "right",
  },
];

export function TransformationSection() {
  return (
    <section id="trasformazione" className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-start">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl lg:text-5xl">
            <span className="relative inline-block">
              <span className="relative">
                La trasfor
                <span className="absolute -bottom-1 left-0 h-1 w-full bg-blue" />
              </span>
              mazione digitale in azione
            </span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-neutral-500 lg:text-lg">
            Dai processi manuali a quelli automatizzati: esempi concreti di come
            aiutiamo i nostri clienti a semplificare il lavoro quotidiano,
            ridurre gli errori e ottenere risultati misurabili.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12 items-center">
          {/* Left Column - Two value props */}
          <div className="flex flex-col gap-12 lg:gap-16">
            {valuePropositions
              .filter((v) => v.position.startsWith("left"))
              .map((item, index) => (
                <div key={index} className="max-w-sm">
                  <h3 className="mb-3 text-lg font-bold text-neutral-900 md:text-xl">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-500 md:text-base">
                    {item.description}
                  </p>
                </div>
              ))}
          </div>

          {/* Center - Image */}
          <div className="flex justify-center order-first lg:order-none">
            <div className="relative w-full max-w-md aspect-[4/3]">
              <Image
                src="/values.png"
                alt="Team collaborating on digital transformation"
                fill
                className="object-contain object-center"
              />
            </div>
          </div>

          {/* Right Column - One value prop */}
          <div className="flex flex-col justify-center">
            {valuePropositions
              .filter((v) => v.position === "right")
              .map((item, index) => (
                <div key={index} className="max-w-sm lg:ml-auto">
                  <h3 className="mb-3 text-lg font-bold text-neutral-900 md:text-xl">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-500 md:text-base">
                    {item.description}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
