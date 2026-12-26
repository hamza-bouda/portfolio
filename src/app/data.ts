const base = import.meta.env.BASE_URL;

export const asset = (path: string) => base + path;
export const reel = (file: string) => asset('reel/' + (file.includes('.') ? file : file + '.avif'));
export const CV = asset('Hamza_BOUDA_CV.pdf');
export const EMAIL = 'hamza.bouda@outlook.com';
export const PHONE = '+33 6 72 18 64 70';
export const GITHUB = 'https://github.com/hamza-bouda';
export const LINKEDIN = 'https://www.linkedin.com/in/hamza-bouda';
export const DOI = 'https://doi.org/10.1007/978-3-032-18897-7_13';

export const nav = [
  { id: 'experiences', label: 'Expériences' },
  { id: 'projets', label: 'Projets' },
  { id: 'offre', label: 'Votre offre' },
  { id: 'competences', label: 'Compétences' },
  { id: 'formation', label: 'Formation' },
  { id: 'contact', label: 'Contact' },
];

export const otherProjects = [
  {
    name: 'Assistant Données',
    text: 'Un agent qui analyse un fichier CSV de bout en bout : nettoyage validé par l’utilisateur, modèles comparés, rapport vérifié par le code.',
    stack: ['LangGraph', 'FastAPI', 'LLM', 'MLflow'],
    href: GITHUB + '/agent-data-ml',
  },
  {
    name: 'RoadWise',
    text: 'Une plateforme de signalement des défauts routiers : backend Spring Boot, tableau de bord React et application mobile Flutter.',
    stack: ['Spring Boot', 'React', 'Flutter', 'Firebase'],
    href: GITHUB + '/roadwise',
  },
  {
    name: 'RoadWise Manager',
    text: 'L’application desktop qui pilote les signalements, les interventions et les équipes terrain de la maintenance routière.',
    stack: ['TypeScript', 'React', 'Electron', 'Tailwind'],
    href: GITHUB + '/roadwise-manager',
  },
  {
    name: 'Financial Time Series',
    text: 'La prévision du cours BTC/USDT sur données Binance : tests de stationnarité et modèle ARIMA validé en walk-forward.',
    stack: ['Pandas', 'statsmodels', 'ARIMA'],
    href: GITHUB + '/TimeSeries',
  },
];

export const education = [
  {
    date: '2025 – 2027',
    title: 'Diplôme d’ingénieur, génie informatique',
    school: 'École d’Ingénieurs du Littoral Côte d’Opale (EILCO), Calais',
    detail: 'Parcours Data Science : architecture Big Data, pipelines, apprentissage automatique, DevOps et CI/CD.',
  },
  {
    date: '2021 – 2027',
    title: 'Diplôme d’ingénieur, Data Science & Cloud Computing',
    school: 'École Nationale des Sciences Appliquées (ENSAO), Oujda',
    detail: 'Cloud computing, Big Data (Hadoop, Spark), data warehousing, machine learning, statistiques.',
  },
];

export const certifications = [
  'AWS Academy Cloud Foundations, AWS (2025)',
  'Machine Learning Specialization, DeepLearning.AI (2024)',
  'Time Series Analysis with Python, 365 Data Science (2024)',
];

export const languages = [
  ['Arabe', 'langue maternelle'],
  ['Français', 'courant'],
  ['Anglais', 'courant professionnel, TOEIC 910/990'],
];
