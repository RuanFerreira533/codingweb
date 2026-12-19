// "Celular" de chat usado na seção "Como funciona": uma conversa só, contada em
// ordem, cujas mensagens vão aparecendo uma a uma conforme a página rola — a
// rolagem pela entrada do celular (.chat-timeline, ver globals.css) é repartida
// entre as mensagens pela posição de cada uma (--d), sem nenhum JavaScript.
// É só ilustração: o conteúdo real para leitor de tela é a lista .sr-only que
// o Landing.tsx coloca ao lado.
import type { CSSProperties } from "react";
import { Fragment } from "react";
import { content, type ChatItem } from "@/content";

const msgStyle = (i: number) => ({ "--d": i }) as CSSProperties;

function LinkCard({ at }: { at: number }) {
  return (
    <div style={msgStyle(at)} className="msg ml-auto w-[78%] overflow-hidden rounded-lg border border-white/15 bg-ink text-[9px]">
      <div className="bg-white/10 px-2 py-1">
        <span className="block h-1 w-10 rounded-full bg-paper/40" />
      </div>
      <div className="m-1.5 h-9 rounded-sm bg-linear-to-br from-navy to-brand/60" />
    </div>
  );
}

function Bubble({ item, at }: { item: Extract<ChatItem, { type: "cliente" | "coding" }>; at: number }) {
  const mine = item.type === "coding";
  return (
    <p style={msgStyle(at)} className={`msg w-fit max-w-[80%] rounded-lg px-2.5 py-1.5 text-[10px] ${mine ? "ml-auto bg-brand text-white" : "mr-auto bg-white/10"}`}>
      {item.text}
    </p>
  );
}

export function ChatDemo() {
  let at = -1;
  return (
    <div aria-hidden className="mx-auto w-full max-w-xs rounded-[28px] border border-white/15 bg-black/40 p-2 pt-2.5">
      <span className="mx-auto mb-2 block h-1 w-10 rounded-full bg-white/20" />
      <div className="chat-timeline flex flex-col gap-2 rounded-[20px] bg-[#0b141a] p-3">
        {content.steps.map((step, i) => {
          at += 1;
          const divider = at;
          return (
            <Fragment key={step.title}>
              <p style={msgStyle(divider)} className="msg mx-auto mt-1 text-[9px] font-bold tracking-widest text-link uppercase">
                0{i + 1} · {step.title}
              </p>
              {step.items.map((item, j) => {
                at += 1;
                return item.type === "link" ? <LinkCard key={j} at={at} /> : <Bubble key={j} item={item} at={at} />;
              })}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
