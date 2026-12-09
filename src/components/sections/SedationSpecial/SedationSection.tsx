import Image from 'next/image';
import { ShieldCheck, Heart, Activity, CheckCircle2, Users, Stethoscope } from 'lucide-react';
import { clinicData } from '@/data/clinicInfo';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const procedureImages = [
  {
    src: '/assets/images/sedacao/Foto%20-%20Luciley%20.jpg',
    alt: 'Atendimento odontológico infantil com sedação consciente',
  },
  {
    src: '/assets/images/sedacao/Sedação%20theo(1).jpg',
    alt: 'Dentista acompanha criança durante atendimento com sedação consciente',
  },
  {
    src: '/assets/images/sedacao/Bianca.jpg',
    alt: 'Criança recebendo atendimento odontológico com sedação consciente',
  },
  {
    src: '/assets/images/sedacao/E%20heitor%20pediu%20para%20dormir%20durante%20o%20procedimento%20.jpg',
    alt: 'Atendimento odontológico infantil durante procedimento',
  },
  {
    src: '/assets/images/sedacao/Foto%20dente%2064%20restaurado.png',
    alt: 'Resultado de tratamento odontológico infantil',
  },
  {
    src: '/assets/images/sedacao/IMG-20251027-WA0079.jpg',
    alt: 'Equipe odontológica realizando atendimento infantil',
  },
  {
    src: '/assets/images/sedacao/Pac%20Valentina..jpg',
    alt: 'Criança sendo acompanhada durante atendimento odontológico',
  },
  {
    src: '/assets/images/sedacao/Sedac%CC%A7a%CC%83o%20para%20canal%20endodo%CC%82ntico.jpg',
    alt: 'Procedimento odontológico acompanhado pela equipe clínica',
  },
];

const sedationDetails = [
  {
    icon: Users,
    title: 'Para quem é indicada',
    items: [
      'Pacientes com medo ou ansiedade em relação ao dentista.',
      'Pacientes com necessidades especiais (TEA e PCD), como apoio ao acolhimento.',
      'Quem precisa de procedimentos mais longos e deseja mais conforto.',
      'Sempre após avaliação da Dra. Caroline, que confirma se a sedação é necessária e segura.',
    ],
  },
  {
    icon: Stethoscope,
    title: 'O que dá para fazer com sedação',
    items: [
      'Tratamento de canal.',
      'Extrações.',
      'Restaurações.',
      'Outros procedimentos odontológicos, com mais tranquilidade para o paciente.',
    ],
  },
];

export function SedationSection() {
  const points = [
    {
      icon: ShieldCheck,
      title: 'Segurança e Consciência',
      desc: 'O paciente não dorme profundamente; permanece calmo, consciente, respirando normalmente e respondendo aos comandos.',
    },
    {
      icon: Activity,
      title: 'Monitorização Rigorosa',
      desc: 'Sinais vitais e oxigenação acompanhados continuamente durante todo o procedimento.',
    },
    {
      icon: Heart,
      title: 'Sem Medo e Sem Traumas',
      desc: 'Evita contenção física e constrói uma relação leve e segura com o consultório.',
    },
  ];

  return (
    <section id="sedacao" className="py-20 bg-white overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Texto à esquerda */}
          <ScrollReveal direction="left" className="space-y-6">
            <span className="text-xs font-bold tracking-wider uppercase text-pink-600 bg-pink-100 px-4.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
              Procedimento Humanizado
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Como funciona a Sedação Consciente na prática?
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Muitos pacientes e famílias têm receio ao ouvir falar de sedação. No nosso consultório em Manaus, a técnica é administrada de forma leve e segura, permitindo que o paciente relaxe sem perder a consciência.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              <strong className="text-slate-800">O que é?</strong> A sedação consciente utiliza o <strong className="text-slate-800">óxido nitroso</strong>, conhecido como &ldquo;gás do riso&rdquo;. Ele promove relaxamento e reduz a ansiedade sem fazer o paciente dormir: durante todo o atendimento, o paciente permanece consciente, responde aos comandos normalmente e é monitorado continuamente, seguindo protocolos rigorosos de segurança.
            </p>

            <div className="space-y-4 pt-2">
              {points.map((pt, idx) => {
                const Icon = pt.icon;
                return (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="rounded-xl bg-pink-100 p-2.5 text-pink-600 shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{pt.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{pt.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/${clinicData.whatsappNumber}?text=${encodeURIComponent('Olá, Dra. Caroline! Gostaria de tirar dúvidas sobre a sedação consciente.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-xl bg-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-pink-600 transition-colors"
              >
                Falar com a Especialista sobre Sedação
              </a>
            </div>
          </ScrollReveal>

          {/* Galeria contínua para imagens dos procedimentos */}
          <ScrollReveal direction="right" delay={150}>
            <div
              role="region"
              aria-label="Imagens dos procedimentos disponíveis"
              className="@container/procedures mx-auto aspect-[9/16] max-h-[70svh] w-full max-w-[340px] overflow-hidden rounded-3xl border  bg-slate-100 border-[2px] border-pink-300"
            >
              <div className="procedure-image-marquee-track flex h-full w-max">
                {[0, 1].map((group) => (
                  <div
                    key={group}
                    aria-hidden={group === 1}
                    className="flex h-full shrink-0 items-center "
                  >
                    {procedureImages.map((image) => (
                      <div
                        key={`${group}-${image.src}`}
                        className="relative h-full w-[100cqw] shrink-0 overflow-hidden"
                      >
                        <Image
                          src={image.src}
                          alt={group === 0 ? image.alt : ''}
                          fill
                          sizes="(max-width: 1023px) min(100vw, 70svh), min(50vw, 70svh)"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Para quem é indicada e o que dá para fazer */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {sedationDetails.map((block, idx) => {
            const Icon = block.icon;
            return (
              <ScrollReveal key={block.title} direction="up" delay={idx * 100} className="flex">
                <div className="w-full rounded-3xl border-2 border-pink-200 bg-pink-50/40 p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-pink-100 p-2.5 text-pink-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">{block.title}</h3>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-slate-600 leading-relaxed">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pink-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal direction="up" delay={200}>
          <p className="mt-6 text-center text-sm text-slate-500 max-w-2xl mx-auto">
            Nem todo paciente precisa de sedação. Antes de indicá-la, a Dra. Caroline realiza uma avaliação completa para verificar se ela é realmente necessária e segura para cada caso.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}