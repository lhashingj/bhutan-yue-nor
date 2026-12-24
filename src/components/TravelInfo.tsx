import { ExternalLink, MessageCircle } from "lucide-react";
import { Eyebrow, Reveal } from "@/components/ui";
import { FACTS, FACTS_CHECKED, FAQS } from "@/lib/travel-info";
import { WHATSAPP_BASE_URL } from "@/lib/constants";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const linkClass = "inline-flex min-h-11 items-center gap-1.5 font-medium text-navy-950 underline underline-offset-4 hover:text-gold-600";

export default function TravelInfo() {
  return (
    <section id="before-you-travel" aria-labelledby="travel-title" className="bg-cream-100 py-24 sm:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>Before you travel</Eyebrow>
          <h2 id="travel-title" className="mt-4 font-display text-4xl font-bold leading-tight text-navy-950 sm:text-5xl">
            The basics, from official sources
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-800/85 sm:text-lg">
            Visa and fee rules come from Bhutan&apos;s official tourism pages, linked below and
            checked on {FACTS_CHECKED}. Rules change, so confirm before you book.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((fact, i) => (
            <Reveal
              as="li"
              key={fact.title}
              delay={i * 50}
              className="flex flex-col rounded-[1.25rem] border border-navy-950/10 bg-white p-6 shadow-sm dark:bg-cream-50"
            >
              <h3 className="font-display text-xl font-semibold text-navy-950">{fact.title}</h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-navy-800/85">{fact.text}</p>
              {fact.link && (
                <a href={fact.link.url} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-4`}>
                  Official source
                  <ExternalLink size={15} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab): {fact.link.label}</span>
                </a>
              )}
            </Reveal>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h3 className="font-display text-3xl font-bold text-navy-950">Frequently asked questions</h3>
            <p className="mt-3 text-base leading-relaxed text-navy-800/85">
              Something else? Tshewang answers every message personally.
            </p>
            <a
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent("Hello Tshewang, I have a question about travelling to Bhutan.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mt-6"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </Reveal>

          <div className="lg:col-span-8">
            {FAQS.map((f) => (
              <details key={f.q} className="faq group border-b border-navy-950/15 py-1 first:border-t">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-xl font-semibold text-navy-950 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="faq-icon shrink-0 text-2xl leading-none text-gold-600">+</span>
                </summary>
                <div className="pb-5 pr-8 text-base leading-relaxed text-navy-800/90">
                  <p>{f.a}</p>
                  {f.links && (
                    <p className="mt-2 flex flex-wrap gap-x-5">
                      {f.links.map((l) => (
                        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          {l.label}
                          <ExternalLink size={15} aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ))}
                    </p>
                  )}
                </div>
              </details>
            ))}
            <p className="mt-6 text-base text-navy-800/85">Official facts checked on {FACTS_CHECKED}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
