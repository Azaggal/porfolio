export type Lang = 'en' | 'fr';

export const profile = {
  name: 'Timoté Godard',
  initials: 'TG',
  email: 'timote.godard@gmail.com',
  location: 'Rennes, France',
  githubUrl: 'https://github.com/Timote-Godard',
  linkedinUrl: 'https://www.linkedin.com/in/timot%C3%A9-godard-16b6a9313/',
  cvUrl: '/Timote_Godard_CV.pdf',
  repoUrl: 'https://github.com/Timote-Godard/timote-godard.github.io',
};

export interface ExperienceItem {
  role: string;
  period: string;
  org: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  period: string;
  school: string;
  points: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface SiteStrings {
  metaTitle: string;
  metaDescription: string;
  skipToContent: string;
  nav: {
    projects: string;
    experience: string;
    homelab: string;
    hardware: string;
    skills: string;
    contact: string;
  };
  hero: {
    availabilityBadge: string;
    locationBadge: string;
    titleLead: string;
    titleHighlight: string;
    subtitle: string;
    bio: string;
    ctaCv: string;
    ctaGithub: string;
    ctaLinkedin: string;
    ctaCopyEmail: string;
    copiedEmail: string;
    marginNote: string;
  };
  sections: {
    projectsIndex: string;
    projectsTitle: string;
    projectsLead: string;
    readCaseStudy: string;
    sourceCode: string;
    architectureLabel: string;
    experienceIndex: string;
    experienceTitle: string;
    experienceCol: string;
    educationCol: string;
    homelabIndex: string;
    homelabTitle: string;
    homelabBadge: string;
    homelabTitleCard: string;
    homelabBody: string;
    homelabNote: string;
    homelabDiagramCaption: string;
    homelabPhotoNote: string;
    homelabRepoBtn: string;
    homelabSpecs: { key: string; value: string }[];
    hardwareIndex: string;
    hardwareTitle: string;
    hardwareLead: string;
    filterAll: string;
    filterHardware: string;
    filterGames: string;
    filterWeb: string;
    liveDemo: string;
    skillsIndex: string;
    skillsTitle: string;
    languagesLabel: string;
  };
  caseStudy: {
    backToAll: string;
    problemHeading: string;
    architectureHeading: string;
    decisionsHeading: string;
    outcomeHeading: string;
    visualsHeading: string;
    viewOnGithub: string;
    nextProject: string;
    allProjects: string;
  };
  footer: {
    title: string;
    copy: string;
    colophon: string;
  };
  experiences: ExperienceItem[];
  education: EducationItem[];
  skillGroups: SkillGroup[];
  spokenLanguages: string[];
}

export const siteContent: Record<Lang, SiteStrings> = {
  en: {
    metaTitle: 'Timoté Godard · Software, Systems & IoT Engineering Student',
    metaDescription:
      'Engineering portfolio of Timoté Godard (ESIR Rennes): C++/FreeRTOS embedded systems, TypeScript/React/Node.js applications, Docker self-hosted infrastructure, and IoT security.',
    skipToContent: 'Skip to content',
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      homelab: 'Homelab',
      hardware: 'Hardware & Games',
      skills: 'Toolkit',
      contact: 'Contact',
    },
    hero: {
      availabilityBadge: 'Seeking 12-week Summer 2027 Internship',
      locationBadge: 'Rennes, France · EU Citizen',
      titleLead: 'Timoté Godard',
      titleHighlight: 'Software, Systems & IoT',
      subtitle: 'Computer Science Engineering Student at ESIR, University of Rennes (Class of 2028).',
      bio: 'I enjoy building things that cross boundaries: embedded C++ and FreeRTOS on microcontrollers, full-stack TypeScript web tools, and Dockerized services hosted inside my own PETG 3D-printed server chassis with a transparent Snowblind IR touchscreen and Raspberry Pi 4 bridge. I learn best by taking real problems apart and shipping working systems from end to end.',
      ctaCv: 'Resume (PDF)',
      ctaGithub: 'GitHub',
      ctaLinkedin: 'LinkedIn',
      ctaCopyEmail: 'Copy email',
      copiedEmail: 'Copied!',
      marginNote: 'notebook v2 · clean static build',
    },
    sections: {
      projectsIndex: '01',
      projectsTitle: 'Selected Engineering Projects',
      projectsLead:
        'Four systems I built to solve concrete problems, from packet-level game server sync to IoT network scanning. Each card summarizes the architecture; click through for technical decisions and trade-offs.',
      readCaseStudy: 'Technical notes',
      sourceCode: 'GitHub repo',
      architectureLabel: 'Architecture',
      experienceIndex: '02',
      experienceTitle: 'Experience & Education',
      experienceCol: 'Internships',
      educationCol: 'Academic Track',
      homelabIndex: '03',
      homelabTitle: 'Custom Touch Server & Homelab',
      homelabBadge: 'PETG 3D Case · Snowblind IR · Pi 4',
      homelabTitleCard: '3D-Printed Snowblind Touch Server & dashboard-server',
      homelabBody:
        'I designed and 3D-printed a custom PETG chassis around a converted Ubuntu Server PC, fitted with a Snowblind transparent LCD mod and an infrared (IR) touch frame. Inside the case, a Raspberry Pi 4 bridges the interactive touchscreen display to my Docker Compose stack (Nginx reverse proxies, Cloudflare DNS, and self-hosted GitHub Actions runners) via dashboard-server (49 commits, 94% TypeScript) to track containers, active services, and recent commits.',
      homelabNote:
        'Note: My home server is powered on only when needed rather than 24/7, so homelab URLs are kept offline here to avoid broken links. Full source code and Docker setups remain public on GitHub.',
      homelabDiagramCaption: 'Hardware + Software Stack',
      homelabPhotoNote:
        'Photo slot ready: drop an image at public/images/snowblind-server.jpg to show the PETG chassis and transparent Snowblind IR screen.',
      homelabRepoBtn: 'Inspect dashboard-server',
      homelabSpecs: [
        { key: 'Chassis', value: 'Custom PETG 3D-printed case' },
        { key: 'Display & Touch', value: 'Snowblind transparent LCD + IR frame' },
        { key: 'UI Bridge', value: 'Raspberry Pi 4 → dashboard-server (TS)' },
        { key: 'Server Stack', value: 'Ubuntu Server · Docker Compose · Nginx' },
        { key: 'Edge & CI / CD', value: 'Cloudflare + Self-hosted GitHub Runners' },
      ],
      hardwareIndex: '04',
      hardwareTitle: 'Hardware, Games & Smaller Builds',
      hardwareLead:
        'Smaller builds where I explore analog electronics, 3D-printed keyboards, real-time game loops, and fast weekend hacks.',
      filterAll: 'All',
      filterHardware: 'Hardware & C++',
      filterGames: 'Games & Contests',
      filterWeb: 'Web Tools',
      liveDemo: 'Live on GitHub Pages',
      skillsIndex: '05',
      skillsTitle: 'Technical Toolkit',
      languagesLabel: 'Languages spoken',
    },
    caseStudy: {
      backToAll: '← Back to portfolio',
      problemHeading: 'Problem & Constraints',
      architectureHeading: 'System Architecture',
      decisionsHeading: 'Key Engineering Decisions',
      outcomeHeading: 'Current Status & Outcome',
      visualsHeading: 'Screenshots & Media',
      viewOnGithub: 'View repository on GitHub',
      nextProject: 'Next project',
      allProjects: 'All projects',
    },
    footer: {
      title: 'Looking for a Summer 2027 Software Engineering Intern?',
      copy: 'I am available for a 12-week internship starting June 2027 in France or abroad. Feel free to email me directly or inspect my repositories.',
      colophon: 'Built with pure Astro static output · Zero tracking · Hosted on GitHub Pages',
    },
    experiences: [
      {
        role: 'Technical Intern (C++ & Embedded Systems)',
        period: 'June – July 2026 (2 months)',
        org: 'GEII Department, IUT de Rennes',
        points: [
          'Converted an academic Java curriculum into modern C++ teaching material for engineering students.',
          'Designed a modular object-oriented C++ control library from scratch for a Raspberry Pi Pico robot using FreeRTOS (multithreading) and CMake.',
        ],
      },
      {
        role: 'Physics Research Lab Intern',
        period: 'June 2024 (1 month)',
        org: 'University of Rennes',
        points: [
          'Built a Python and Matplotlib desktop interface to monitor and plot real-time weather data from an Arduino sensor.',
          'Implemented reliable sensor data acquisition over a hardware communication bus.',
        ],
      },
    ],
    education: [
      {
        degree: 'MSc in Computer Science Engineering (IoT, Security & Smart City)',
        period: '2025 – 2028 (Expected)',
        school: 'ESIR, University of Rennes',
        points: [
          'Core CS & Systems: Algorithms & Complexity, Graph Algorithms, Operating Systems, Computer Networks, Databases & HCI, Language Theory & Compilation.',
          'IoT & Engineering: Hardware/Software Interface, Cloud for IoT, IoT Fablab, Signal Processing, Development Tools & Methods, AI.',
          'Minor track: Innovation & Entrepreneurship (INENT).',
        ],
      },
      {
        degree: 'Integrated Preparatory Cycle (CUPGE)',
        period: '2023 – 2025',
        school: 'ESIR, University of Rennes',
        points: [
          'Intensive foundation in Mathematics, Physics, Chemistry, Computer Science, Digital & Analog Electronics, and Mechanics.',
        ],
      },
    ],
    skillGroups: [
      {
        title: 'Languages',
        items: ['C / C++', 'TypeScript / JavaScript', 'Python', 'Java', 'SQL / PHP'],
      },
      {
        title: 'Embedded & IoT',
        items: ['FreeRTOS', 'Raspberry Pi 4 / Pico', 'Arduino Uno', 'I2C / PWM / Op-Amps', 'Fusion 360 / 3D Printing (PETG)', 'Zigbee (FabLab)'],
      },
      {
        title: 'Web & Real-Time',
        items: ['React', 'Node.js', 'Socket.io', 'MySQL', 'HTML / CSS'],
      },
      {
        title: 'Systems & DevOps',
        items: ['Linux (Ubuntu Server)', 'Docker / Compose', 'Nginx & Cloudflare', 'GitHub Actions', 'CMake / Git'],
      },
    ],
    spokenLanguages: ['French (Native)', 'English (C1 · TOEIC 940/990)', 'German (A2+)'],
  },

