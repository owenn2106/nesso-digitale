import Image from "next/image";

export function AboutSection() {
  return (
    <section id="chi-siamo" className="bg-neutral-100 py-20 lg:py-28">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <h2 className="mb-12 text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl lg:mb-16 lg:text-5xl">
          <span className="relative inline-block">
            Nesso Digitale
            <span className="absolute -bottom-1 left-0 h-1 w-48 bg-blue" />
          </span>
        </h2>

        {/* Two Column Layout */}
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left - Team Image */}
          <div className="relative">
            <Image
              src="/nesso-digitale-img.png"
              alt="Il team di Nesso Digitale"
              width={800}
              height={500}
              className="h-auto w-full rounded-sm grayscale"
            />
          </div>

          {/* Right - Content Blocks */}
          <div className="space-y-10">
            {/* Feature 1 */}
            <div>
              <h3 className="mb-3 text-xl font-semibold text-[#2563eb] md:text-2xl">
                <span className="relative inline-block">
                  Due servizi, un solo partner
                </span>
              </h3>
              <p className="text-base leading-relaxed text-neutral-600 md:text-lg">
                Sviluppiamo software su misura e forniamo sviluppatori e DevOps
                on-demand per rafforzare il tuo team.
              </p>
            </div>

            {/* Feature 2 */}
            <div>
              <h3 className="mb-3 text-xl font-semibold text-neutral-900 md:text-2xl">
                Qualità da software house, flessibilità globale
              </h3>
              <p className="text-base leading-relaxed text-neutral-600 md:text-lg">
                Un approccio ibrido che unisce standard da software house e una
                rete internazionale di talenti.
              </p>
            </div>

            {/* Feature 3 */}
            <div>
              <h3 className="mb-3 text-xl font-semibold text-neutral-900 md:text-2xl">
                Focus totale sul tuo business
              </h3>
              <p className="text-base leading-relaxed text-neutral-600 md:text-lg">
                Un referente locale e un team globale lavorano insieme per
                trasformare le esigenze in soluzioni.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
