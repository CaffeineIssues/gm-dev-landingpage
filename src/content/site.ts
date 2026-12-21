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
  { icon: 'phone', title: '100 mil+ downloads', text: 'App DeoVita, reconstruído do zero depois de anos travado.', href: '#cases' },
  { icon: 'money', title: 'R$ 1,4 milhões/ano economizados', text: 'Telemedicina própria no lugar de uma API cara de terceiros.', href: '#cases' },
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
  logo: { letter: 'D', color: '#087653' },
  subtitle: 'Saúde · App mobile',
  stats: [
    { icon: 'phone', value: '100 mil+', label: 'downloads' },
    { icon: 'money', value: 'R$ 1,4 milhões/ano', label: 'de economia' },
  ] as Stat[],
  cta: { label: 'Case DeoVita', href: '#contato' },
};

export const rescueCard = {
  eyebrow: 'Serviço',
  title: 'Seu projeto parou no meio do caminho?',
  text: 'Avaliamos o código, identificamos o que dá para aproveitar e montamos um plano para colocar seu projeto no ar.',
  cta: { label: 'Pedir diagnóstico', href: '#contato' },
  image: '/images/rescue-3d.webp',
  imageLabel: 'Engrenagem, código, foguete e lista de tarefas',
};

export const lapets = {
  brand: 'LaPets',
  title: 'Nosso SaaS para o mercado pet',
  text: 'O LaPets é um produto próprio da GM. Nossa equipe cuida de cada etapa, do desenvolvimento à manutenção e às novas versões.',
  image: '/images/cases/lapets-phone.webp',
  imageLabel: 'Mão segurando um celular com a foto de um cachorro',
  site: 'lapets.com.br',
  cta: { label: 'Conhecer o LaPets', href: 'https://lapets.com.br' },
};

export const splitCase = {
  brand: 'Central Drilling Connect',
  title: 'Software sob medida para perfuração',
  text: 'Desenvolvemos o Central Drilling Connect para atender à rotina de quem trabalha com perfuração.',
  image: '/images/cases/central-phone.webp',
  imageLabel: 'Dois celulares com fotos de plataformas de perfuração',
  logo: { letter: 'C', color: '#1F2937' },
  subtitle: 'Plataforma sob medida',
  cta: { label: 'Pedir proposta', href: '#contato' },
};

export type GridCard = {
  theme: 'teal' | 'white' | 'rust' | 'gray';
  eyebrow: string;
  title: string;
  text: string;
  cta: { label: string; href: string };
  image: string;
  imageLabel: string;
};

export const gridCards: GridCard[] = [
  {
    theme: 'teal',
    eyebrow: 'App mobile',
    title: 'Rastreio Car',
    text: 'Aplicativo para acompanhar a localização de veículos pelo celular.',
    cta: { label: 'Criar um app', href: '#contato' },
    image: '/images/cases/rastreio.webp',
    imageLabel: 'Carro e marcador de localização no mapa',
  },
  {
    theme: 'white',
    eyebrow: 'Sistema · Listados',
    title: 'LDesk',
    text: 'Sistema desenvolvido sob medida para a equipe da Listados.',
    cta: { label: 'Criar um sistema', href: '#contato' },
    image: '/images/cases/ldesk.webp',
    imageLabel: 'Notebook com pasta de documentos',
  },
  {
    theme: 'rust',
    eyebrow: 'Integração',
    title: 'Infinity + IQVIA',
    text: 'Conectamos os sistemas da Infinity Distribuidora e da IQVIA para a troca de dados.',
    cta: { label: 'Integrar sistemas', href: '#contato' },
    image: '/images/cases/infinity-iqvia.webp',
    imageLabel: 'Servidores conectados',
  },
  {
    theme: 'gray',
    eyebrow: 'Sites',
    title: 'Sites institucionais',
    text: 'JULIPET 24 horas, SS&B Construtora, SINCONPE/CE e Protege Express.',
    cta: { label: 'Criar um site', href: '#contato' },
    image: '/images/cases/websites.webp',
    imageLabel: 'Janelas de navegador sobrepostas',
  },
];

export const services = [
  { label: 'Resgate de projetos', href: '#resgate' },
  { label: 'Novos softwares', href: '#servicos' },
  { label: 'Upgrade de software', href: '#servicos' },
  { label: 'APIs e integrações', href: '#servicos' },
];

export const formCopy = {
  title: 'Seu projeto travou?',
  invitation: 'Conta pra gente',
  name: 'Nome',
  nameHint: 'Seu nome',
  email: 'E-mail',
  emailHint: 'voce@empresa.com',
  project: 'Sobre o projeto',
  projectHint: 'O que você tem hoje e onde travou',
  submit: 'Continuar no WhatsApp',
  confirm: 'Confirme o envio no WhatsApp.',
  reopen: 'Abrir novamente',
  message: (data: FormData) =>
    `Olá! Sou ${data.get('nome')} (${data.get('email')}).\n\n${data.get('mensagem')}`,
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
