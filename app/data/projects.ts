export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  status: 'completed' | 'in-progress' | 'planned';
}

export const projects: Project[] = [
  {
    id: "emotion-tracker",
    title: "Gestion des Émotions - Modèle Sphérique",
    description: "Application de suivi des émotions basée sur un modèle sphérique innovant pour améliorer le bien-être mental et la gestion émotionnelle.",
    detailedDescription: "Développement d'une application révolutionnaire utilisant un modèle sphérique 3D pour visualiser et analyser les émotions. L'interface permet aux utilisateurs de naviguer dans un espace émotionnel multidimensionnel, offrant une compréhension unique de leurs états affectifs.",
    features: [
      "Modèle sphérique 3D interactif pour la visualisation des émotions",
      "Interface utilisateur intuitive avec navigation spatiale",
      "Système de suivi temporel des états émotionnels",
      "Analytics et rapports personnalisés",
      "Synchronisation cloud et sauvegarde sécurisée",
      "Mode hors-ligne avec synchronisation différée"
    ],
    technologies: ["Vue.js", "JavaScript", "CSS3", "WebGL", "LocalStorage", "IndexedDB"],
    githubUrl: "https://github.com/masssaoudi/projet2.git",
    liveUrl: "#",
    image: "/emotion-tracker.jpg",
    status: "completed"
  },
  {
    id: "sync-tasks",
    title: "SyncTasks - Gestionnaire de Tâches Intelligent",
    description: "Application de gestion des tâches synchronisées avec intégration d'IA, API et bases de données pour une productivité optimale.",
    detailedDescription: "Plateforme complète de gestion de tâches intégrant l'intelligence artificielle pour l'optimisation automatique des workflows. L'application propose des suggestions intelligentes, une synchronisation temps réel et une interface collaborative avancée.",
    features: [
      "Synchronisation temps réel multi-appareils",
      "IA intégrée pour l'optimisation des tâches",
      "Système de priorités intelligent",
      "Collaboration en équipe avec notifications push",
      "Intégration API avec outils externes (Slack, Trello, etc.)",
      "Rapports de productivité et analytics avancés"
    ],
    technologies: ["React", "FastAPI", "PostgreSQL", "MongoDB", "Docker", "Redis", "WebSocket"],
    githubUrl: "#",
    liveUrl: "#",
    image: "/sync-tasks.jpg",
    status: "in-progress"
  },
  {
    id: "cv-dynamique",
    title: "CV Dynamique - Portfolio Interactif",
    description: "CV interactif et responsive créé avec Next.js et Tailwind CSS, présentant mon parcours professionnel et mes compétences.",
    detailedDescription: "Portfolio professionnel moderne développé avec les dernières technologies web. Interface responsive, animations fluides et design adaptatif pour une expérience utilisateur optimale sur tous les appareils.",
    features: [
      "Design responsive et adaptatif",
      "Animations et transitions fluides",
      "Mode sombre/clair automatique",
      "Optimisation SEO et performance",
      "Intégration réseaux sociaux",
      "Formulaire de contact fonctionnel"
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive Design", "SEO"],
    githubUrl: "https://github.com/masssaoudi/cv-dynamique.git",
    liveUrl: "#",
    image: "/cv-dynamic.jpg",
    status: "completed"
  }
];
