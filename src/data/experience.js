export const experiences = [
  {
    id: 'dbm',
    badge: '🏢',
    role: 'Ingénieure Logiciel Full Stack',
    company: 'DBM Group · Mohammedia, Maroc',
    period: 'Juil 2025 — Juin 2026',
    type: 'full',
    typeLabel: 'Poste',
    defaultOpen: true,
    projects: [
      {
        name: 'Accent, Ramzo & AGX',
        desc: 'Sites B2B et B2C avec gestion produits, commandes et paiement en ligne.',
        tech: ['Spring Boot', 'React', 'Angular', 'Keycloak', 'MySQL', 'Redis'],
      },
      {
        name: 'ScreenAds – Affichage dynamique',
        desc: 'Plateforme de gestion et diffusion de contenus multimédias sur écrans connectés en temps réel.',
        tech: ['Spring Boot', 'React', 'WebSocket', 'FFmpeg', 'MinIO', 'Redis'],
      },
      {
        name: 'Helpdesk',
        desc: 'Application de gestion des services informatiques selon les bonnes pratiques ITIL/ITSM.',
        tech: ['Spring Boot', 'React', 'MySQL'],
      },
      {
        name: 'SMQ – Gestion de la qualité',
        desc: 'Application de gestion du système de management de la qualité pour le suivi de la conformité.',
        tech: ['Spring Boot', 'React', 'MySQL', 'Keycloak'],
      },
      {
        name: 'Déploiement & CI/CD',
        desc: 'Pipelines CI/CD et orchestration de conteneurs pour les environnements dev et prod.',
        tech: ['GitHub Actions', 'Docker Swarm', 'Docker Compose'],
      },
    ],
  },
  {
    id: 'intelcom',
    badge: '💼',
    role: 'Stagiaire — Ingénieur Full Stack',
    company: 'Intelcom · Rabat, Maroc',
    period: 'Fév 2025 — Juin 2025 · 6 mois',
    type: 'intern',
    typeLabel: 'Stage PFE',
    defaultOpen: false,
    projects: [
      {
        name: 'Plateforme ITSM',
        desc: 'Solution web basée sur Keycloak pour la gestion des services informatiques. APIs REST sécurisées et architecture backend modulaire en couches.',
        tech: ['Spring Boot', 'React', 'MySQL', 'Keycloak', 'JWT', 'CI/CD'],
      },
    ],
  },
  {
    id: 'sofac',
    badge: '🚗',
    role: 'Stagiaire — Développeur Full Stack',
    company: 'Sofac SA · Casablanca, Maroc',
    period: 'Juin 2024 — Sept 2024 · 3 mois',
    type: 'intern',
    typeLabel: 'Stage PFA',
    defaultOpen: false,
    projects: [
      {
        name: 'Gestion de la mainlevée de crédits automobiles',
        desc: 'Plateforme intégrée pour la gestion de la mainlevée de crédits automobiles avec authentification LDAP sécurisée.',
        tech: ['Spring Boot', 'Thymeleaf', 'LDAP'],
      },
    ],
  },
  {
    id: 'cegid',
    badge: '🌱',
    role: "Stagiaire — Stage d'Observation",
    company: 'Cegid · Casablanca, Maroc',
    period: 'Juin 2023 — Juil 2023 · 2 mois',
    type: 'first',
    typeLabel: '1ère expérience',
    defaultOpen: false,
    projects: [
      {
        name: "Interfaces d'authentification",
        desc: "Premier pas dans le développement web : conception et intégration des pages de connexion, d'inscription et de réinitialisation de mot de passe.",
        tech: ['HTML', 'CSS', 'Bootstrap', 'PHP', 'MySQL'],
      },
      {
        name: 'Formation initiale Java',
        desc: "Introduction au langage Java au sein du stage — premiers concepts de programmation orientée objet, syntaxe et logique de développement.",
        tech: ['Java'],
      },
    ],
  },
];
