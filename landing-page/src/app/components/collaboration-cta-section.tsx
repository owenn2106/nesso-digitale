import { ArrowUpRight } from "lucide-react";

export function CollaborationCTASection() {
  return (
    <section id="contatti" className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-6">
        {/* CTA Card */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-blue bg-neutral-100">
          {/* Grid Pattern - Right Side */}
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 hidden w-1/3 lg:block">
            <div className="h-full w-full">
              {/* Horizontal lines */}
              <div className="absolute inset-0 flex flex-col justify-between py-8">
                {[...Array(6)].map((_, i) => (
                  <div key={`h-${i}`} className="h-px w-full bg-neutral-200" />
                ))}
              </div>
              {/* Vertical lines */}
              <div className="absolute inset-0 flex justify-between px-8">
                {[...Array(5)].map((_, i) => (
                  <div key={`v-${i}`} className="h-full w-px bg-neutral-200" />
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 px-8 py-16 lg:px-16 lg:py-24">
            <div className="mx-auto max-w-2xl text-center">
              {/* Availability Badge */}
              <p className="mb-4 text-sm font-medium tracking-wide text-neutral-600">
                Attualmente disponibili per nuovi progetti
              </p>

              {/* Main Heading */}
              <h2 className="mb-6 text-3xl font-light tracking-tight text-blue md:text-4xl lg:text-5xl">
                Interessato a collaborare con noi?
              </h2>

              {/* Description */}
              <p className="mb-10 text-base leading-relaxed text-neutral-500 lg:text-lg">
                Aiutiamo aziende e team a progettare e sviluppare soluzioni
                digitali efficaci. Raccontaci il tuo progetto e scopriamo
                insieme come possiamo trasformare le tue idee in risultati
                concreti.
              </p>

              {/* CTA Button */}
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-blue bg-white px-8 py-4 text-base font-medium text-neutral-900 transition-all duration-300 hover:bg-blue hover:text-white"
              >
                Prenota una Consulenza
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
