"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Che tipo di progetti sviluppate?",
    answer:
      "Sviluppiamo applicazioni web personalizzate, gestionali aziendali, piattaforme e-commerce, integrazioni CRM e automazioni di processo. Ogni progetto è costruito su misura per le esigenze specifiche del cliente.",
  },
  {
    question: "Come funziona il servizio di team on-demand?",
    answer:
      "Forniamo sviluppatori e DevOps esperti che si integrano direttamente nel tuo team esistente. Puoi scalare le risorse in base alle necessità del progetto, senza i costi e i tempi di assunzione tradizionali.",
  },
  {
    question: "Quali tecnologie utilizzate?",
    answer:
      "Lavoriamo con le tecnologie più moderne e affidabili: React, Next.js, Node.js, TypeScript per il frontend e backend, oltre a soluzioni cloud come AWS e Vercel. Scegliamo sempre lo stack più adatto al progetto.",
  },
  {
    question: "Quanto tempo richiede un progetto tipico?",
    answer:
      "I tempi variano in base alla complessità. Un MVP può richiedere 4-8 settimane, mentre progetti più articolati possono durare 3-6 mesi. Definiamo insieme milestone chiare e aggiornamenti regolari.",
  },
  {
    question: "Offrite supporto post-lancio?",
    answer:
      "Sì, offriamo piani di manutenzione e supporto continuo per garantire che le soluzioni sviluppate rimangano performanti, sicure e aggiornate nel tempo.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-neutral-200">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-6 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-medium text-neutral-900 md:text-xl">
          {question}
        </span>
        <ChevronDown
          className={`h-5 w-5 flex-shrink-0 text-neutral-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          isOpen ? "max-h-96 pb-6" : "max-h-0"
        }`}
      >
        <p className="text-base leading-relaxed text-neutral-600">{answer}</p>
      </div>
    </div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="bg-neutral-100 py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <div className="container mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left - Header */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl lg:text-5xl">
              <span className="relative inline-block">
                Domande frequenti
                <span className="absolute -bottom-1 left-0 h-1 w-48 bg-blue" />
              </span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-600 lg:text-lg">
              Risposte alle domande più comuni sui nostri servizi e sul nostro
              modo di lavorare.
            </p>
          </div>

          {/* Right - FAQ Items */}
          <div className="divide-y-0">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
