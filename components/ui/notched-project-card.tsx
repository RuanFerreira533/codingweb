/* eslint-disable @next/next/no-img-element -- srcset manual, imagens já saem no tamanho certo */
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Card de projeto com a capa recortada no canto e a seta encaixada no recorte.
// O recorte é pintado na cor que está atrás dele (`surface`).

const DISC = 56; // círculo da seta, px
const BLOCK = 70; // bloco do recorte, px
const FILLET = 22; // curva onde o recorte encontra as bordas, px

export function NotchedProjectCard({
  href,
  title,
  description,
  image,
  srcSet,
  sizes,
  surface,
  className,
}: {
  href: string;
  title: string;
  description?: string;
  image: string;
  srcSet?: string;
  sizes?: string;
  surface: string;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={cn("group flex h-full flex-col", className)}>
      <div className="relative">
        {/* preto e branco só onde existe mouse; no celular a capa fica colorida */}
        <div className="relative aspect-16/11 overflow-hidden rounded-[22px]">
          <img
            src={image}
            srcSet={srcSet}
            sizes={sizes}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top transition-[filter,scale] duration-700 ease-out motion-reduce:transition-none group-hover:scale-[1.04] motion-reduce:group-hover:scale-100 [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0 [@media(hover:hover)]:group-focus-visible:grayscale-0"
          />
        </div>
        <div
          aria-hidden
          className="absolute right-0 bottom-0"
          style={{ width: BLOCK, height: BLOCK, borderTopLeftRadius: BLOCK - DISC / 2, background: surface }}
        />
        {[
          { bottom: BLOCK, right: 0 },
          { bottom: 0, right: BLOCK },
        ].map((pos, i) => (
          <div
            key={i}
            aria-hidden
            className="absolute"
            style={{
              ...pos,
              width: FILLET,
              height: FILLET,
              background: `radial-gradient(circle at top left, transparent ${FILLET - 0.5}px, ${surface} ${FILLET}px)`,
            }}
          />
        ))}
        <span
          aria-hidden
          className="absolute right-0 bottom-0 flex items-center justify-center rounded-full bg-white/10 transition-colors duration-500 group-hover:bg-brand"
          style={{ width: DISC, height: DISC }}
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <h3 className="mt-5 px-1 text-xl font-bold tracking-tight">
        {title}
        <span className="sr-only"> (abre em nova aba)</span>
      </h3>
      {description && <p className="mt-1 px-1 text-sm text-paper/65">{description}</p>}
      <span aria-hidden className="mt-3 px-1 pb-1 text-sm font-bold text-link">Ver site</span>
    </a>
  );
}
