/* eslint-disable @next/next/no-img-element -- imagens já saem no tamanho certo */
import { Fragment, type CSSProperties } from "react";
import Preview from "@/components/Preview";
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
  const words = content.title.split(" ");
  const delay = (s: number) => ({ animationDelay: `${s}s` });
  return (
    <>
      <div className="relative flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(ellipse_at_80%_100%,var(--color-navy),transparent_65%)]">
        <img src="/logo.webp" alt="" className="pointer-events-none absolute -right-[20%] -bottom-[25%] w-[110vmin] opacity-20" />
        <header className={`${wrap} flex w-full items-center justify-between py-5`}>
          <Brand />
          <nav aria-label="Principal" className="hidden gap-8 text-sm font-semibold md:flex">
            {content.nav.map((l) => (
              <a key={l.href} href={l.href} className="hover:underline">{l.label}</a>
            ))}
          </nav>
          <a href={content.whatsapp} className="rounded-full border border-white/50 px-4 py-2 text-sm font-semibold hover:bg-paper hover:text-ink">
            Contato
          </a>
        </header>
        <main className={`${wrap} relative flex flex-1 flex-col items-center justify-center pb-24 text-center`}>
          <p className="text-xs font-semibold tracking-[.3em] text-paper/70 uppercase">
            {content.role.split(" • ").map((part, i) => (
              <Fragment key={part}>
                {i > 0 && " • "}
                <span className="rise inline-block" style={delay(i * 0.1)}>{part}</span>
              </Fragment>
            ))}
          </p>
          <h1 aria-label={content.title} className="mt-6 max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-7xl">
            {words.map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span aria-hidden="true" className="word">
                  <span className={i === words.length - 1 ? "word-mark" : undefined} style={{ "--d": `${0.2 + i * 0.07}s` } as CSSProperties}>{word}</span>
                </span>
              </Fragment>
            ))}
          </h1>
          <p className="rise mt-6 max-w-xl text-lg text-white/85" style={delay(0.8)}>{content.description}</p>
          <a href={content.whatsapp} className={`${button} rise mt-10 bg-brand text-white`} style={delay(0.95)}>Chamar no WhatsApp</a>
        </main>
      </div>

      <div aria-hidden="true" className="overflow-hidden border-y border-white/10 bg-surface py-4">
        <div className="ticker flex w-max text-sm font-bold tracking-widest uppercase">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="px-6 whitespace-nowrap">{t} <span className="pl-10 text-brand">|</span></span>
          ))}
        </div>
      </div>

      <section id="projetos" className="bg-surface py-24">
        <div className={wrap}>
          <h2 className={h2}>Projetos no ar</h2>
          <p className="mt-4 text-center text-paper/65">Sites que você pode visitar agora.</p>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {content.projects.map((p) => (
              <li key={p.url} className="reveal">
                <a href={p.url} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-2xl border border-white/10 bg-ink transition-transform hover:-translate-y-1">
                  <img src={p.image} alt={`Site ${p.title}`} width={1440} height={900} loading="lazy" className="aspect-16/10 w-full object-cover" />
                  <div className="p-5">
                    <h3 className="font-bold">{p.title}</h3>
                    <p className="text-sm text-paper/65">{p.kind}</p>
                    <span className="mt-3 inline-block text-sm font-bold text-[#5c8fff]">Ver site</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="servicos" className={`${wrap} py-24`}>
        <h2 className={h2}>O que fazemos</h2>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.services.map((s) => (
            <li key={s.title} className="reveal rounded-2xl border border-white/10 bg-surface p-7">
              <Preview kind={s.preview} />
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-paper/65">{s.text}</p>
              <a href={s.url} aria-label={`Perguntar no WhatsApp sobre ${s.title}`} className="mt-3 inline-block py-3 text-sm font-bold text-[#5c8fff] hover:underline">Perguntar no WhatsApp</a>
            </li>
          ))}
        </ul>
      </section>

      <section id="processo" className="bg-navy py-24">
        <div className={wrap}>
          <h2 className={h2}>Como funciona</h2>
          <ol className="mt-14 grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            {content.steps.map((s, i) => (
              <li key={s.title} className="reveal">
                <span className="text-4xl font-extrabold text-brand">0{i + 1}</span>
                <h3 className="mt-3 font-bold tracking-wide uppercase">{s.title}</h3>
                <p className="mt-2 text-white/85">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-28 text-center`}>
        <h2 className={h2}>Vamos colocar sua empresa na internet?</h2>
        <p className="mt-5 text-paper/65">Conte o que sua empresa faz e o que você precisa. A conversa é pelo WhatsApp.</p>
        <a href={content.whatsapp} className={`${button} mt-10 bg-brand text-white`}>Falar com a CODING</a>
      </section>

      <footer className="border-t border-white/10 pt-14 pb-28 text-white md:pb-14">
        <div className={`${wrap} flex flex-col items-center gap-6 text-sm`}>
          <img src="/logo-horizontal.webp" alt={content.brand} className="w-64" />
          <div className="flex gap-6 font-semibold">
            <a href={content.whatsapp} className="hover:underline">WhatsApp</a>
            <a href={content.instagram.url} className="hover:underline">{content.instagram.handle}</a>
          </div>
          <p className="text-white/60">© {content.brand} · {content.role}</p>
        </div>
      </footer>

      <a href={content.whatsapp} className="fixed inset-x-4 bottom-4 z-10 rounded-full bg-brand py-4 text-center font-bold text-white shadow-xl ring-1 ring-white/40 md:hidden">
        Chamar no WhatsApp
      </a>
    </>
  );
}
