// Perguntas frequentes: acordeão nativo (<details>), sem JavaScript. O abrir/fechar
// anima a altura em CSS puro (grid-template-rows, ver .faq-panel em globals.css).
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
        <div className="mt-12 flex flex-col gap-3">
          {content.faq.map((item) => (
            <details
              key={item.q}
              name="faq"
              className="reveal rounded-2xl border border-white/10 bg-ink px-5 transition-colors duration-300 open:border-link/40 hover:border-white/20"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold">
                {item.q}
                <span aria-hidden className="faq-icon shrink-0 text-xl font-normal text-link">+</span>
              </summary>
              <div className="faq-panel">
                <div className="overflow-hidden">
                  <p className="pb-5 text-paper/65">{item.a}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
