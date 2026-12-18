/* eslint-disable @next/next/no-img-element -- imagens já saem no tamanho certo */
import { content } from "@/content";

const wrap = "mx-auto max-w-6xl px-5";
const h2 = "text-center text-3xl font-extrabold tracking-tight text-balance sm:text-5xl";
const button = "inline-block rounded-full px-8 py-4 font-bold transition-transform hover:-translate-y-0.5";

function Brand() {
  return (
    <span className="flex items-center gap-2 text-lg font-extrabold tracking-widest">
      <span className="grid size-9 place-items-center rounded-full bg-black">
        <img src="/logo.webp" alt="" className="size-7" />
      </span>
      {content.brand}
    </span>
  );
}

export default function Landing() {
  const ticker = content.services.map((s) => s.title);
  return (
    <>
      <div className="relative flex min-h-svh flex-col overflow-hidden bg-brand text-white">
        <img src="/logo.webp" alt="" className="pointer-events-none absolute -right-[20%] -bottom-[25%] w-[110vmin] opacity-10 brightness-0 invert" />
        <header className={`${wrap} flex w-full items-center justify-between py-5`}>
          <Brand />
          <nav aria-label="Principal" className="hidden gap-8 text-sm font-semibold md:flex">
            {content.nav.map((l) => (
              <a key={l.href} href={l.href} className="hover:underline">{l.label}</a>
            ))}
          </nav>
          <a href={content.whatsapp} className="rounded-full border border-white/50 px-4 py-2 text-sm font-semibold hover:bg-white hover:text-brand">
            Contato
          </a>
        </header>
        <main className={`${wrap} relative flex flex-1 flex-col items-center justify-center pb-24 text-center`}>
          <p className="text-xs font-semibold tracking-[.3em] uppercase">{content.role}</p>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-7xl">{content.title}</h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">{content.description}</p>
          <a href={content.whatsapp} className={`${button} mt-10 bg-white text-brand`}>Chamar no WhatsApp</a>
        </main>
      </div>

      <div aria-hidden="true" className="overflow-hidden bg-black py-4 text-white">
        <div className="ticker flex w-max text-sm font-bold tracking-widest uppercase">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="px-6 whitespace-nowrap">{t} <span className="pl-10 text-brand">|</span></span>
          ))}
        </div>
      </div>

      <section id="servicos" className={`${wrap} py-24`}>
        <h2 className={h2}>O que fazemos</h2>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.services.map((s) => (
            <li key={s.title} className="reveal rounded-2xl border border-slate-200 p-7">
              <span className="block h-1 w-10 rounded-full bg-brand" />
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="projetos" className="bg-slate-100 py-24">
        <div className={wrap}>
          <h2 className={h2}>Projetos no ar</h2>
          <p className="mt-4 text-center text-slate-600">Toque em um projeto para visitar o site.</p>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {content.projects.map((p) => (
              <li key={p.url} className="reveal">
                <a href={p.url} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-2xl bg-white shadow-lg transition-transform hover:-translate-y-1">
                  <img src={p.image} alt={`Site ${p.title}`} width={1440} height={900} loading="lazy" className="aspect-16/10 w-full object-cover" />
                  <div className="p-5">
                    <h3 className="font-bold">{p.title}</h3>
                    <p className="text-sm text-slate-600">{p.kind}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="processo" className="bg-brand py-24 text-white">
        <div className={wrap}>
          <h2 className={h2}>Como funciona</h2>
          <ol className="mt-14 grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            {content.steps.map((s, i) => (
              <li key={s.title} className="reveal">
                <span className="text-4xl font-extrabold text-white/50">0{i + 1}</span>
                <h3 className="mt-3 font-bold tracking-wide uppercase">{s.title}</h3>
                <p className="mt-2 text-white/85">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-28 text-center`}>
        <h2 className={h2}>Vamos colocar sua empresa na internet?</h2>
        <a href={content.whatsapp} className={`${button} mt-10 bg-brand text-white`}>Falar com a CODING</a>
      </section>

      <footer className="bg-black py-14 text-white">
        <div className={`${wrap} flex flex-col items-center gap-6 text-sm`}>
          <img src="/logo-horizontal.webp" alt={content.brand} className="w-64" />
          <a href={content.instagram.url} className="font-semibold hover:underline">{content.instagram.handle}</a>
          <p className="text-white/60">© {content.brand} · {content.role}</p>
        </div>
      </footer>
    </>
  );
}
