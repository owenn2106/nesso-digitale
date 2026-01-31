import Image from "next/image";
import { Button } from "@/app/components/ui/button";
import { BrandLogo } from "@/app/components/ui/brand-logo";
import { ArrowUpRight } from "lucide-react";

const brands = [
  {
    name: "Niscala.io",
    logo: "/logos/niscala.svg",
    variant: "outlined" as const,
  },
  { name: "SAMTIV", logo: "/logos/samtiv.svg" as const },
  { name: "IEA", logo: "/logos/iea.svg" as const },
  { name: "Slavica", logo: "/logos/slavica.svg" as const },
  { name: "Unica", logo: "/logos/unica.svg" as const },
  { name: "Boking", logo: "/logos/boking.svg" as const },
];

function GridPattern() {
  return (
    <div className="pointer-events-none absolute -bottom-16 -right-16 h-[500px] w-[500px] opacity-40">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Vertical lines */}
        {[...Array(9)].map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 40}
            y1="0"
            x2={i * 40}
            y2="320"
            stroke="#d4d4d4"
            strokeWidth="1"
          />
        ))}
        {/* Horizontal lines */}
        {[...Array(9)].map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 40}
            x2="320"
            y2={i * 40}
            stroke="#d4d4d4"
            strokeWidth="1"
          />
        ))}
      </svg>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-white">
      <div className="container mx-auto grid min-h-screen items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-8 lg:py-0">
        <div className="z-10 space-y-8">
          <h1 className="text-5xl leading-[0.95] tracking-tight text-neutral-900 md:text-6xl lg:text-7xl xl:text-8xl">
            <span className="block font-bold">NESSO DIGITALE</span>
            <span className="block font-extralight">LAB</span>
          </h1>

          <hr className="w-full text-gray-200" />

          <div className="pt-6">
            <Button variant="outline" size="md">
              Prenota una Consulenza
              <ArrowUpRight className="ml-2 h-6 w-6" />
            </Button>
          </div>

          <div className="pt-4">
            <p className="mb-4 text-sm font-medium text-neutral-500">
              Brands that work with us
            </p>
            <div className="flex flex-wrap gap-3">
              {brands.map((brand) => (
                <BrandLogo
                  key={brand.name}
                  logo={brand.logo}
                  name={brand.name}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center lg:justify-end">
          <div className="relative">
            <Image
              src="/hero-sphere.svg"
              alt="3D Metallic Sphere representing digital innovation"
              width={600}
              height={600}
              className="relative z-10 h-auto w-full max-w-md lg:max-w-lg xl:max-w-xl"
              priority
            />
            <GridPattern />
          </div>
        </div>
      </div>
    </section>
  );
}