  fr: {
    metaTitle: 'Timoté Godard · Étudiant Ingénieur Logiciel, Systèmes & IoT',
    metaDescription:
      'Portfolio d’ingénierie de Timoté Godard (ESIR Rennes) : systèmes embarqués C++/FreeRTOS, applications TypeScript/React/Node.js, infrastructure Docker et sécurité IoT.',
    skipToContent: 'Aller au contenu',
    nav: {
      projects: 'Projets',
      experience: 'Parcours',
      homelab: 'Homelab',
      hardware: 'Hardware & Jeux',
      skills: 'Compétences',
      contact: 'Contact',
    },
    hero: {
      availabilityBadge: 'Recherche un stage de 12 semaines · Été 2027',
      locationBadge: 'Rennes, France · Citoyen UE',
      titleLead: 'Timoté Godard',
      titleHighlight: 'Logiciel, Systèmes & IoT',
      subtitle: 'Élève-ingénieur en informatique à l’ESIR, Université de Rennes (promo 2028).',
      bio: 'J’aime construire des systèmes qui relient matériel et logiciel : du C++ et FreeRTOS sur microcontrôleur, des applications full-stack en TypeScript, et des services Docker hébergés dans un boîtier serveur imprimé en 3D (PETG) doté d’un écran transparent Snowblind tactile infrarouge et d’un Raspberry Pi 4. J’apprends surtout en démontant des problèmes concrets pour livrer du code qui tourne de bout en bout.',
      ctaCv: 'CV (PDF)',
      ctaGithub: 'GitHub',
      ctaLinkedin: 'LinkedIn',
      ctaCopyEmail: 'Copier l’e-mail',
      copiedEmail: 'Copié !',
      marginNote: 'carnet v2 · site statique',
    },
    sections: {
      projectsIndex: '01',
      projectsTitle: 'Projets sélectionnés',
      projectsLead:
        'Quatre projets conçus pour répondre à de vrais besoins, de la synchronisation de paquets sur un serveur de jeu jusqu’à l’analyse réseau IoT. Chaque fiche résume l’architecture et détaille les choix techniques.',
      readCaseStudy: 'Notes techniques',
      sourceCode: 'Dépôt GitHub',
      architectureLabel: 'Architecture',
      experienceIndex: '02',
      experienceTitle: 'Expériences & Formation',
      experienceCol: 'Stages',
      educationCol: 'Parcours académique',
      homelabIndex: '03',
      homelabTitle: 'Serveur Tactile Sur Mesure & Homelab',
      homelabBadge: 'Boîtier 3D PETG · Snowblind IR · Pi 4',
      homelabTitleCard: 'Serveur tactile Snowblind imprimé en 3D & dashboard-server',
      homelabBody:
        'J’ai modélisé et imprimé en 3D un boîtier sur mesure en PETG autour d’un PC reconverti en Ubuntu Server, équipé d’un mod Snowblind (dalle LCD transparente) et d’un cadre tactile infrarouge (IR). À l’intérieur, un Raspberry Pi 4 fait le pont entre l’écran tactile et mes services Docker Compose (reverse-proxies Nginx, Cloudflare et runners GitHub Actions auto-hébergés) grâce à dashboard-server (49 commits, 94 % TypeScript) pour suivre conteneurs, sites actifs et commits.',
      homelabNote:
        'Note : mon serveur domestique n’est pas allumé en continu 24h/24, j’ai donc retiré les liens directs vers mes domaines locaux pour éviter toute erreur chez un recruteur. Tout le code et les configurations Docker restent consultables sur GitHub.',
      homelabDiagramCaption: 'Architecture Matériel + Logiciel',
      homelabPhotoNote:
        'Emplacement photo prêt : déposez une photo dans public/images/snowblind-server.jpg pour montrer le boîtier PETG et l’écran transparent Snowblind tactile.',
      homelabRepoBtn: 'Voir dashboard-server',
      homelabSpecs: [
        { key: 'Boîtier', value: 'Modèle 3D sur mesure en PETG' },
        { key: 'Écran & Tactile', value: 'Dalle transparente Snowblind + cadre IR' },
        { key: 'Pont écran', value: 'Raspberry Pi 4 → dashboard-server (TS)' },
        { key: 'Stack serveur', value: 'Ubuntu Server · Docker Compose · Nginx' },
        { key: 'Réseau & CI / CD', value: 'Cloudflare + Runners GitHub auto-hébergés' },
      ],
      hardwareIndex: '04',
      hardwareTitle: 'Atelier Hardware, Jeux & Outils',
      hardwareLead:
        'Projets plus courts autour de l’électronique analogique, des claviers mécaniques modélisés en 3D, de moteurs de jeu en 48 h et d’outils personnels.',
      filterAll: 'Tout',
      filterHardware: 'Hardware & C++',
      filterGames: 'Jeux & Concours',
      filterWeb: 'Outils Web',
      liveDemo: 'En ligne (GitHub Pages)',
      skillsIndex: '05',
      skillsTitle: 'Compétences techniques',
      languagesLabel: 'Langues parlées',
    },
    caseStudy: {
      backToAll: '← Retour au portfolio',
      problemHeading: 'Problème & Contraintes',
      architectureHeading: 'Architecture système',
      decisionsHeading: 'Choix techniques clés',
      outcomeHeading: 'État actuel & Bilan',
      visualsHeading: 'Captures & Visuels',
      viewOnGithub: 'Voir le dépôt sur GitHub',
      nextProject: 'Projet suivant',
      allProjects: 'Tous les projets',
    },
    footer: {
      title: 'À la recherche d’un stagiaire ingénieur logiciel pour l’été 2027 ?',
      copy: 'Je suis disponible pour un stage de 12 semaines à partir de juin 2027, en France ou à l’étranger. N’hésitez pas à m’écrire ou à parcourir mes dépôts.',
      colophon: 'Généré en statique avec Astro · Sans traceurs · Hébergé sur GitHub Pages',
    },
    experiences: [
      {
        role: 'Stagiaire Technique (C++ & Systèmes Embarqués)',
        period: 'Juin – Juillet 2026 (2 mois)',
        org: 'Département GEII, IUT de Rennes',
        points: [
          'Conversion d’un support de cours Java en C++ moderne pour des étudiants ingénieurs.',
          'Conception de zéro d’une bibliothèque C++ orientée objet et modulaire pour piloter un robot sur Raspberry Pi Pico avec FreeRTOS (multithreading) et CMake.',
        ],
      },
      {
        role: 'Stagiaire en Laboratoire de Physique',
        period: 'Juin 2024 (1 mois)',
        org: 'Université de Rennes',
        points: [
          'Développement d’une interface Python/Matplotlib pour visualiser en temps réel les mesures météo d’un capteur Arduino.',
          'Mise en place de la transmission des données capteur sur bus de communication.',
        ],
      },
    ],
    education: [
      {
        degree: 'Diplôme d’Ingénieur Informatique (option IoT, sécurité et ville intelligente)',
        period: '2025 – 2028 (en cours)',
        school: 'ESIR, Université de Rennes',
        points: [
          'Tronc informatique : Algorithmique et Complexité, Algorithme des Graphes, Systèmes d’exploitation, Réseaux, Bases de données & IHM, Théorie des langages et Compilation.',
          'Spécialité IoT & Ingénierie : Interaction électronique / logiciel, Cloud pour l’IoT, Fablab IoT, Traitement du signal, Outils et méthodes de développement, IA.',
          'Parcours complémentaire : Innovation et Entreprenariat (INENT).',
        ],
      },
      {
        degree: 'Cycle Préparatoire Intégré (CUPGE)',
        period: '2023 – 2025',
        school: 'ESIR, Université de Rennes',
        points: [
          'Formation scientifique pluridisciplinaire : Mathématiques, Physique, Chimie, Informatique, Électronique numérique et analogique, Mécanique.',
        ],
      },
    ],
    skillGroups: [
      {
        title: 'Langages',
        items: ['C / C++', 'TypeScript / JavaScript', 'Python', 'Java', 'SQL / PHP'],
      },
      {
        title: 'Embarqué & IoT',
        items: ['FreeRTOS', 'Raspberry Pi 4 / Pico', 'Arduino Uno', 'I2C / PWM / Ampli-Op', 'Fusion 360 / Impression 3D (PETG)', 'Zigbee (FabLab)'],
      },
      {
        title: 'Web & Temps réel',
        items: ['React', 'Node.js', 'Socket.io', 'MySQL', 'HTML / CSS'],
      },
      {
        title: 'Systèmes & DevOps',
        items: ['Linux (Ubuntu Server)', 'Docker / Compose', 'Nginx & Cloudflare', 'GitHub Actions', 'CMake / Git'],
      },
    ],
    spokenLanguages: ['Français (Langue maternelle)', 'Anglais (C1 · TOEIC 940/990)', 'Allemand (A2+)'],
  },
};
