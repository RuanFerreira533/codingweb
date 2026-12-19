/* eslint-disable @next/next/no-img-element -- imagens já saem no tamanho certo */
import { Fragment, type CSSProperties } from "react";
import Preview from "@/components/Preview";
import { ChatDemo } from "@/components/ChatDemo";
import Faq from "@/components/Faq";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { content } from "@/content";

const wrap = "mx-auto max-w-6xl px-5";
const h2 = "mt-3 text-center text-3xl font-extrabold tracking-tight text-balance sm:text-5xl";
const label = "text-center text-xs font-semibold tracking-[.3em] text-link uppercase";
// 150ms/scale leve nos botões de WhatsApp (header, CTA final, fixo mobile)
const waHover = "transition-transform duration-150 ease-out hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100";
const button = `rounded-full px-8 py-4 font-bold ${waHover}`;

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
  const words = content.title.split(" ");
  const delay = (s: number) => ({ animationDelay: `${s}s` });
  return (
    <div className="relative">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:font-bold"
      >
        Pular para o conteúdo
      </a>
      <header className={`${wrap} absolute inset-x-0 top-0 z-20 flex w-full items-center justify-between py-5`}>
        <Brand />
        <nav aria-label="Principal" className="hidden gap-8 text-sm font-semibold md:flex">
          {content.nav.map((l) => (
            <a key={l.href} href={l.href} className="link-underline py-2">{l.label}</a>
          ))}
        </nav>
        <a href={content.whatsapp} className={`rounded-full border border-white/50 px-4 py-2 text-sm font-semibold hover:bg-paper hover:text-ink ${waHover}`}>
          WhatsApp
        </a>
      </header>

      <main id="conteudo" tabIndex={-1} className="outline-none">
        <div className="relative flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(ellipse_at_80%_100%,var(--color-navy),transparent_65%)]">
          <img
            src="/logo.webp"
            alt=""
            className="pointer-events-none absolute -right-[40%] -bottom-[10%] w-[140vmin] opacity-20 md:-right-[20%] md:-bottom-[25%] md:w-[110vmin]"
          />
          <div className={`${wrap} relative flex flex-1 flex-col items-center justify-center pt-20 pb-24 text-center`}>
            <p className="text-xs font-semibold tracking-[.3em] text-paper/70 uppercase">
              {content.role.split(" • ").map((part, i) => (
                <Fragment key={part}>
                  {i > 0 && " • "}
                  <span className="rise inline-block" style={delay(i * 0.08)}>{part}</span>
                </Fragment>
              ))}
            </p>
            <h1 aria-label={content.title} className="mt-6 max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-7xl">
              {words.map((word, i) => (
                <Fragment key={i}>
                  {i > 0 && " "}
                  <span aria-hidden="true" className="word">
                    <span className={i === words.length - 1 ? "word-mark" : undefined} style={{ "--d": `${0.15 + i * 0.05}s` } as CSSProperties}>{word}</span>
                  </span>
                </Fragment>
              ))}
            </h1>
            <p className="rise mt-6 max-w-xl text-lg text-white/85" style={delay(0.45)}>{content.description}</p>
            {/* no celular a barra fixa de baixo já faz esse papel */}
            <a href={content.whatsapp} className={`${button} rise mt-10 hidden bg-brand text-white md:inline-block`} style={delay(0.55)}>Chamar no WhatsApp</a>
          </div>
        </div>

        <section id="projetos" aria-labelledby="t-projetos" className="bg-surface py-28">
          <div className={wrap}>
            <p className={label}>Projetos</p>
            <h2 id="t-projetos" className={h2}>Projetos no ar</h2>
            <p className="mt-4 text-center text-paper/65">Barbearia, estúdio de tatuagem e personal trainer. Já no ar, é só abrir.</p>
            <ul className="mt-14 grid gap-6 md:grid-cols-3">
              {content.projects.map((p) => (
                <li key={p.url} className="reveal">
                  <NotchedProjectCard
                    href={p.url}
                    title={p.title}
                    description={p.kind}
                    image={`${p.image}-1000.webp`}
                    srcSet={`${p.image}-640.webp 640w, ${p.image}-1000.webp 1000w`}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    surface="var(--color-ink)"
                    className="neon rounded-[34px] bg-ink p-3"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="servicos" aria-labelledby="t-servicos" className={`${wrap} py-24`}>
          <p className={label}>Serviços</p>
          <h2 id="t-servicos" className={h2}>O que fazemos</h2>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.services.map((s) => (
              <li key={s.title} className="reveal rounded-2xl border border-white/10 bg-surface p-7 transition-colors duration-300 hover:border-brand/30">
                <Preview kind={s.preview} />
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-paper/65">{s.text}</p>
                <a href={s.url} aria-label={`Perguntar no WhatsApp sobre ${s.title}`} className="mt-3 inline-block py-3 text-sm font-bold text-link hover:underline">Perguntar no WhatsApp</a>
              </li>
            ))}
          </ul>
        </section>

        <section id="processo" aria-labelledby="t-processo" className="bg-navy py-20">
          <div className={wrap}>
            <p className={label}>Passo a passo</p>
            <h2 id="t-processo" className={h2}>Como funciona</h2>
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {content.steps.map((s, i) => (
                <li key={s.title} className="reveal border-t-2 border-brand pt-5">
                  <span className="text-3xl font-extrabold text-brand">0{i + 1}</span>
                  <h3 className="mt-3 font-bold tracking-wide uppercase">{s.title}</h3>
                  <div className="mt-3">
                    <ChatDemo stepIndex={i} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Faq />

        <section aria-labelledby="t-contato" className={`${wrap} py-20 text-center`}>
          <h2 id="t-contato" className="text-center text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">Quer um site ou agendamento para o seu negócio?</h2>
          <p className="mt-5 text-paper/65">Mande uma mensagem contando o que você faz. A conversa é pelo WhatsApp.</p>
          <a href={content.whatsapp} className={`${button} mt-10 inline-block bg-brand text-white`}>Chamar no WhatsApp</a>
          <p className="mt-6 text-sm text-paper/65">
            ou veja o trabalho no Instagram{" "}
            <a href={content.instagram.url} className="font-bold text-paper underline decoration-brand decoration-2 underline-offset-4">{content.instagram.handle}</a>
          </p>
        </section>
      </main>

      <footer className="border-t border-white/10 pt-12 pb-28 md:pb-12">
        <div className={`${wrap} flex flex-col items-center gap-5 text-sm`}>
          <img src="/logo-horizontal.webp" alt={content.brand} width={670} height={165} loading="lazy" decoding="async" className="h-auto w-40" />
          <div className="flex gap-4 font-semibold">
            <a href={content.whatsapp} className="link-underline px-2 py-2">WhatsApp</a>
            <a href={content.instagram.url} className="link-underline px-2 py-2">{content.instagram.handle}</a>
          </div>
          <p className="text-white/60">© {content.brand} · {content.role}</p>
        </div>
      </footer>

      <a href={content.whatsapp} className={`fixed inset-x-4 bottom-4 z-10 rounded-full bg-brand py-4 text-center font-bold text-white shadow-xl ring-1 ring-white/40 md:hidden ${waHover}`}>
        Chamar no WhatsApp
      </a>
    </div>
  );
}
