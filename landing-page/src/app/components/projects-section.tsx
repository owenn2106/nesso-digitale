"use client";

import { useState } from "react";
import Image from "next/image";
import { CarouselNav } from "@/app/components/ui/carousel";

const projects = [
  {
    title: "AC Milan App",
    description:
      "An official mobile experience crafted to bring fans closer to the club through performance-driven design and intuitive interaction.",
    tag: "Official App Milan",
    image: "/ac-milan.svg",
  },
  {
    title: "Another App",
    description: "This is another app which is for testing only",
    tag: "Official Web of Another",
    image: "/ac-milan.svg",
  },
];

export function ProjectsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(projects.length - 1, prev + 1));
  };

  const project = projects[currentIndex];

  return (
    <section id="progetti" className="bg-neutral-100 py-20 lg:py-28 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-start">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl lg:text-5xl">
            <span className="relative inline-block">
              Progetti digitali di cui siamo orgogliosi
              <span className="absolute -bottom-1 left-0 h-1 w-48 bg-blue" />
            </span>
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-neutral-500 lg:text-lg">
            Piattaforma e-commerce scalabile, progettata per offrire
            un&apos;esperienza utente fluida e pagamenti sicuri.
          </p>
        </div>

        {/* Project Showcase */}
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          {/* Left Content */}
          <div className="flex flex-col gap-8 lg:w-2/5">
            <div>
              <h3 className="mb-4 text-2xl font-bold text-neutral-900 md:text-3xl">
                {project.title}
              </h3>
              <p className="text-base leading-relaxed text-neutral-600 lg:text-lg">
                {project.description}
              </p>
            </div>

            {/* Tag and Navigation */}
            <div className="flex items-center gap-4">
              <div className="px-4 py-2 bg-neutral-200 rounded-full">
                {project.tag}
              </div>
              <CarouselNav
                onPrev={handlePrev}
                onNext={handleNext}
                disablePrev={currentIndex === 0}
                disableNext={currentIndex === projects.length - 1}
              />
            </div>
          </div>

          {/* Right - Phone Mockup */}
          <div className="relative lg:w-2/5">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={project.image}
                alt={`${project.title} - Mobile app mockup`}
                fill
                className="object-contain object-center"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
