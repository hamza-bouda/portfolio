const base = import.meta.env.BASE_URL;

export const asset = (path: string) => base + path;
export const CV = asset('Hamza_BOUDA_CV.pdf');
export const EMAIL = 'hamza.bouda@outlook.com';
export const PHONE = '+33 6 72 18 64 70';
export const GITHUB = 'https://github.com/hamza-bouda';
export const LINKEDIN = 'https://www.linkedin.com/in/hamza-bouda';
export const DOI = 'https://doi.org/10.1007/978-3-032-18897-7_13';

export const nav = [
  { id: 'projets', label: 'Projets' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'competences', label: 'Compétences' },
  { id: 'contact', label: 'Contact' },
];

export const results = [
  { value: '−8 %', text: 'd’erreur ERGAS sur la fusion d’images Sentinel-2 et Sentinel-3, face à une méthode CP', href: '#lisic' },
  { value: '−10 %', text: 'd’erreur moyenne (MAE) sur le niveau des rivières à 5 heures, face à la persistance', href: '#aiafs' },
  { value: '> 87 %', text: 'de détections correctes sur les dégradations routières, avec YOLO', href: '#equipement' },
  { value: '130+', text: 'tests automatisés pour fiabiliser Ask Your Data', href: '#ask-your-data' },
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
    image: 'saintomer',
    place: 'Saint-Omer et son marais',
    date: 'Juin – sept. 2026',
    title: 'Stage ingénieur R&D, deep learning et images satellitaires',
    company: 'LISIC, Université du Littoral Côte d’Opale',
    points: [
      'Super-résolution par fusion Sentinel-2 / Sentinel-3 : décomposition de Tucker à cœur parcimonieux et deep learning.',
      'Portage de MATLAB vers PyTorch, comparaison de solveurs et de modèles NL-\u2060JTAE avec un protocole auto-supervisé, sur GPU (cluster Ritchie).',
      'Benchmark sur 20 scènes : erreur ERGAS réduite de 8 % par rapport à une méthode fondée sur la décomposition CP.',
    ],
    stack: ['PyTorch', 'TensorLy', 'MATLAB', 'NumPy'],
  },
  {
    id: 'aiafs',
    image: 'wateringues',
    place: 'Les wateringues, Pas-de-Calais',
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
    image: 'oujda',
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
    image: 'taourirt',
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

export const profiles = [
  {
    id: 'ia-generative',
    label: 'IA générative',
    intro: 'Des agents et des assistants qui s’appuient sur des données réelles, avec des contrôles à chaque étape.',
    tools: ['LLM', 'RAG', 'Embeddings et recherche vectorielle', 'Agents IA', 'MCP', 'LangGraph', 'LangChain', 'Hugging Face', 'FastAPI'],
    proofs: [
      { href: '#ask-your-data', name: 'Ask Your Data', text: 'Text-to-SQL avec RAG sur le schéma et validation de chaque requête' },
      { href: '#ai-command-center', name: 'AI Command Center', text: 'Orchestration d’agents Claude et Codex, tokens par message divisés par près de 20' },
      { href: '#autres-projets', name: 'Assistant Données', text: 'Un agent dont chaque chiffre est recalculé par le code' },
    ],
  },
  {
    id: 'machine-learning',
    label: 'Machine learning et vision',
    intro: 'Des modèles comparés à une référence sérieuse, mesurés, puis intégrés dans une application.',
    tools: ['PyTorch', 'TensorFlow/Keras', 'Scikit-learn', 'XGBoost', 'YOLOv8', 'TensorLy', 'Pandas', 'NumPy', 'Python'],
    proofs: [
      { href: '#lisic', name: 'LISIC', text: 'Fusion Sentinel-2/3 : erreur ERGAS réduite de 8 %' },
      { href: '#equipement', name: 'SmartRoute+', text: 'Plus de 87 % de détections correctes, publication Springer' },
      { href: '#aiafs', name: 'AIAFS', text: 'Niveau des rivières à 5 heures : MAE réduite de 10 %' },
    ],
  },
  {
    id: 'data-engineering',
    label: 'Data engineering',
    intro: 'Des pipelines qui alimentent des modèles et des API, de la source jusqu’au conteneur.',
    tools: ['PostgreSQL', 'MySQL', 'PL/SQL', 'Talend', 'Spark', 'Hadoop', 'Data warehousing', 'Docker', 'Git', 'AWS et GCP (fondamentaux)', 'Airflow, Kafka, Databricks (notions)'],
    proofs: [
      { href: '#aiafs', name: 'AIAFS', text: 'Pipelines ETL Talend et PostgreSQL sur des mesures de stations' },
      { href: '#swipewear', name: 'SwipeWear', text: 'Catalogue indexé avec pgvector, services Docker isolés' },
      { href: '#ask-your-data', name: 'Ask Your Data', text: 'Connexion en lecture seule à PostgreSQL, MySQL et SQLite' },
    ],
  },
  {
    id: 'bi',
    label: 'BI et analyse',
    intro: 'Des indicateurs utiles aux équipes, du nettoyage des données au tableau de bord.',
    tools: ['Power BI', 'DAX', 'SQL', 'Excel', 'Analyse exploratoire', 'Statistiques', 'Qualité des données', 'R'],
    proofs: [
      { href: '#interieur', name: 'Ministère de l’Intérieur', text: '5 tableaux de bord Power BI, plus de 15 indicateurs' },
      { href: '#ask-your-data', name: 'Ask Your Data', text: 'La BI interrogée en langage naturel' },
      { href: '#autres-projets', name: 'Financial Time Series', text: 'Analyse exploratoire et prévision d’une série BTC/USDT' },
    ],
  },
];
