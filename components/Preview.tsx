// Miniaturas ilustrativas de cada serviço, desenhadas em código.
export type PreviewKind = "site" | "pagina" | "agenda" | "painel" | "estoque" | "catalogo";

const bar = "rounded-full bg-paper/20";

function Screen({ kind }: { kind: PreviewKind }) {
  if (kind === "site")
    return (
      <>
        <div className="flex justify-between">
          <span className={`${bar} h-1.5 w-10`} />
          <span className={`${bar} h-1.5 w-16`} />
        </div>
        <div className="mt-3 h-12 rounded-md bg-linear-to-r from-navy to-brand/60" />
        <div className="mt-2 grid grid-cols-3 gap-2">
          <span className="h-9 rounded-md bg-white/8" />
          <span className="h-9 rounded-md bg-white/8" />
          <span className="h-9 rounded-md bg-white/8" />
        </div>
      </>
    );
  if (kind === "pagina")
    return (
      <div className="flex flex-col items-center gap-2 pt-2">
        <span className="h-2.5 w-3/4 rounded-full bg-paper/70" />
        <span className="h-2.5 w-1/2 rounded-full bg-paper/70" />
        <span className={`${bar} mt-1 h-1.5 w-2/3`} />
        <span className="mt-2 rounded-full bg-brand px-4 py-1.5 font-bold text-white">Quero saber mais</span>
      </div>
    );
  if (kind === "agenda")
    return (
      <>
        <p className="font-bold">Escolha o horário</p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"].map((h) => (
            <span key={h} className={`rounded-md py-2 ${h === "14:00" ? "bg-brand font-bold text-white" : "bg-white/8"}`}>{h}</span>
          ))}
        </div>
      </>
    );
  if (kind === "painel")
    return (
      <>
        <p className="font-bold">Vendas da semana</p>
        <div className="mt-3 flex h-20 items-end gap-2">
          {[40, 65, 50, 80, 60, 100].map((h, i) => (
            <span key={i} className={`flex-1 rounded-t ${h === 100 ? "bg-brand" : "bg-brand/35"}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      </>
    );
  if (kind === "estoque")
    return (
      <ul className="space-y-2">
        {[["Pomada", "24 un"], ["Shampoo", "12 un"], ["Óleo de barba", "Acabando"]].map(([name, qty]) => (
          <li key={name} className="flex justify-between rounded-md bg-white/8 px-3 py-2">
            {name}
            <span className={qty === "Acabando" ? "font-bold text-[#5c8fff]" : "text-paper/60"}>{qty}</span>
          </li>
        ))}
      </ul>
    );
  return (
    <div className="grid grid-cols-3 gap-2">
      {["R$ 35", "R$ 50", "R$ 28"].map((price) => (
        <div key={price} className="rounded-md bg-white/8 p-1.5">
          <div className="h-14 rounded bg-linear-to-br from-brand/50 to-navy" />
          <span className={`${bar} mt-2 block h-1.5 w-3/4`} />
          <p className="mt-1.5 font-bold">{price}</p>
        </div>
      ))}
    </div>
  );
}

export default function Preview({ kind }: { kind: PreviewKind }) {
  return (
    <div aria-hidden="true" className="h-36 overflow-hidden rounded-xl border border-white/10 bg-ink p-3 text-[11px] select-none">
      <Screen kind={kind} />
    </div>
  );
}
