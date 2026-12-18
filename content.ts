// Todo o texto do site sai daqui.
const zap = (text: string) => `https://wa.me/5511999928021?text=${encodeURIComponent(text)}`;

export const content = {
  brand: "CODING",
  role: "Sites • Sistemas • Tecnologia",
  description: "Transformando ideias em experiências digitais.",
  whatsapp: zap("Olá! Quero conversar sobre um projeto."),
  instagram: { handle: "@coding.com.br", url: "https://www.instagram.com/coding.com.br/" },
  nav: [
    { label: "Projetos", href: "#projetos" },
    { label: "O que fazemos", href: "#servicos" },
    { label: "Como funciona", href: "#processo" },
  ],
  title: "Sites e sistemas para o seu negócio crescer.",
  services: [
    { title: "Site profissional", preview: "site" as const, text: "Sua empresa apresentada com clareza, com serviços, mapa e botão de WhatsApp.", url: zap("Olá! Quero um site para a minha empresa.") },
    { title: "Página de divulgação", preview: "pagina" as const, text: "Uma página direta para divulgar um produto ou serviço e receber contatos.", url: zap("Olá! Quero uma página para divulgar um produto ou serviço.") },
    { title: "Agendamento online", preview: "agenda" as const, text: "O cliente escolhe serviço, profissional e horário. Você só confirma.", url: zap("Olá! Quero agendamento online no meu negócio.") },
    { title: "Sistema de gestão", preview: "painel" as const, text: "Agenda, clientes, vendas e caixa no mesmo lugar.", url: zap("Olá! Quero um sistema de gestão.") },
    { title: "Controle de estoque", preview: "estoque" as const, text: "Custo, preço e quantidade de cada produto, com toda entrada e saída registrada.", url: zap("Olá! Quero controlar o meu estoque.") },
    { title: "Catálogos", preview: "catalogo" as const, text: "Produtos e serviços com preço claro, para o cliente escolher antes de chamar.", url: zap("Olá! Quero um catálogo online.") },
  ],
  projects: [
    { title: "Mauro Junior Tattoo", kind: "Estúdio de tatuagem", url: "https://mauro-junior-tattoo.vercel.app/", image: "/projetos/mauro-junior-tattoo-2x.webp" },
    { title: "Charme Barbearia", kind: "Barbearia", url: "https://charme-barbershop.vercel.app/", image: "/projetos/charme-barbershop-2x.webp" },
    { title: "Thomás Barbosa", kind: "Personal trainer", url: "https://thomasbarbosa.vercel.app/", image: "/projetos/thomasbarbosa-2x.webp" },
  ],
  steps: [
    { title: "Conversa", text: "Você conta o que faz e o que precisa, pelo WhatsApp." },
    { title: "Primeira versão", text: "Montamos e enviamos o link para você ver no celular." },
    { title: "Ajustes", text: "Você pede as mudanças até ficar do seu jeito." },
    { title: "No ar", text: "Publicamos no seu domínio e entregamos funcionando." },
  ],
};
