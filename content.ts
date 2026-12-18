// Todo o texto do site sai daqui.
const zap = (text: string) => `https://wa.me/5511999928021?text=${encodeURIComponent(text)}`;
const brand = "CODING IA";

export const content = {
  brand,
  role: "Sites • Sistemas • Tecnologia",
  description: "Para barbearia, estúdio, personal e comércio local: site, agenda e controle do dia a dia.",
  whatsapp: zap(`Olá! Vi o site da ${brand} e quero saber como ter um site ou agendamento online. Meu negócio é: `),
  instagram: { handle: "@coding.sys", url: "https://www.instagram.com/coding.sys/" },
  nav: [
    { label: "Projetos", href: "#projetos" },
    { label: "O que fazemos", href: "#servicos" },
    { label: "Como funciona", href: "#processo" },
  ],
  title: "Site e agendamento online para o seu negócio.",
  seo: {
    title: `Site e agendamento online para negócio local | ${brand}`,
    description: "Site, agendamento online e sistema de gestão para barbearia, estúdio, personal e comércio local. Peça pelo WhatsApp.",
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
  steps: [
    { title: "Conversa", text: "Você conta o que faz e o que precisa, pelo WhatsApp." },
    { title: "Primeira versão", text: "Montamos e enviamos o link para você ver no celular." },
    { title: "Ajustes", text: "Você pede as mudanças até ficar do seu jeito." },
    { title: "No ar", text: "Publicamos no seu domínio e entregamos funcionando." },
  ],
};
