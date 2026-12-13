export const languages = { pt: 'Português', en: 'English' } as const;
export type Lang = keyof typeof languages;

export const contact = {
  email: 'aureliomagalhaes.dev@gmail.com',
  github: 'https://github.com/LeloJNM',
  linkedin: 'https://www.linkedin.com/in/aureliomagalhaes/',
};

export const ui = {
  pt: {
    'meta.title': 'Aurélio Magalhães, Engenharia de Computação',
    'meta.description':
      'Portfólio de Aurélio Magalhães: robô tutor por voz, app de vendas offline-first e computador de bordo para minifoguetes.',
    'meta.ogAlt': 'Aurélio Magalhães, back-end e full-stack com Python, Node.js e React. Ao lado, o robô tutor por voz e a placa ESP32-S3.',
    'nav.label': 'Principal',
    'nav.skip': 'Pular para o conteúdo',
    'fig': 'Fig.',
    'hero.email': 'E-mail',
    'nav.projects': 'Projetos',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.switch': 'English',
    'hero.pitch':
      'Estudante de Engenharia de Computação na UFPB. Desenvolvo back-end e full-stack com Python, Node.js e React, além de IA de voz e sistemas embarcados.',
    'hero.status': 'Procurando estágio, trainee ou vaga júnior, em João Pessoa ou remoto.',
    'hero.cv': 'Baixar currículo (PDF)',
    'hero.figure': 'O robô tutor por voz e a placa ESP32-S3: o anel de luz verde indica o estado da conversa.',
    'hero.figureAlt': 'O robô tutor por voz com os olhos de LED azuis acesos, ao lado da placa ESP32-S3 com o anel de luz verde aceso',
    'projects.title': 'Projetos',
    'about.title': 'Sobre mim',
    'about.body': [
      'Sou técnico em Eletrônica pelo IFPB e estou na reta final de Engenharia de Computação na UFPB. Hoje sou bolsista de pesquisa no Laboratório TRIL e desenvolvedor full-stack voluntário no GranTrack, sistema de vendas de campo em produção em 6 lojas.',
      'Gosto de ensinar: fui monitor de Circuitos Digitais I, instrutor de robótica com Arduino e montei um curso de 120 horas de microcontroladores para 15 jovens no projeto Paraíba Digital.',
    ],
    'contact.title': 'Contato',
    'contact.body': 'O jeito mais rápido de falar comigo é por email.',
    'project.back': 'Voltar aos projetos',
    'project.specs': 'Ficha técnica',
    'project.photos': 'Fotos',
    'project.videos': 'Vídeos',
    'project.repo': 'Ver o código no GitHub',
    'project.open': 'Ampliar foto',
    'project.close': 'Fechar',
    'footer.place': 'João Pessoa, PB, Brasil',
  },
  en: {
    'meta.title': 'Aurélio Magalhães, Computer Engineering',
    'meta.description':
      'Portfolio of Aurélio Magalhães: a voice tutor robot, an offline-first sales app and a flight computer for model rockets.',
    'meta.ogAlt': 'Aurélio Magalhães, back-end and full-stack with Python, Node.js and React. Next to it, the voice tutor robot and the ESP32-S3 board.',
    'nav.label': 'Main',
    'nav.skip': 'Skip to content',
    'fig': 'Fig.',
    'hero.email': 'Email',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.switch': 'Português',
    'hero.pitch':
      'Computer Engineering student at UFPB, Brazil. I build back-end and full-stack systems with Python, Node.js and React, plus voice AI and embedded systems.',
    'hero.status': 'Looking for an internship, trainee or junior role, remote or in João Pessoa.',
    'hero.cv': 'Download CV (PDF, in Portuguese)',
    'hero.figure': 'The voice tutor robot and the ESP32-S3 board: the green light ring shows the state of the conversation.',
    'hero.figureAlt': 'The voice tutor robot with its blue LED eyes lit, next to the ESP32-S3 board with its green light ring on',
    'projects.title': 'Projects',
    'about.title': 'About me',
    'about.body': [
      'I hold an Electronics Technician degree from IFPB and I am in the final stretch of Computer Engineering at UFPB. I am a research scholarship holder at the TRIL lab and a volunteer full-stack developer on GranTrack, a field sales system in production in 6 stores.',
      'I like teaching: I was a teaching assistant for Digital Circuits I, an Arduino robotics instructor, and I designed a 120-hour microcontrollers course for 15 young people in the Paraíba Digital project.',
    ],
    'contact.title': 'Contact',
    'contact.body': 'Email is the fastest way to reach me.',
    'project.back': 'Back to projects',
    'project.specs': 'Specs',
    'project.photos': 'Photos',
    'project.videos': 'Videos',
    'project.repo': 'View the code on GitHub',
    'project.open': 'Enlarge photo',
    'project.close': 'Close',
    'footer.place': 'João Pessoa, PB, Brazil',
  },
} as const;

export type UiKey = keyof (typeof ui)['pt'];

export function t(lang: Lang) {
  return <K extends UiKey>(key: K) => ui[lang][key];
}

export const cvHref = '/cv/curriculo-aurelio-magalhaes.pdf';

export function homeHref(lang: Lang) {
  return lang === 'pt' ? '/' : '/en/';
}

export function projectHref(lang: Lang, slug: string) {
  return lang === 'pt' ? `/projetos/${slug}/` : `/en/projects/${slug}/`;
}
