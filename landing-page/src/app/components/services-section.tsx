import { ArrowUpRight } from "lucide-react";

export function ServicesSection() {
  return (
    <section id="servizi" className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-start">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl lg:text-5xl">
            <span className="relative inline-block">
              I nostri servizi
              <span className="absolute -bottom-1 left-0 h-1 w-48 bg-blue" />
            </span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-neutral-600 lg:text-lg">
            Questi servizi sono progettati per aiutare i clienti a costruire e
            far crescere il proprio brand attraverso strategie creative e
            soluzioni digitali innovative.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Card 1 - Progetti su misura */}
          <div className="group relative overflow-hidden rounded-2xl border border-neutral-100 hover:border-[#2563eb] bg-neutral-100 shadow-sm transition-shadow hover:shadow-md">
            <div className="p-8">
              <div className="mb-6 flex items-start justify-between">
                <h3 className="text-xl font-semibold text-neutral-900 md:text-2xl">
                  Progetti su misura
                </h3>
                <ArrowUpRight className="h-6 w-6 text-blue transition-transform hidden group-hover:block" />
              </div>
              <div className="rounded-xl bg-white p-5">
                <p className="text-base leading-relaxed text-neutral-600">
                  Progettiamo e sviluppiamo applicazioni web e gestionali
                  personalizzate, costruite sulle reali esigenze del tuo
                  business.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 - Team on-demand */}
          <div className="group relative overflow-hidden rounded-2xl border border-neutral-100 hover:border-[#2563eb] bg-neutral-100 shadow-sm transition-shadow hover:shadow-md">
            <div className="p-8">
              <div className="mb-6 flex items-start justify-between">
                <h3 className="text-xl font-semibold text-neutral-900 md:text-2xl">
                  Team on-demand
                </h3>
                <ArrowUpRight className="h-6 w-6 text-blue transition-transform hidden group-hover:block" />
              </div>
              <div className="rounded-xl bg-neutral-50 p-5">
                <p className="text-base leading-relaxed text-neutral-600">
                  Rafforza il tuo team con sviluppatori e DevOps esperti, pronti
                  a integrarsi rapidamente nei tuoi processi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
