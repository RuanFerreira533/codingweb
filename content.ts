// Todo o texto do site sai daqui.
const zap = (text: string) => `https://wa.me/5511999928021?text=${encodeURIComponent(text)}`;
const brand = "CODING";

// bolha de "Como funciona" (ver ChatDemo.tsx): cliente/coding têm texto, link só marca o card de link
export type ChatItem =
  | { type: "cliente"; text: string }
  | { type: "coding"; text: string }
  | { type: "link" };

export const content = {
  brand,
  role: "Sites • Sistemas • Tecnologia",
  description: "Criamos o site e as ferramentas que o seu negócio precisa para atender melhor.",
  whatsapp: zap(`Olá! Vi o site da ${brand} e quero saber como ter um site ou agendamento online. Meu negócio é: `),
  instagram: { handle: "@coding.sys", url: "https://www.instagram.com/coding.sys/" },
  nav: [
    { label: "Projetos", href: "#projetos" },
    { label: "O que fazemos", href: "#servicos" },
    { label: "Como funciona", href: "#processo" },
  ],
  title: "Presença digital que faz o seu negócio crescer.",
  seo: {
    title: `Site e agendamento online para negócio local | ${brand}`,
    description: "Site, agendamento online e sistema de gestão para o seu negócio. Peça pelo WhatsApp.",
  },
  services: [
    { title: "Site profissional", preview: "site" as const, text: "Seu negócio na internet, com serviços, mapa e botão de WhatsApp.", url: zap("Olá! Quero um site para o meu negócio. Ele é: ") },
    { title: "Página de divulgação", preview: "pagina" as const, text: "Uma página direta para divulgar um produto ou serviço e receber contatos.", url: zap("Olá! Quero uma página para divulgar um produto ou serviço. Meu negócio é: ") },
    { title: "Agendamento online", preview: "agenda" as const, text: "O cliente escolhe serviço, profissional e horário pelo celular.", url: zap("Olá! Quero agendamento online no meu negócio. Ele é: ") },
    { title: "Sistema de gestão", preview: "painel" as const, text: "Agenda, clientes, vendas e caixa no mesmo lugar.", url: zap("Olá! Quero um sistema para organizar agenda, clientes e caixa. Meu negócio é: ") },
    { title: "Controle de estoque", preview: "estoque" as const, text: "Custo, preço e quantidade de cada produto, com toda entrada e saída registrada.", url: zap("Olá! Quero controlar o meu estoque. Meu negócio é: ") },
    { title: "Catálogos", preview: "catalogo" as const, text: "Produtos e serviços com preço claro, para o cliente escolher antes de chamar.", url: zap("Olá! Quero um catálogo online. Meu negócio é: ") },
  ],
  projects: [
    { title: "Mauro Junior Tattoo", kind: "Estúdio de tatuagem", url: "https://mauro-junior-tattoo.vercel.app/", image: "/projetos/mauro-junior-tattoo" },
    { title: "Charme Barbearia", kind: "Barbearia", url: "https://charme-barbershop.vercel.app/", image: "/projetos/charme-barbershop" },
    { title: "Thomás Barbosa", kind: "Personal trainer", url: "https://thomasbarbosa.vercel.app/", image: "/projetos/thomasbarbosa" },
  ],
  // uma conversa só, contada em ordem: cada etapa soma suas bolhas à conversa (ver ChatDemo.tsx).
  // `summary` é a versão em texto simples, só para leitor de tela (a conversa em si é ilustrativa).
  steps: [
    {
      title: "Conversa",
      summary: "Você conta pelo WhatsApp o que faz e o que precisa.",
      items: [
        { type: "cliente", text: "Tenho uma barbearia e quero um site" },
        { type: "coding", text: "Perfeito! Me conta mais sobre o seu negócio" },
      ],
    },
    {
      title: "Primeira versão",
      summary: "Você recebe o link para ver no celular.",
      items: [
        { type: "link" },
        { type: "coding", text: "Primeira versão pronta, dá uma olhada" },
      ],
    },
    {
      title: "Ajustes",
      summary: "Você pede as mudanças até ficar do seu jeito.",
      items: [
        { type: "cliente", text: "Troca essa cor pro azul" },
        { type: "coding", text: "Feito ✅" },
      ],
    },
    {
      title: "No ar",
      summary: "Publicamos no seu domínio e entregamos funcionando.",
      items: [
        { type: "coding", text: "Site no ar: seunegocio.com.br 🎉" },
      ],
    },
  ] as { title: string; summary: string; items: ChatItem[] }[],
  faq: [
    { q: "Quanto custa um site?", a: "O valor depende do que você precisa. A gente combina certinho na conversa pelo WhatsApp." },
    { q: "Quanto tempo demora para ficar pronto?", a: "Depende do tamanho do projeto. O prazo é combinado assim que a gente entender o que você precisa." },
    { q: "Preciso já ter domínio e hospedagem?", a: "Não. A gente cuida disso e explica tudo durante a conversa." },
    { q: "O site funciona bem no celular?", a: "Sim. Todo site é pensado primeiro para o celular, que é onde a maioria dos seus clientes acessa." },
    { q: "Dá para mudar o site depois de pronto?", a: "Dá. Você pede ajustes durante a entrega, e depois também dá pra conversar sobre mudanças." },
    { q: "Como funciona o pagamento?", a: "A forma de pagamento é combinada direto com você, conforme o projeto." },
    { q: "Preciso entender de tecnologia para pedir um site?", a: "Não precisa. Você conta o que faz e o que precisa, a gente cuida da parte técnica." },
  ],
};
