import { ChevronRight } from "lucide-react";

/**
 * FaqSection — "Frequently asked questions" accordion for the product pages.
 * Answers stay in the DOM (native <details>), so search engines read them even
 * when collapsed. Styling matches the blog article FAQ block.
 */
export default function FaqSection({
  title = "Frequently asked questions",
  faqs,
}: {
  title?: string;
  faqs: { q: string; a: string }[];
}) {
  if (!faqs?.length) return null;
  return (
    <section className="mx-auto w-full max-w-[860px] px-6 py-16 md:px-12 lg:px-8 lg:py-24">
      <h2 className="text-2xl font-medium tracking-tight text-navy lg:text-[32px]">{title}</h2>
      <div className="mt-6 divide-y divide-navy/10 border-y border-navy/10">
        {faqs.map((faq) => (
          <details key={faq.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[17px] font-medium text-navy">
              <h3 className="font-medium">{faq.q}</h3>
              <ChevronRight
                size={18}
                className="mt-1 shrink-0 text-navy/40 transition-transform group-open:rotate-90"
              />
            </summary>
            <p className="mt-3 text-[16px] leading-relaxed text-navy/65">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
