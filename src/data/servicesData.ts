export interface SpecialtyService {
  id: string;
  title: string;
  badge: string;
  description: string;
  imageSrc: string;
  fullDetails: string;
}

export const clinicSpecialties: SpecialtyService[] = [
  {
    id: 'sedacao',
    title: 'Sedação Consciente',
    badge: 'Destaque',
    description:
      'Procedimento seguro para pacientes com fobia, medo extremo ou que necessitam de intervenções longas sem traumas.',
    imageSrc: '/assets/images/sedacao/sedacao-03.jpg', // Substitua pela foto com a máscara
    fullDetails:
      'A sedação consciente com óxido nitroso relaxa o paciente, mantendo todos os reflexos vitais ativos e permitindo um tratamento totalmente indolor e tranquilo.',
  },
  {
    id: 'tea-pcd',
    title: 'Acolhimento TEA & PCD',
    badge: 'Especializada',
    description:
      'Atendimento humanizado com adaptação sensorial e respeito ao ritmo de crianças e pacientes neurodivergentes.',
    imageSrc: '/assets/images/acolhimento/IMG-20251020-WA0148.jpg', // Substitua pela foto com a máscara
    fullDetails:
      'Abordagem personalizada sem contenção forçada, ambiente preparado com iluminação suave, dessensibilização lúdica e acolhimento contínuo da família.',
  },
//   {
//     id: 'odontopediatria',
//     title: 'Odontopediatria Integrativa',
//     badge: 'Preventivo',
//     description:
//       'Cuidado completo desde o nascimento e primeira dentição, com foco em prevenção e condicionamento lúdico.',
//     imageSrc: '/assets/images/Foto%2023-01-2026,%2015%2031%2048.png',
//     fullDetails:
//       'Acompanhamento do crescimento facial, profilaxia, aplicação de flúor e educação com foco na criação de hábitos saudáveis e sorrisos sem medo.',
//   },
  {
    id: 'cirurgia-reabilitacao',
    title: 'Reabilitação & Cirurgia',
    badge: 'Procedimentos',
    description:
      'Frenectomia lingual em bebês, reabilitação oral e tratamentos cirúrgicos com recuperação suave.',
    imageSrc: '/assets/images/cirurgias/IMG-20251106-WA0050.jpg',
    fullDetails:
      'Técnicas minimamente invasivas de frenectomia para facilitar a amamentação e reabilitação oral planejada para devolver função e conforto ao sorriso.',
  },
];

export interface GeneralProcedure {
  id: string;
  title: string;
  badge: string;
  description: string;
  fullDetails: string;
}

// Procedimentos do dia a dia, exibidos em cards compactos abaixo das especialidades principais.
export const generalProcedures: GeneralProcedure[] = [
  {
    id: 'canal',
    title: 'Canal',
    badge: 'Endodontia',
    description: 'Tratamento de canal para eliminar a dor e preservar o dente natural.',
    fullDetails:
      'O tratamento de canal remove a polpa inflamada ou infectada e sela o interior do dente, aliviando a dor e evitando a perda do dente. Pode ser realizado com sedação consciente para mais conforto do paciente.',
  },
  {
    id: 'extracao',
    title: 'Extração',
    badge: 'Cirurgia',
    description: 'Remoção de dentes com planejamento cuidadoso e foco no conforto.',
    fullDetails:
      'Quando o dente não pode ser preservado, a extração é planejada com cuidado, com orientação completa sobre o pós-operatório. Pode ser associada à sedação consciente para pacientes com medo ou ansiedade.',
  },
  {
    id: 'limpeza',
    title: 'Limpeza Dental',
    badge: 'Prevenção',
    description: 'Remoção de placa e tártaro com orientação de higiene para toda a família.',
    fullDetails:
      'A limpeza dental (profilaxia) remove a placa bacteriana e o tártaro, ajudando a prevenir cáries e problemas na gengiva. Na consulta, também orientamos sobre a escovação e os cuidados em casa.',
  },
  {
    id: 'restauracoes',
    title: 'Restaurações',
    badge: 'Estética',
    description: 'Recuperação de dentes com cárie ou fraturas, preservando a estrutura dental.',
    fullDetails:
      'As restaurações devolvem forma, função e estética a dentes afetados por cárie ou fraturas, com materiais da cor do dente e técnicas que preservam ao máximo a estrutura dental.',
  },
];