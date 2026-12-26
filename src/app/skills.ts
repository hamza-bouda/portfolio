import type { Kind } from './lib/flow';

export interface Skill {
  name: string;
  /** Où l'outil a servi, d'après le CV et les projets. */
  use?: string;
  /** Pour le reconnaître dans une offre. Par défaut, son nom. */
  find?: RegExp;
}

export interface Field { id: string; kind: Kind; name: string; text: string; skills: Skill[]; notions?: string[] }

export const fields: Field[] = [
  {
    id: 'analyse',
    kind: 'data',
    name: 'Données et BI',
    text: 'Au Ministère de l’Intérieur, j’ai analysé les courriers du bureau d’ordre et monté les tableaux de bord Power BI : volumes reçus, répartition par service, délais de traitement.',
    skills: [
      { name: 'Power BI, DAX', use: 'Ministère de l’Intérieur', find: /power\s?bi|\bdax\b|tableaux? de bord|dashboards?|reporting/i },
      { name: 'SQL', use: 'Ministère de l’Intérieur, Ask Your Data', find: /\bsql\b/i },
      { name: 'Pandas', use: 'LISIC, Ministère de l’Intérieur, Financial Time Series' },
      { name: 'NumPy', use: 'LISIC, Ministère de l’Intérieur' },
      { name: 'ECharts', use: 'Ask Your Data' },
      { name: 'statsmodels', use: 'ARIMA, Financial Time Series', find: /statsmodels|arima|s[ée]ries? temporelles?|time series/i },
      { name: 'Excel' },
      { name: 'R', find: /(?<![\p{L}&-])R(?![\p{L}&-])/u },
    ],
  },
  {
    id: 'engineering',
    kind: 'auto',
    name: 'Pipelines et automatisation',
    text: 'Pour AIAFS, j’ai construit des pipelines ETL avec Talend et PostgreSQL. Ils préparent les mesures des stations du Pas-de-Calais avant l’entraînement des modèles.',
    skills: [
      { name: 'PostgreSQL', use: 'AIAFS, Ask Your Data, SwipeWear', find: /postgres(ql)?/i },
      { name: 'Talend', use: 'AIAFS', find: /talend|\betl\b|\belt\b|pipelines? de donn[ée]es|data pipelines?/i },
      { name: 'pgvector', use: 'SwipeWear', find: /pgvector|bases? vectorielles?|vector (db|database|store)/i },
      { name: 'MySQL', use: 'Ask Your Data' },
      { name: 'SQLite', use: 'Ask Your Data' },
      { name: 'Spark', use: 'Cours de Big Data, ENSAO', find: /\b(py)?spark\b/i },
      { name: 'Hadoop', use: 'Cours de Big Data, ENSAO' },
      { name: 'PL/SQL', find: /pl\/?sql/i },
    ],
    notions: ['Airflow', 'Kafka', 'Databricks'],
  },
  {
    id: 'learning',
    kind: 'model',
    name: 'Machine learning et vision',
    text: 'Du modèle de prévision (LSTM, RNN, XGBoost pour AIAFS) à la détection d’objets (YOLOv8, Faster R-CNN et SSD comparés pour SmartRoute+) et à la super-résolution d’images satellites au LISIC.',
    skills: [
      { name: 'PyTorch', use: 'LISIC, SmartRoute+' },
      { name: 'TensorFlow, Keras', use: 'AIAFS', find: /tensorflow|keras/i },
      { name: 'XGBoost', use: 'AIAFS' },
      { name: 'Scikit-learn', find: /scikit-?learn|sklearn/i },
      { name: 'YOLOv8', use: 'SmartRoute+, modèle retenu', find: /yolo|computer vision|vision par ordinateur|d[ée]tection d[’']objets/i },
      { name: 'Faster R-CNN, SSD', use: 'SmartRoute+, comparaison', find: /r-?cnn|\bssd\b/i },
      { name: 'TensorLy, NL-JTAE', use: 'LISIC', find: /tensorly|jtae/i },
      { name: 'MLflow', use: 'Assistant Données', find: /mlflow|mlops/i },
      { name: 'Deep learning', use: 'LISIC, AIAFS, SmartRoute+', find: /deep learning|apprentissage profond|r[ée]seaux? de neurones/i },
    ],
  },
  {
    id: 'agents',
    kind: 'agents',
    name: 'LLM, RAG et agents IA',
    text: 'Dans AI Command Center, des agents Claude et Codex se répartissent le travail et une personne valide à la fin. Dans Ask Your Data, un pipeline LangGraph écrit la requête, la contrôle, puis répond.',
    skills: [
      { name: 'LangGraph', use: 'Ask Your Data, Assistant Données' },
      { name: 'LangChain', use: 'Ask Your Data' },
      { name: 'RAG', use: 'Ask Your Data', find: /\brag\b|retrieval.augmented/i },
      { name: 'LLM', use: 'Ask Your Data, Assistant Données', find: /\bllms?\b|grands? mod[èe]les? de langage|\bgpt\b|genai|gen ai|ia g[ée]n[ée]rative|generative ai/i },
      { name: 'Agents IA', use: 'AI Command Center, Assistant Données', find: /agents? (ia|ai|intelligents?|autonomes?)|ai agents?|agentic|agentique|multi-?agents?/i },
      { name: 'MCP', use: 'AI Command Center', find: /\bmcp\b/i },
      { name: 'Embeddings', use: 'SwipeWear', find: /embeddings?/i },
      { name: 'Claude, Codex', use: 'AI Command Center', find: /\bclaude\b|\bcodex\b|anthropic|openai/i },
      { name: 'Hugging Face', find: /hugging\s?face/i },
    ],
  },
  {
    id: 'developpement',
    kind: 'bars',
    name: 'Développement et déploiement',
    text: 'Je construis aussi l’application autour du modèle : l’API en FastAPI ou Flask, le web en React, le mobile en Flutter, et les conteneurs Docker pour la faire tourner.',
    skills: [
      { name: 'Python', use: 'Mes trois stages, AIAFS, Ask Your Data' },
      { name: 'TypeScript', use: 'AI Command Center, RoadWise Manager', find: /typescript|javascript/i },
      { name: 'Java', use: 'Backend de RoadWise', find: /\bjava\b/i },
      { name: 'MATLAB', use: 'LISIC' },
      { name: 'FastAPI', use: 'Ask Your Data, SwipeWear, Assistant Données' },
      { name: 'Flask', use: 'AIAFS, SmartRoute+' },
      { name: 'Django', use: 'Ministère de l’Intérieur' },
      { name: 'Spring Boot', use: 'RoadWise', find: /spring\s?boot/i },
      { name: 'React', use: 'Ask Your Data, AI Command Center, RoadWise', find: /\breact(\.?js)?\b/i },
      { name: 'Flutter', use: 'SmartRoute+, SwipeWear, RoadWise' },
      { name: 'Electron', use: 'AI Command Center, RoadWise Manager' },
      { name: 'Docker', use: 'Ask Your Data, SwipeWear', find: /docker|conteneurs?/i },
      { name: 'Git, GitHub', use: 'LISIC, Ministère de l’Intérieur, projets open source', find: /\bgit(hub|lab)?\b/i },
      { name: 'CI/CD', use: 'Cours DevOps, EILCO', find: /ci\s?\/\s?cd|devops/i },
      { name: 'AWS', use: 'Certification Cloud Foundations', find: /\baws\b/i },
      { name: 'C', find: /(?<![\p{L}&-])C(?![\p{L}#&+-])/u },
    ],
    notions: ['Google Cloud'],
  },
];

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const all = fields.flatMap(({ skills }) => skills);

/** Compétences du portfolio citées dans un texte, dans l'ordre du site. */
export const readOffer = (offer: string) =>
  all.filter(({ name, find }) => (find ?? new RegExp(`(?<![\\p{L}])${escape(name)}(?![\\p{L}])`, 'iu')).test(offer)).map(({ name }) => name);

export interface Work { href: string; title: string; where: string; skills: string[] }

/** Les travaux du site, avec leurs outils : l'offre du visiteur sert à les classer. */
export const works: Work[] = [
  { href: '#ai-command-center', title: 'Répartir un objectif entre plusieurs agents IA', where: 'AI Command Center', skills: ['Agents IA', 'MCP', 'Claude, Codex', 'LLM', 'TypeScript', 'React', 'Electron'] },
  { href: '#ask-your-data', title: 'Répondre à une question par une requête SQL et un graphique', where: 'Ask Your Data', skills: ['LangGraph', 'LangChain', 'RAG', 'LLM', 'SQL', 'PostgreSQL', 'MySQL', 'SQLite', 'ECharts', 'FastAPI', 'React', 'Python', 'Docker'] },
  { href: '#lisic', title: 'Affiner des images satellites', where: 'LISIC, stage 2026', skills: ['PyTorch', 'Deep learning', 'TensorLy, NL-JTAE', 'MATLAB', 'NumPy', 'Pandas', 'Python', 'Git, GitHub'] },
  { href: '#aiafs', title: 'Prévoir la montée d’une rivière', where: 'AIAFS, 2025-2026', skills: ['Talend', 'PostgreSQL', 'TensorFlow, Keras', 'XGBoost', 'Deep learning', 'Flask', 'Python'] },
  { href: '#equipement', title: 'Détecter les dégradations des routes', where: 'SmartRoute+, stage 2025', skills: ['YOLOv8', 'Faster R-CNN, SSD', 'PyTorch', 'Deep learning', 'Flask', 'Flutter', 'Python'] },
  { href: '#interieur', title: 'Créer 5 tableaux de bord à partir de 10 000 entrées', where: 'Ministère de l’Intérieur, stage 2024', skills: ['Power BI, DAX', 'SQL', 'Python', 'Pandas', 'NumPy', 'Django', 'Git, GitHub'] },
  { href: '#swipewear', title: 'Proposer des vêtements selon les swipes', where: 'SwipeWear', skills: ['Embeddings', 'pgvector', 'PostgreSQL', 'FastAPI', 'Flutter', 'Docker', 'Python'] },
  { href: '#autres-projets', title: 'Analyser un fichier CSV de bout en bout avec un agent', where: 'Assistant Données', skills: ['LangGraph', 'LLM', 'Agents IA', 'MLflow', 'FastAPI', 'Python'] },
];
