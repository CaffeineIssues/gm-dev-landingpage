// All copy and project data for the home page lives here.
// Replace every [BRACKETED] value with real content before going live.
// Images: drop files into /public/images and set the `image` paths below.
// While an image is missing, the page shows a labelled placeholder.
// Prompts to generate each image are in /reference/IMAGE_PROMPTS.md.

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
  whatsapp: 'https://wa.me/[NUMERO_COM_DDI]',
  email: '[E-MAIL DA GM]',
  linkedin: '[URL DO LINKEDIN]',
  github: 'https://github.com/CaffeineIssues',
  instagram: '[URL DO INSTAGRAM]',
};

export const company = {
  name: 'GM Desenvolvimento',
  legalName: 'GM Desenvolvimento de Software LTDA',
  cnpj: '[00.000.000/0001-00]',
  city: 'Fortaleza, CE',
};

export const nav = [
  { label: 'GM Desenvolvimento', href: '#topo' },
  { label: 'Destaques', href: '#destaques' },
  { label: 'Cases', href: '#cases' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Fale com a gente', href: '#contato' },
];

export const hero = {
  title: 'A GM Desenvolvimento destrava o seu software',
  subtitle: 'Software sob medida e resgate de projetos travados. Web, mobile e APIs. Fortaleza, CE.',
  image: '', // e.g. '/images/gabriel-bw.png' (see IMAGE_PROMPTS.md #1)
  imageLabel: 'Foto do Gabriel em P&B, recortada',
};

export const highlightFeature = {
  icon: 'wrench' as IconName,
  title: 'Resgate de projetos',
  text: 'Fornecedor sumiu, código legado ou no-code que não escala: a gente assume e coloca no ar.',
  href: '#cases',
};

export const highlights: { icon: IconName; title: string; text: string; href?: string }[] = [
  // DeoVita was an employment (2022-2025). Decide whether to keep these as founder experience.
  { icon: 'phone', title: '100 mil+ downloads', text: 'App DeoVita, reconstruído do zero depois de anos travado.', href: '#cases' },
  { icon: 'money', title: 'R$ 1,4 mi por ano economizados', text: 'Telemedicina própria no lugar de uma API cara de terceiros.', href: '#cases' },
  { icon: 'search', title: 'Diagnóstico antes da proposta', text: 'Analisamos o código e o que já existe antes de orçar.' },
  { icon: 'sprint', title: 'Entregas a cada sprint', text: 'Você acompanha o progresso e testa cada entrega.' },
  { icon: 'paw', title: 'LaPets, nosso SaaS', text: 'Produto próprio para o mercado pet, criado e mantido pela GM.', href: '#lapets' },
  { icon: 'code', title: 'Laravel, Node e React', text: 'Web, mobile com React Native, APIs e integrações.' },
];

export type Stat = { icon: IconName; value: string; label: string };

export const featuredCase = {
  id: 'deovita',
  brand: 'DeoVita',
  title: 'De 5 anos travado a 100 mil downloads',
  text: 'Depois de R$ 3 milhões em tentativas com no-code, o app de saúde foi reconstruído em React e Node.js, com o MVP no ar em menos de 6 meses.',
  image: '',
  imageLabel: 'Celular deitado com o app DeoVita',
  logo: { letter: 'D', color: '#0E9F6E' },
  subtitle: 'Saúde · App mobile',
  stats: [
    { icon: 'phone', value: '100 mil+', label: 'downloads' },
    { icon: 'money', value: 'R$ 1,4 mi/ano', label: 'de economia' },
  ] as Stat[],
  cta: { label: 'Case DeoVita', href: '#contato' },
};

export const rescueCard = {
  eyebrow: 'Serviço',
  title: 'Seu projeto parou no meio do caminho?',
  text: 'Analisamos o código e o que já foi feito, e mostramos o caminho mais curto até a entrega.',
  cta: { label: 'Pedir diagnóstico', href: '#contato' },
  image: '',
  imageLabel: 'Ilustração 3D (engrenagem, código, foguete)',
};

export const lapets = {
  brand: 'LaPets',
  title: 'Nosso SaaS para o mercado pet',
  text: 'Criado, mantido e evoluído pela GM. [UMA LINHA SOBRE O QUE O LAPETS RESOLVE]',
  image: '',
  imageLabel: 'Mão segurando celular com o LaPets',
  site: 'lapets.com.br',
  cta: { label: 'Conhecer o LaPets', href: 'https://lapets.com.br' },
};

export const splitCase = {
  brand: 'Central Drilling Connect',
  title: '[O QUE O SISTEMA RESOLVE, EM UMA FRASE]',
  text: '[Para quem é, o que a GM construiu e o que mudou depois.]',
  image: '',
  imageLabel: 'Telas do Central Drilling Connect',
  logo: { letter: 'C', color: '#1F2937' },
  subtitle: '[Segmento]',
  stats: [{ icon: 'code', value: 'Plataforma', label: '[web, app ou API]' }] as Stat[],
  cta: { label: 'Ver telas', href: '#contato' },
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
    text: 'Aplicativo da Rastreio Car. [O QUE O APP FAZ PARA O CLIENTE]',
    cta: { label: 'Ver case', href: '#contato' },
    image: '',
    imageLabel: 'Telas do app Rastreio Car',
  },
  {
    theme: 'white',
    eyebrow: 'Sistema · Listados',
    title: 'LDesk',
    text: 'Sistema criado para a Listados. [O QUE O LDESK FAZ]',
    cta: { label: 'Ver case', href: '#contato' },
    image: '',
    imageLabel: 'Tela do LDesk',
  },
  {
    theme: 'rust',
    eyebrow: 'Integração',
    title: 'Infinity + IQVIA',
    text: 'Integração entre a Infinity Distribuidora e a IQVIA. [O QUE A INTEGRAÇÃO AUTOMATIZA]',
    cta: { label: 'Ver case', href: '#contato' },
    image: '',
    imageLabel: 'Diagrama da integração',
  },
  {
    theme: 'gray',
    eyebrow: 'Sites',
    title: 'Sites institucionais',
    text: 'JULIPET 24 horas, SS&B Construtora, SINCONPE/CE e Protege Express.',
    cta: { label: 'Ver sites', href: '#contato' },
    image: '',
    imageLabel: 'Prints dos quatro sites',
  },
];

export const services = [
  { label: 'Resgate de projetos', href: '#cases' },
  { label: 'Novos softwares', href: '#servicos' },
  { label: 'Upgrade de software', href: '#servicos' },
  { label: 'APIs e integrações', href: '#servicos' },
];
