import type {
  JourneyItem,
  NavigationItem,
  PersonProfile,
  ProfileFact,
  Project,
  SkillGroup,
  SocialLink,
} from '../types/portfolio';

export const person: PersonProfile = {
  name: 'MAZOUZ AHMED THABET',
  shortName: 'MAZOUZ AHMED THABET',
  role: 'AI & Data Science Engineering Student · Applied ML Researcher',
  headline: 'Building data-efficient AI for real-world systems.',
  introduction:
    'I work across remote sensing, Arabic speech and NLP, scientific machine learning, reinforcement learning, and production software systems.',
  about: [
    'I am an AI and Data Science engineering student at ENSIA with research and applied engineering experience spanning satellite imagery, Arabic speech and NLP, physics-aware deep learning, reinforcement learning, and production software.',
    'I am most interested in problems where data is scarce, local context matters, and a research idea has to become a useful, evaluated system.',
  ],
  email: 'ahmed.mazouz@ensia.edu.dz',
  phone: '+213 562 012 836',
  location: 'Algiers, Algeria',
  cvPath: '/Ahmed_Thebat_Mazouz_CV.pdf',
};

export const navigation: NavigationItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const profileFacts: ProfileFact[] = [
  {
    label: 'Based in',
    value: 'Algiers, Algeria',
    detail: 'Building for local and global contexts',
    icon: 'location',
  },
  {
    label: 'Current role',
    value: 'AI Research Intern',
    detail: 'ASAL · Sept 2025–Present',
    icon: 'role',
  },
  {
    label: 'Education',
    value: 'State Engineer, AI & Data Science',
    detail: 'ENSIA · 2022–2027',
    icon: 'education',
  },
  {
    label: 'Research focus',
    value: 'Applied machine learning',
    detail: 'Remote sensing · Arabic NLP · Scientific ML',
    icon: 'focus',
  },
];

export const projects: Project[] = [
  {
    id: 'crop-classification',
    number: '01',
    title: 'Cross-Domain Crop Classification',
    year: '2026',
    description:
      'A data-efficient framework that transfers knowledge from label-rich European PASTIS imagery to Algerian Sentinel-2 data.',
    outcome: '93.2% ± 1.9% cereal F1-score',
    technologies: ['PyTorch', 'Swin Transformer', 'Sentinel-2', 'FDA', 'Google Earth Engine'],
    repositoryUrl:
      'https://github.com/Thabetahmed/FDA-Swin-Crop-Classification-and-Domain-Adaption',
    artwork: 'remote-sensing',
    imageSrc: '/assets/projects/crop-classification-v2.webp',
    imageAlt:
      'Editorial illustration of satellite crop fields, multispectral data bands, and a transformer analysis grid.',
  },
  {
    id: 'arabic-asr',
    number: '02',
    title: 'Arabic Speech & Summarization',
    year: '2025–2026',
    description:
      'An end-to-end Arabic speech-to-summary pipeline for broadcast news and academic lectures, with long-audio handling and multiple summary modes.',
    outcome: '0.9265 LaBSE similarity for ASR evaluation',
    technologies: ['Whisper', 'Qwen2.5-7B', 'QLoRA', 'FastAPI', 'React', 'SQLite'],
    repositoryUrl: 'https://github.com/Thabetahmed/arabic-ASR-Summerization',
    artwork: 'arabic-nlp',
    imageSrc: '/assets/projects/arabic-asr-v2.webp',
    imageAlt:
      'Editorial illustration of an Arabic speech pipeline flowing from a microphone through a waveform into summary cards.',
  },
  {
    id: 'drone-delivery',
    number: '03',
    title: 'Reinforcement Learning for Drone Delivery',
    year: '2025–2026',
    description:
      'A team project using a PPO policy for multi-client quadrotor delivery under energy constraints, hidden wind, and obstacle avoidance.',
    outcome: '96% success · 4% collision under wind and obstacles',
    technologies: ['PPO', 'Stable-Baselines3', 'PyBullet', 'Curriculum Learning', 'PyTorch'],
    repositoryUrl: 'https://github.com/YXlh-64/RL-for-Drones-Delivery',
    artwork: 'drone-delivery',
    imageSrc: '/assets/projects/drone-delivery-v2.webp',
    imageAlt:
      'Editorial simulation scene of a delivery quadrotor navigating wind, obstacles, route markers, and an energy-constrained arena.',
  },
];

