// Perguntas frequentes: acordeão nativo (<details>), sem JavaScript.
import { content } from "@/content";

const wrap = "mx-auto max-w-6xl px-5";
const h2 = "mt-3 text-center text-3xl font-extrabold tracking-tight text-balance sm:text-5xl";
const label = "text-center text-xs font-semibold tracking-[.3em] text-link uppercase";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="t-faq" className="bg-surface py-24">
      <div className={`${wrap} max-w-3xl`}>
        <p className={label}>Perguntas frequentes</p>
        <h2 id="t-faq" className={h2}>Dúvidas comuns</h2>
        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {content.faq.map((item) => (
            <details key={item.q} name="faq" className="reveal group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold">
                {item.q}
                <span aria-hidden className="faq-icon shrink-0 text-xl font-normal text-link">+</span>
              </summary>
              <p className="pb-4 text-paper/65">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
