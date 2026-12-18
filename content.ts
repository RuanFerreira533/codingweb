// Todo o texto do site sai daqui.
const whatsapp = "https://wa.me/5511999928021";
export const zap = (text: string) => `${whatsapp}?text=${encodeURIComponent(text)}`;

export const content = {
  brand: "CODING",
  role: "Sites • Sistemas • Tecnologia",
  description: "Transformando ideias em experiências digitais.",
  whatsapp: zap("Olá! Quero conversar sobre um site."),
  instagram: { handle: "@coding.com.br", url: "https://www.instagram.com/coding.com.br/" },
  nav: [
    { label: "Projetos", href: "#projetos" },
    { label: "Serviços", href: "#servicos" },
    { label: "Como funciona", href: "#processo" },
    { label: "Contato", href: "#contato" },
  ],
  hero: {
    title: "Sua ideia no ar,\ncom acabamento.",
    subtitle: "Transformando ideias em experiências digitais: sites e sistemas que levam o visitante a chamar, agendar ou comprar.",
    scenarios: [
      { label: "Site", alert: "Meus clientes me procuram no Google e não acham nada.", reply: "Montamos seu site, com seus serviços, mapa e botão de WhatsApp.", voice: "E funciona bem no celular?" },
      { label: "Agenda", alert: "Passo o dia respondendo mensagem para marcar horário.", reply: "O cliente escolhe serviço e horário pelo site. Você só confirma.", voice: "Então eu paro de anotar em caderno?" },
      { label: "Gestão", alert: "No fim do mês eu não sei quanto sobrou.", reply: "Um painel reúne agenda, vendas, estoque e caixa em um lugar só.", voice: "Dá para ver o lucro de cada produto?" },
    ],
  },
  projects: [
    { title: "Mauro Junior Tattoo", kind: "Estúdio de tatuagem", place: "Santa Isabel, SP", url: "https://mauro-junior-tattoo.vercel.app/", image: "/projetos/mauro-junior-tattoo-2x.webp" },
    { title: "Charme Barbearia", kind: "Barbearia", place: "Santa Isabel, SP", url: "https://charme-barbershop.vercel.app/", image: "/projetos/charme-barbershop-2x.webp" },
    { title: "Thomás Barbosa", kind: "Personal trainer", place: "Santa Isabel, SP", url: "https://thomasbarbosa.vercel.app/", image: "/projetos/thomasbarbosa-2x.webp" },
  ],
  services: [
    { title: "Sites e landing pages", text: "Páginas rápidas que levam o visitante a chamar no WhatsApp, pedir orçamento ou agendar." },
    { title: "Agendamento online", text: "O cliente escolhe serviço, profissional e horário pelo site. Você confirma pelo WhatsApp." },
    { title: "Sistema de gestão", text: "Um painel para controlar o dia a dia: agenda, clientes, vendas e dinheiro." },
    { title: "Controle de estoque", text: "Cada produto com custo, preço e quantidade. Toda entrada, venda e perda fica registrada." },
    { title: "Catálogos", text: "Serviços e produtos com preço claro, para o cliente escolher antes de chamar." },
    { title: "Convites e eventos", text: "Convite online com confirmação de presença e lista de presentes." },
  ],
  process: {
    heading: "Do primeiro contato\nao site no ar",
    title: "Como funciona",
    text: "Quatro etapas, com você acompanhando e aprovando cada uma.",
    steps: [
      { title: "Conversa", panel: "conversa" as const, text: "Você conta pelo WhatsApp o que faz, para quem e o que o site precisa resolver." },
      { title: "Primeira versão", panel: "versao" as const, text: "Montamos o site com os seus textos e fotos e enviamos o link para ver no celular." },
      { title: "Ajustes", panel: "ajustes" as const, text: "Você pede as mudanças e ajustamos até ficar do jeito que você quer." },
      { title: "No ar", panel: "noar" as const, text: "Publicamos no seu domínio, conectamos o WhatsApp e entregamos tudo funcionando." },
    ],
    chat: [
      { me: true, text: "Tenho uma barbearia e quero um site com agendamento." },
      { me: false, text: "Ótimo. Envie o logo, algumas fotos e a lista de serviços." },
      { me: true, text: "Mando hoje à tarde." },
    ],
    changes: [
      { id: "fotos", title: "Trocar a foto da capa", text: "Usar a foto da fachada.", on: true },
      { id: "precos", title: "Mostrar os preços", text: "Ao lado de cada serviço.", on: true },
      { id: "mapa", title: "Incluir o mapa", text: "Endereço e como chegar.", on: true },
      { id: "faq", title: "Perguntas frequentes", text: "Formas de pagamento e horários.", on: false },
    ],
    channels: [
      { id: "dominio", label: "Domínio", detail: "seunegocio.com.br", icon: "globe" as const, on: true },
      { id: "whats", label: "WhatsApp", detail: "Botão em todas as páginas", icon: "whats" as const, on: true },
      { id: "google", label: "Google", detail: "Pronto para ser encontrado", icon: "spark" as const, on: true },
    ],
    checks: ["Publicando o site", "Conectando o domínio", "Ligando o WhatsApp", "Conferindo no celular"],
  },
  stats: {
    title: "Feito para negócios locais.",
    items: [
      { value: 4, label: "sites entregues" },
      { value: 6, label: "tipos de solução" },
      { value: 100, suffix: "%", label: "pensado primeiro no celular" },
    ],
  },
  cta: { title: "Vamos tirar\nsua ideia do papel.", text: "Atendemos todo o Brasil, de forma remota." },
};
