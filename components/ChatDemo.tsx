// "Celular" de chat usado na seção "Como funciona": cada etapa soma suas bolhas às anteriores.
import { content, type ChatItem } from "@/content";

function LinkCard({ active }: { active: boolean }) {
  return (
    <div
      className={`ml-auto w-[78%] overflow-hidden rounded-lg border ${active ? "border-link" : "border-white/15"} bg-ink text-[9px]`}
    >
      <div className="flex items-center justify-between bg-white/10 px-2 py-1">
        <span className="h-1 w-10 rounded-full bg-paper/40" />
        {active && <span className="rounded-full bg-link px-1.5 py-0.5 font-bold text-ink">ativo</span>}
      </div>
      <div className="m-1.5 h-9 rounded-sm bg-linear-to-br from-navy to-brand/60" />
    </div>
  );
}

function Bubble({ item, delay }: { item: Extract<ChatItem, { type: "cliente" | "coding" }>; delay: number }) {
  const style = { animationDelay: `${delay * 0.15}s` };
  if (item.type === "cliente")
    return (
      <p style={style} className="chat-bubble mr-auto w-fit max-w-[80%] rounded-lg bg-white/10 px-2 py-1.5 text-[10px]">
        {item.text}
      </p>
    );
  return (
    <p style={style} className="chat-bubble ml-auto w-fit max-w-[80%] rounded-lg bg-brand px-2 py-1.5 text-[10px] text-white">
      {item.text}
    </p>
  );
}

export function ChatDemo({ stepIndex }: { stepIndex: number }) {
  const items = content.steps.slice(0, stepIndex + 1).flatMap((s) => s.items);
  const linkActive = items.some((i) => i.type === "badge");

  return (
    <div className="rounded-[28px] border border-white/15 bg-black/40 p-2 pt-2.5">
      <span aria-hidden className="mx-auto mb-2 block h-1 w-10 rounded-full bg-white/20" />
      <div className="flex min-h-56 flex-col gap-1.5 rounded-[20px] bg-[#0b141a] p-2.5">
        {items.map((item, i) => {
          if (item.type === "badge") return null;
          if (item.type === "link") return <LinkCard key={i} active={linkActive} />;
          return <Bubble key={i} item={item} delay={i} />;
        })}
      </div>
    </div>
  );
}
