// Todo o texto do site sai daqui.
const zap = (text: string) => `https://wa.me/5511999928021?text=${encodeURIComponent(text)}`;

export const content = {
  brand: "CODING",
  role: "Sites • Sistemas • Tecnologia",
  description: "Transformando ideias em experiências digitais.",
  whatsapp: zap("Olá! Quero conversar sobre um site."),
  instagram: { handle: "@coding.com.br", url: "https://www.instagram.com/coding.com.br/" },
  nav: [
    { label: "O que fazemos", href: "#servicos" },
    { label: "Projetos", href: "#projetos" },
    { label: "Como funciona", href: "#processo" },
  ],
  title: "Sites e sistemas para o seu negócio crescer.",
  services: [
    { title: "Site profissional", text: "Sua empresa apresentada com clareza, com serviços, mapa e botão de WhatsApp." },
    { title: "Landing page", text: "Uma página direta para divulgar um produto ou serviço e receber contatos." },
    { title: "Agendamento online", text: "O cliente escolhe serviço, profissional e horário. Você só confirma." },
    { title: "Sistema de gestão", text: "Agenda, clientes, vendas e caixa em um painel só." },
    { title: "Controle de estoque", text: "Custo, preço e quantidade de cada produto, com toda entrada e saída registrada." },
    { title: "Catálogos e convites", text: "Produtos com preço claro, ou convite online com confirmação de presença." },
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
