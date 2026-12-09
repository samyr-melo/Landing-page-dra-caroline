export interface FaqQuestion {
  id: string;
  category: 'sedacao' | 'tea' | 'primeira-vez' | 'geral';
  question: string;
  answer: string;
}

export const faqCategories = [
  { id: 'todos', label: 'Todas as Dúvidas' },
  { id: 'sedacao', label: 'Sedação Consciente' },
  { id: 'tea', label: 'TEA e PCD' },
  { id: 'primeira-vez', label: 'Primeira Consulta' },
];

export const faqList: FaqQuestion[] = [
  {
    id: 'primeira-consulta',
    category: 'primeira-vez',
    question: 'Como é a primeira consulta?',
    answer: 'A primeira consulta é um momento de acolhimento e adaptação. Queremos que a criança conheça o consultório, crie confiança e tenha uma experiência leve e positiva. Nessa visita, avaliamos a saúde bucal, observamos o comportamento da criança, orientamos os responsáveis sobre prevenção e, se necessário, planejamos os próximos passos do tratamento.',
  },
  {
    id: 'duracao-consulta',
    category: 'primeira-vez',
    question: 'Quanto tempo dura a consulta?',
    answer: 'A primeira consulta costuma durar entre 1h30 e 2h, pois realizamos uma avaliação detalhada, conversamos com a família e planejamos o tratamento. Em alguns casos é possível realizar alguns procedimentos, principalmente em casos de urgência.',
  },
  {
    id: 'oxido-nitroso',
    category: 'sedacao',
    question: 'O que é óxido nitroso?',
    answer: 'O óxido nitroso, conhecido como "gás do riso", é o fármaco utilizado na sedação consciente. Sua ação promove relaxamento e reduz a ansiedade sem fazer o paciente dormir. Durante todo o atendimento, o paciente permanece consciente, responde aos comandos normalmente e é monitorado continuamente, seguindo protocolos rigorosos de segurança.',
  },
  {
    id: 'sedacao-segura',
    category: 'sedacao',
    question: 'A sedação consciente é segura?',
    answer: 'Sim. Quando indicada e realizada por uma profissional habilitada, seguindo protocolos de segurança e monitoramento, a sedação consciente é um procedimento seguro.',
  },
  {
    id: 'sedacao-dormir',
    category: 'sedacao',
    question: 'Meu filho vai dormir durante a sedação?',
    answer: 'O paciente não dorme profundamente em nossa cadeira. Trabalhando com sedação consciente, nosso paciente está sempre responsivo e respirando normalmente.',
  },
  {
    id: 'sedacao-indicacao',
    category: 'sedacao',
    question: 'Qualquer criança pode fazer sedação consciente?',
    answer: 'Nem sempre. Antes de indicar a sedação, a Dra. Caroline realiza uma avaliação completa para verificar se ela é realmente necessária e segura para aquele paciente.',
  },
  {
    id: 'autismo',
    category: 'tea',
    question: 'Crianças com autismo podem ser atendidas?',
    answer: 'Sim. A Dra. Caroline possui experiência no atendimento de pacientes com necessidades especiais e adapta toda a abordagem às necessidades de cada criança.',
  },
  {
    id: '2',
    category: 'sedacao',
    question: 'Quais os cuidados necessários antes da sedação?',
    answer: 'É realizada uma triagem completa de saúde prévia e orientado um período de jejum leve conforme a idade da criança. Durante todo o procedimento, os sinais vitais e a oxigenação são monitorados continuamente.',
  },
  {
    id: '3',
    category: 'tea',
    question: 'Como funciona a preparação para crianças no espectro autista (TEA)?',
    answer: 'Trabalhamos com previsibilidade comportamental, comunicação visual adaptada e estímulos sensoriais controlados (luz dimerizada e redução de ruídos), respeitando sempre o tempo e as particularidades de cada paciente.',
  },
  {
    id: '4',
    category: 'primeira-vez',
    question: 'A partir de que idade o bebê deve ir ao dentista pela primeira vez?',
    answer: 'O momento ideal é com o nascimento dos primeiros dentinhos (geralmente por volta dos 6 meses). A consulta preventiva evita cáries precoces da infância e instrui os pais sobre a higienização correta.',
  },
  {
    id: '5',
    category: 'geral',
    question: 'O consultório aceita convênios ou emite nota para reembolso?',
    answer: 'Os atendimentos são particulares para garantir consultas sem pressa e altamente individualizadas. Disponibilizamos recibo e relatório detalhado para que a família possa pedir reembolso integral ou parcial junto à sua operadora de saúde.',
  },
];