export const journey: JourneyItem[] = [
  {
    id: 'asal',
    category: 'experience',
    organization: 'Algerian Space Agency (ASAL)',
    role: 'AI Research Intern & Incubator Member',
    date: 'Sept 2025–Present',
    location: 'Algiers, Algeria',
    description:
      'Contributing to AFIRMS for national wildfire monitoring and prevention, leading machine-learning work on spatio-temporal wildfire spread modeling.',
    technologies: ['Wildfire Modeling', 'Spatio-temporal DL', 'Remote Sensing'],
  },
  {
    id: 'gplast',
    category: 'experience',
    organization: 'GPlast / Guergour Manufacturing Group',
    role: 'Lead Software Engineer · Project-based',
    date: 'June 2025',
    location: 'Setif, Algeria',
    description:
      'Architected an internal HR and factory-management platform for employee records, operations, administrative workflows, and reporting.',
    technologies: ['Python', 'Flask', 'JavaScript', 'SQL'],
  },
  {
    id: 'prodigy',
    category: 'experience',
    organization: 'Prodigy Infotech',
    role: 'Machine Learning Intern',
    date: 'June–Aug 2024',
    location: 'Remote',
    description:
      'Implemented classical machine-learning workflows for image classification and predictive analytics tasks.',
    technologies: ['SVM', 'K-Means', 'Regression'],
  },
  {
    id: 'ensia',
    category: 'education',
    organization: 'National Higher School of Artificial Intelligence (ENSIA)',
    role: 'State Engineer Degree in Data Science and Artificial Intelligence',
    date: '2022–2027',
    location: 'Algiers, Algeria',
    description:
      'Coursework includes deep learning, machine learning, computer vision, NLP, reinforcement learning, time series, remote sensing, stochastic modeling, probability, and software engineering.',
    technologies: ['AI Engineering', 'Data Science', 'Software Engineering'],
  },
  {
    id: 'community',
    category: 'community',
    organization: 'GDG ENSIA & ETC Club',
    role: 'Technical Manager · Problem Setter · AI Challenge Mentor',
    date: '2023–Present',
    location: 'Algiers, Algeria',
    description:
      'Organizing hackathons, AI challenges, and technical training while authoring challenge materials and mentoring participants.',
    technologies: ['Mentoring', 'Challenge Design', 'Technical Training'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'ml',
    title: 'AI & Machine Learning',
    description: 'Models, training, and evaluation',
    skills: [
      'PyTorch',
      'Transformers',
      'Hugging Face',
      'PEFT / QLoRA',
      'YOLO',
      'Swin Transformers',
      'Classical ML',
      'Reinforcement Learning',
    ],
  },
  {
    id: 'language',
    title: 'NLP & Scientific ML',
    description: 'Language and physics-aware systems',
    skills: ['LLMs', 'RAG', 'Whisper', 'Arabic NLP', 'PINNs', 'FNOs', 'Stable-Baselines3'],
  },
  {
    id: 'geo',
    title: 'Remote Sensing',
    description: 'Geospatial data and domain adaptation',
    skills: [
      'Sentinel-2',
      'Google Earth Engine',
      'NDVI',
      'Multispectral Imagery',
      'Fourier Domain Adaptation',
      'ArcGIS Basics',
    ],
  },
  {
    id: 'engineering',
    title: 'Software Engineering',
    description: 'Full-stack AI delivery',
    skills: [
      'Python',
      'C++',
      'JavaScript / TypeScript',
      'React',
      'Next.js',
      'FastAPI',
      'Flask',
      'SQL / SQLite',
      'REST APIs',
      'Docker',
      'Git',
      'Linux / Bash',
    ],
  },
  {
    id: 'data',
    title: 'Data & Tools',
    description: 'Analysis and experimentation',
    skills: ['Pandas', 'NumPy', 'OpenCV', 'scikit-learn', 'Tableau', 'LaTeX', 'Jupyter', 'Kaggle', 'CUDA'],
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Thabetahmed',
    icon: 'github',
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ahmed-thebat-mazouz',
    icon: 'linkedin',
    external: true,
  },
  {
    label: 'Email',
    href: 'mailto:ahmed.mazouz@ensia.edu.dz',
    icon: 'email',
    external: false,
  },
];
