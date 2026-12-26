const base = import.meta.env.BASE_URL;

export const asset = (path: string) => base + path;
export const CV = asset('Hamza_BOUDA_CV.pdf');
export const EMAIL = 'hamza.bouda@outlook.com';
export const PHONE = '+33 6 72 18 64 70';
export const GITHUB = 'https://github.com/hamza-bouda';
export const LINKEDIN = 'https://www.linkedin.com/in/hamza-bouda';
export const DOI = 'https://doi.org/10.1007/978-3-032-18897-7_13';

export const nav = [
  { id: 'profil', label: 'Profil' },
  { id: 'competences', label: 'Compétences' },
  { id: 'experiences', label: 'Expériences' },
  { id: 'projets', label: 'Projets' },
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

export const experiences = [
  {
    id: 'lisic',
    photo: 'Cinq bandes d’une image Sentinel-2 de Calais, à côté du cœur et des trois facteurs de la décomposition de Tucker.',
    place: 'Saint-Omer',
    date: 'Juin – sept. 2026',
    title: 'Stage ingénieur R&D, deep learning et images satellitaires',
    company: 'LISIC, Université du Littoral Côte d’Opale',
    points: [
      'Super-résolution par fusion Sentinel-2 / Sentinel-3 : décomposition de Tucker à cœur parcimonieux et deep learning.',
      'Portage de MATLAB vers PyTorch, comparaison de solveurs et de modèles NL-⁠JTAE avec un protocole auto-supervisé, sur GPU (cluster Ritchie).',
      'Benchmark sur 20 scènes : erreur ERGAS réduite de 8 % par rapport à une méthode fondée sur la décomposition CP.',
    ],
    stack: ['PyTorch', 'TensorLy', 'MATLAB', 'NumPy'],
  },
  {
    id: 'aiafs',
    photo: 'Canal d’essai avec sa vanne, ses échelles de niveau et une baie de serveurs.',
    place: 'Pas-de-Calais',
    date: 'Déc. 2025 – avr. 2026',
    title: 'Porteur de projet, AIAFS (AI Anti-Flood System)',
    company: 'Pépite Hauts-de-France, projet entrepreneurial',
    points: [
      'Pipelines ETL Talend et PostgreSQL pour préparer les mesures des stations du Pas-de-Calais.',
      'Prévision du niveau des rivières à 5 heures avec LSTM, RNN et XGBoost, pour aider au pilotage des vannes : MAE réduite de 10 % face à la persistance.',
      'Restitution des prévisions par une API Flask.',
    ],
    stack: ['Talend', 'PostgreSQL', 'TensorFlow/Keras', 'XGBoost', 'Flask'],
  },
  {
    id: 'equipement',
    photo: 'Tronçon de chaussée abîmée : deux nids-de-poule et une fissure encadrés par le détecteur.',
    place: 'Oujda, Maroc',
    date: 'Juil. – sept. 2025',
    title: 'Stage assistant ingénieur, computer vision et déploiement',
    company: 'Ministère de l’Équipement, du Transport, de la Logistique et de l’Eau',
    points: [
      'SmartRoute+ : détection de 7 types de dégradations routières sur plus de 3 000 images.',
      'Comparaison de YOLOv8, Faster R-CNN et SSD. YOLO retenu, avec plus de 87 % de détections correctes sur le jeu de test.',
      'Intégration dans une API Flask et une application Flutter avec cartographie des dégradations.',
    ],
    stack: ['YOLOv8', 'PyTorch', 'Flask', 'Flutter'],
  },
  {
    id: 'interieur',
    photo: 'Courriers du bureau d’ordre triés par service.',
    place: 'Taourirt, Maroc',
    date: 'Août – sept. 2024',
    title: 'Stage data et informatique décisionnelle',
    company: 'Ministère de l’Intérieur',
    points: [
      'Structuration de plus de 10 000 enregistrements et automatisation du reporting en Python et SQL.',
      'Application Django d’archivage et 5 tableaux de bord Power BI, autour de plus de 15 indicateurs.',
    ],
    stack: ['Python', 'SQL', 'Django', 'Power BI'],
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
