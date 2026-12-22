export const projects = {
  deovita: {
    name: 'DeoVita',
    challenge: 'Após cinco anos e R$ 3 milhões em tentativas com ferramentas no-code, o aplicativo de saúde ainda não tinha chegado ao público.',
    solution: 'Reconstruímos o aplicativo com React e Node.js. A equipe também desenvolveu a própria solução de telemedicina para substituir uma API de terceiros.',
    result: 'O MVP foi ao ar em menos de seis meses. O app passou de 100 mil downloads e a telemedicina própria gerou R$ 1,4 milhões/ano de economia.',
  },
  lapets: {
    name: 'LaPets',
    challenge: 'Uma mensagem sobre uma vacina pode virar um agendamento. A equipe precisa saber quem já respondeu e quais horários foram reservados.',
    solution: 'Criamos uma caixa de entrada para o WhatsApp com filas por setor e uma agenda para consultas, vacinas, banho e tosa.',
    result: 'A equipe acompanha conversas pendentes, identifica os atendimentos do assistente e consulta os horários de cada profissional.',
  },
  cdconnect: {
    name: 'Central Drilling Connect',
    challenge: 'Antes de perfurar, a equipe precisa relacionar o local da obra às informações técnicas de cada poço.',
    solution: 'Criamos um fluxo que começa com a marcação no mapa, reúne referências da região e gera um perfil preliminar para revisão.',
    result: 'No celular, a equipe pode conferir as camadas do solo, as profundidades e o revestimento proposto antes de salvar o projeto.',
  },
  rastreiocar: {
    name: 'Rastreio Car',
    challenge: 'Além de localizar um veículo, o usuário precisa entender o caminho que ele percorreu.',
    solution: 'O aplicativo apresenta o histórico por período em um mapa, com horários e controles para reproduzir o trajeto.',
    result: 'É possível acompanhar a sequência dos deslocamentos pelo celular. A demonstração usa uma rota simulada no Meireles, em Fortaleza.',
  },
  ldesk: {
    name: 'LDesk',
    challenge: 'A equipe da Listados precisava acompanhar a fila de suporte e encontrar chamados individuais.',
    solution: 'Criamos um painel com uma visão geral do atendimento e uma lista para consultar os tickets.',
    result: 'A equipe pode passar da visão geral para os chamados que precisam de atenção. A prévia usa dados de demonstração.',
  },
  'infinity-iqvia': {
    name: 'Infinity + IQVIA',
    challenge: 'A Infinity Distribuidora usa o ERP WinThor e precisava compartilhar informações com a IQVIA, que atua com tecnologia e análise de dados em saúde.',
    solution: 'Desenvolvemos uma integração entre o WinThor da distribuidora e os sistemas da IQVIA.',
    result: 'Os dados de operação da Infinity podem seguir do ERP para os sistemas de análise da IQVIA.',
  },
  sites: {
    name: 'Sites institucionais',
    challenge: 'Um hospital veterinário, uma construtora, um sindicato e uma empresa de rastreamento recebem visitantes com necessidades diferentes.',
    solution: 'Desenvolvemos páginas próprias para a JULIPET 24 horas, a SS&B Construtora, o SINCONPE/CE e a Protege Express.',
    result: 'Cada organização apresenta seus serviços e canais de contato com identidade própria. Selecione uma prévia para visitar o site publicado.',
  },
};

export type ProjectId = keyof typeof projects;
