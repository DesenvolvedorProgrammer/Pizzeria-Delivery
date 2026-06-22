// filepath: components/sections/faq-section.tsx

import { faqs } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";

export function FAQSection() {
  return (
    <section id="faq" className="section-padding bg-fornella-cream">
      <div className="container-page max-w-4xl">
        <SectionHeading
          eyebrow="Dúvidas frequentes"
          title="Pedido claro, sem confusão na finalização."
          description="Respostas rápidas para deixar o cliente confortável antes de enviar o pedido."
        />
        <div className="mt-10 grid gap-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-[1.5rem] border border-fornella-border bg-white p-5 shadow-sm open:shadow-soft">
              <summary className="cursor-pointer list-none font-bold text-fornella-ink focus-ring">
                <span className="flex items-center justify-between gap-4">
                  {faq.question}
                  <span className="text-2xl text-fornella-terracotta transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-7 text-fornella-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
