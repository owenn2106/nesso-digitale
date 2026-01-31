import Image from "next/image";

const caseStudies = [
  {
    title: "ArchiTech Digital Design",
    description:
      "Crafted ArchiTech Application. Includes 80+ layouts and style guides.",
  },
  {
    title: "ArchiTech Digital Design",
    description:
      "Crafted ArchiTech Application. Includes 80+ layouts and style guides.",
  },
  {
    title: "ArchiTech Digital Design",
    description:
      "Crafted ArchiTech Application. Includes 80+ layouts and style guides.",
  },
];

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="bg-white py-20 lg:py-28">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-start">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl lg:text-5xl">
            <span className="relative inline-block">
              <span className="relative">
                La trasfor
                <span className="absolute -bottom-1 left-0 h-1 w-full bg-blue" />
              </span>
              mazione digitale, passo dopo
            </span>
            <br />
            passo
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-neutral-500 lg:text-lg lg:pt-2">
            Esempi pratici di automazione che semplificano le attività operative
            e migliorano le performance aziendali.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <article key={index} className="group">
              {/* Image Container */}
              <div className="relative mb-6 aspect-[4/3] overflow-hidden">
                <Image
                  src="/building.png"
                  alt={study.title}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div>
                <h3 className="mb-2 text-lg font-semibold text-neutral-900 md:text-xl">
                  {study.title} —
                </h3>
                <p className="text-sm leading-relaxed text-neutral-500 md:text-base">
                  {study.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
