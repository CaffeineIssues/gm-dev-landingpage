// All copy and project data for the home page lives here.

export type IconName =
  | 'wrench'
  | 'phone'
  | 'money'
  | 'search'
  | 'sprint'
  | 'paw'
  | 'code'
  | 'arrowUpRight'
  | 'whatsapp'
  | 'linkedin'
  | 'github'
  | 'instagram';

export const contact = {
  whatsapp: 'https://wa.me/5585996104200',
  email: 'contato@gmdesenvolvimento.com.br',
  github: 'https://github.com/CaffeineIssues',
};

export const company = {
  name: 'GM Desenvolvimento',
  legalName: 'GM Desenvolvimento de Software LTDA',
  city: 'Fortaleza, CE',
};

export const nav = [
  { label: 'GM Desenvolvimento', href: '#topo' },
  { label: 'Destaques', href: '#destaques' },
  { label: 'Cases', href: '#cases' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Contato', href: '#contato' },
];

export const hero = {
  title: ['Criamos software', 'e resgatamos projetos', 'travados.'],
  subtitle: 'Web, mobile e APIs. De Fortaleza para o Brasil.',
  image: '/images/gabriel-profile.png',
  imageLabel: 'Gabriel, fundador da GM Desenvolvimento, de perfil',
};

export const highlightFeature = {
  icon: 'wrench' as IconName,
  title: 'Resgate de projetos',
  text: 'O fornecedor sumiu ou o sistema parou de acompanhar o negócio? A gente assume o código e retoma a entrega.',
  href: '#resgate',
};

export const highlights: { icon: IconName; title: string; text: string; href?: string }[] = [
  { icon: 'search', title: 'Diagnóstico antes da proposta', text: 'Analisamos o código e o que já existe antes de orçar.' },
  { icon: 'sprint', title: 'Entregas frequentes', text: 'Você acompanha o progresso e testa cada entrega.' },
  { icon: 'paw', title: 'LaPets, nosso SaaS', text: 'Produto próprio para o mercado pet, criado e mantido pela GM.', href: '#lapets' },
  { icon: 'code', title: 'Laravel, Node e React', text: 'Web, mobile com React Native, APIs e integrações.' },
];

export type Stat = { icon: IconName; value: string; label: string };

export const featuredCase = {
  id: 'deovita',
  brand: 'DeoVita',
  title: 'De 5 anos travado a 100 mil downloads',
  text: 'Depois de R$ 3 milhões em tentativas com no-code, o app de saúde foi reconstruído em React e Node.js, com o MVP no ar em menos de 6 meses.',
  image: '/images/cases/deovita.jpg',
  device: '/images/cases/deovita-phone.webp',
  imageLabel: 'Tela inicial do aplicativo DeoVita com telemedicina, clube de vantagens e atendimento presencial',
  logo: '/logo/deovita.png',
  subtitle: 'Saúde · App mobile',
  stats: [
    { icon: 'phone', value: '100 mil+', label: 'downloads' },
    { icon: 'money', value: 'R$ 1,4 milhões/ano', label: 'de economia' },
  ] as Stat[],
};

export const rescueCard = {
  eyebrow: 'Serviço',
  title: 'Seu projeto parou no meio do caminho?',
  text: 'Avaliamos o código, identificamos o que dá para aproveitar e montamos um plano para colocar seu projeto no ar.',
  cta: { label: 'Pedir diagnóstico', href: '#contato' },
  image: '/images/rescue-office.png',
  imageLabel: 'Equipe de desenvolvimento em um terraço ao anoitecer, em pixel art',
};

export const lapets = {
  brand: 'LaPets',
  wordmark: '/logo/lapets.svg',
  logo: '/logo/lapets-icon.svg',
  title: 'Nosso SaaS para o mercado pet',
  text: 'O LaPets é um produto próprio da GM. Nossa equipe cuida de cada etapa, do desenvolvimento à manutenção e às novas versões.',
  image: '/images/cases/lapets-phone.webp',
  imageLabel: 'Tela de atendimento do LaPets com filas e conversas de exemplo pelo WhatsApp',
  site: 'lapets.com.br',
  cta: { label: 'Conhecer o LaPets', href: 'https://lapets.com.br' },
};

export const splitCase = {
  brand: 'Central Drilling Connect',
  title: 'Software sob medida para perfuração',
  text: 'Desenvolvemos o Central Drilling Connect para atender à rotina de quem trabalha com perfuração.',
  screens: [
    { src: '/images/cases/cdconnect-map.png', crop: { x: 138, y: 7, width: 402 }, alt: 'Localização de um poço no mapa por satélite do CDConnect' },
    { src: '/images/cases/cdconnect-profile.png', crop: { x: 159, y: 98, width: 360 }, alt: 'Perfil construtivo e litológico do poço no CDConnect' },
  ],
  logo: '/logo/cdconnect.png',
  subtitle: 'Plataforma sob medida',
  cta: { label: 'Pedir proposta', href: '#contato' },
};

export type GridCard = {
  routeMap?: string;
  laptop?: boolean;
  logo?: { src: string; width: number; height: number };
  clientLogo?: string;
  integrationLogos?: { infinity: string; iqvia: string };
  eyebrow: string;
  title: string;
  text: string;
  cta: { label: string; href: string };
} & (
  | { theme: 'teal' | 'white' | 'rust'; id: 'rastreiocar' | 'ldesk' | 'infinity-iqvia'; image: string; imageLabel: string }
  | { theme: 'gray'; id: 'sites' }
);

export const gridCards: GridCard[] = [
  {
    id: 'rastreiocar',
    theme: 'teal',
    eyebrow: 'App mobile',
    title: 'Rastreio Car',
    logo: { src: '/logo/rastreiocar-light.svg', width: 147, height: 55 },
    text: 'Aplicativo para acompanhar a localização de veículos pelo celular.',
    cta: { label: 'Criar um app', href: '#contato' },
    routeMap: '/images/cases/rastreiocar-route.png',
    image: '/images/cases/rastreiocar-historico.png',
    imageLabel: 'Histórico do Rastreio Car com rota simulada pelas ruas do Meireles, em Fortaleza',
  },
  {
    id: 'ldesk',
    theme: 'white',
    eyebrow: 'Sistema · Listados',
    clientLogo: '/logo/listados.png',
    title: 'LDesk',
    text: 'Sistema desenvolvido sob medida para a equipe da Listados.',
    cta: { label: 'Criar um sistema', href: '#contato' },
    laptop: true,
    image: '/images/cases/ldesk-dashboard.svg',
    imageLabel: 'LDesk com painel de suporte e lista de tickets simulados',
  },
  {
    id: 'infinity-iqvia',
    theme: 'rust',
    eyebrow: 'Integração',
    title: 'Infinity + IQVIA',
    integrationLogos: { infinity: '/logo/infinity.png', iqvia: '/logo/iqvia.svg' },
    text: 'A Infinity Distribuidora usa o WinThor para gerenciar suas operações. Integramos esse sistema aos da IQVIA, empresa de tecnologia e análise de dados para o setor de saúde.',
    cta: { label: 'Integrar sistemas', href: '#contato' },
    image: '/images/cases/winthor-iqvia.svg',
    imageLabel: 'Troca de dados entre o WinThor da Infinity Distribuidora e a IQVIA',
  },
  {
    theme: 'gray',
    eyebrow: 'Sites',
    title: 'Sites institucionais',
    text: 'JULIPET 24 horas, SS&B Construtora, SINCONPE/CE e Protege Express.',
    cta: { label: 'Criar um site', href: '#contato' },
    id: 'sites',
  },
];

export const services = [
  { label: 'Resgate de projetos', href: '#resgate', text: 'Revisamos o código, separamos o que pode ser aproveitado e definimos a ordem das correções para retomar as entregas.', example: 'Como funciona' },
  { label: 'Novos softwares', href: '#ldesk', text: 'Da primeira versão ao lançamento, criamos aplicativos e sistemas web para a rotina da sua equipe.', example: 'Ver o LDesk' },
  { label: 'Upgrade de software', href: '#deovita', text: 'Atualizamos sistemas que ficaram difíceis de manter. Planejamos a migração por etapas e testamos os fluxos que sua equipe usa todos os dias.', example: 'Ver a DeoVita' },
  { label: 'APIs e integrações', href: '#infinity-iqvia', text: 'Conectamos sistemas que precisam compartilhar informações, como um ERP e uma plataforma de análise de dados.', example: 'Ver Infinity + IQVIA' },
];

export const formCopy = {
  title: 'Seu projeto travou?',
  invitation: 'Conta pra gente',
  name: 'Nome',
  nameHint: 'Seu nome',
  email: 'E-mail (opcional)',
  emailHint: 'voce@empresa.com',
  project: 'Sobre o projeto',
  projectHint: 'O que você quer criar ou resolver?',
  submit: 'Continuar no WhatsApp',
  confirm: 'Confirme o envio no WhatsApp.',
  reopen: 'Abrir novamente',
  message: (data: FormData) =>
    `Olá! Sou ${data.get('nome')}${data.get('email') ? ' (' + data.get('email') + ')' : ''}.\n\n${data.get('mensagem')}`,
};

export const footer = {
  title: 'Vamos destravar o seu projeto?',
  description: 'Software sob medida e resgate de projetos travados. Web, mobile e APIs, de Fortaleza para todo o Brasil.',
  whatsapp: 'Falar no WhatsApp',
  email: 'Mandar e-mail',
  navigation: 'Navegação',
  services: 'Serviços',
  contact: 'Contato',
  back: 'Voltar ao topo',
};
