import type { Lang } from './site';

export type DiagramKey =
  | 'minecraft-aventure'
  | 'agenda-remake'
  | 'chaosedge'
  | 'culture-de-geek';

export interface EngineeringDecision {
  title: string;
  detail: string;
}

export interface FeaturedProjectLocale {
  title: string;
  category: string;
  statusLabel: string;
  summary: string;
  highlights: string[];
  problem: string;
  architecture: string;
  decisions: EngineeringDecision[];
  outcome: string;
  screenshotSlotNote: string;
}

export interface FeaturedProject {
  slug: string;
  index: string;
  year: string;
  commitsLabel: string;
  githubUrl: string;
  statusKind: 'homelab' | 'fablab';
  diagramKey: DiagramKey;
  stack: string[];
  /** Optional local image path under /images/, e.g. '/images/minecraft-aventure.png' */
  screenshotPath?: string;
  locales: Record<Lang, FeaturedProjectLocale>;
}

export type OtherCategory = 'hardware' | 'games' | 'web';

export interface OtherProject {
  id: string;
  category: OtherCategory;
  year: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  locales: Record<
    Lang,
    {
      title: string;
      badge?: string;
      description: string;
    }
  >;
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'minecraft-aventure',
    index: '01',
    year: '2026',
    commitsLabel: '75 commits',
    githubUrl: 'https://github.com/Timote-Godard/Minecraft-Aventure',
    statusKind: 'homelab',
    diagramKey: 'minecraft-aventure',
    stack: ['TypeScript', 'React', 'Node.js', 'MySQL', 'Java Fabric', 'Docker', 'GitHub Actions'],
    locales: {
      en: {
        title: 'Minecraft-Aventure · Distributed Cosmetics Sync',
        category: 'Distributed Systems · Full-Stack + Java Mod',
        statusLabel: 'Self-hosted Homelab',
        summary:
          'End-to-end cosmetics shop synchronized in real time with a Fabric 1.20+ Minecraft server through a Node.js API, MySQL, Crafty Controller, and a custom packet-spoofing Java mod.',
        highlights: [
          'Five-pillar pipeline linking a React web shop to live Minecraft server state without player disconnects.',
          'Custom Java Fabric mod (EquipmentSpoofMixin) injecting CustomModelData packets so cosmetics render without altering server-side item stats.',
          'Automated Docker Compose deployments via a self-hosted GitHub Actions runner.',
        ],
        problem:
          'Standard Minecraft server shops either require manual admin commands or force players to relog after buying cosmetic gear. The goal was to let players equip cosmetics from a web browser and see them applied in-game right away, while keeping vanilla inventory and combat balance untouched.',
        architecture:
          'A React frontend talks to a containerized Node.js API (port 5000) secured by JWT authentication. Purchases and inventory states persist in MySQL (port 3306). When a player equips an item, the Node backend authenticates against Crafty Controller over HTTPS (port 8443) and sends console commands (such as skin-update) to the live Fabric server, where the custom AventureCosmetics Java mod updates rendered equipment via Mixin packet spoofing.',
        decisions: [
          {
            title: 'Packet spoofing via Fabric Mixin instead of replacing real items',
            detail:
              'Using EquipmentSpoofMixin with CustomModelData overrides only the visual equipment packet sent to clients. Server-side armor values, durability, and loot drops stay completely vanilla and safe from duplication bugs.',
          },
          {
            title: 'Bridging Node.js to the game server through Crafty Controller HTTPS API',
            detail:
              'Rather than opening an extra raw RCON port or tightly coupling Express to the JVM process, the API triggers commands through Crafty Controller over HTTPS, reusing the server manager already supervising crashes and restarts.',
          },
          {
            title: 'Self-hosted GitHub Actions runner + Docker Compose',
            detail:
              'Pushing to main runs the build directly on the target Ubuntu host runner and restarts the containers cleanly, avoiding manual SSH deployments.',
          },
        ],
        outcome:
          '75 commits across May and June 2026, documented as a complete architecture guide in the repository README. The stack runs cleanly inside Docker Compose whenever the home server is online.',
        screenshotSlotNote:
          'Optional visual slot: drop a screenshot at public/images/minecraft-aventure.png to display the web shop or an in-game cosmetic render here.',
      },
      fr: {
        title: 'Minecraft-Aventure · Synchro de cosmétiques temps réel',
        category: 'Systèmes distribués · Full-Stack + Mod Java',
        statusLabel: 'Auto-hébergé (Homelab)',
        summary:
          'Boutique web synchronisée en direct avec un serveur Minecraft Fabric 1.20+ via une API Node.js, MySQL, Crafty Controller et un mod Java Fabric manipulant les paquets d’équipement.',
        highlights: [
          'Chaîne complète à 5 composants reliant une boutique React au jeu sans obliger le joueur à se reconnecter.',
          'Mod Java Fabric sur mesure (EquipmentSpoofMixin) modifiant les paquets CustomModelData sans toucher aux statistiques serveur.',
          'Déploiement continu par Docker Compose via un runner GitHub Actions auto-hébergé.',
        ],
        problem:
          'Les boutiques Minecraft classiques imposent souvent des commandes manuelles ou une reconnexion du joueur. L’objectif était de permettre à un joueur de choisir un cosmétique sur le web et de le voir apparaître instantanément en jeu, sans modifier l’équilibre ni l’inventaire côté serveur.',
        architecture:
          'Le frontend React communique avec une API Node.js dockerisée (port 5000) protégée par JWT, adossée à MySQL (port 3306). Lors d’un changement d’équipement, le backend interroge l’API HTTPS de Crafty Controller (port 8443) pour exécuter des commandes console (skin-update) sur le serveur Fabric, où le mod AventureCosmetics met à jour le rendu via un Mixin réseau.',
        decisions: [
          {
            title: 'Packet spoofing par Mixin Fabric plutôt que de vrais items modifiés',
            detail:
              'EquipmentSpoofMixin injecte uniquement CustomModelData dans les paquets visuels envoyés aux clients. L’armure réelle, la durabilité et les loots restent strictement vanilla, ce qui évite les failles de duplication.',
          },
          {
            title: 'Passerelle via l’API HTTPS de Crafty Controller',
            detail:
              'Plutôt que d’exposer un port RCON supplémentaire ou de coupler Node.js à la JVM, le backend passe par Crafty Controller en HTTPS, déjà responsable de la supervision et des redémarrages du serveur de jeu.',
          },
          {
            title: 'Runner GitHub Actions auto-hébergé et Docker Compose',
            detail:
              'Chaque push sur main déclenche le rebuild et le redémarrage des conteneurs sur le serveur Ubuntu sans intervention SSH manuelle.',
          },
        ],
        outcome:
          '75 commits entre mai et juin 2026 et une documentation technique complète dans le README. Toute la pile tourne de manière isolée sous Docker Compose lorsque le serveur est allumé.',
        screenshotSlotNote:
          'Emplacement visuel prêt : déposez une capture dans public/images/minecraft-aventure.png pour afficher la boutique ou un rendu en jeu ici.',
      },
    },
  },
  {
    slug: 'agenda-remake',
    index: '02',
    year: '2026',
    commitsLabel: '42 commits',
    githubUrl: 'https://github.com/Timote-Godard/agenda-remake',
    statusKind: 'homelab',
    diagramKey: 'agenda-remake',
    stack: ['JavaScript', 'React', 'Node.js', 'Nginx', 'Docker', 'HTML Parsing'],
    locales: {
      en: {
        title: 'ENT Rennes Remake · Schedule & Room Finder',
        category: 'Web & Reverse Proxy · University Utility',
        statusLabel: 'Self-hosted Homelab',
        summary:
          'Mobile-friendly redesign of the University of Rennes ENT schedule and free-room finder, powered by a session-cookie proxy and server-side HTML parsing.',
        highlights: [
          'Three-step proxy workflow capturing SIUAPS session cookies on first login without storing student passwords.',
          'Raw HTML tag parsing to extract schedules, available classrooms, and participant lists across adjacent pages (X-1, X, X+1).',
          'Packaged with Nginx reverse proxy and Docker Compose for consistent deployment.',
        ],
        problem:
          'The official University of Rennes ENT portal is slow to navigate on mobile, hides free rooms behind multiple clicks, and offers no modern JSON API for students who want a fast daily timetable.',
        architecture:
          'Nginx serves the React frontend and forwards API requests to a Node.js proxy service inside Docker. On login, the server executes a simulated authentication against the SIUAPS portal to capture a session cookie, fetches raw HTML pages on demand, parses DOM tags into structured JSON, and cross-checks participants across adjacent schedule windows (X-1, X, X+1).',
        decisions: [
          {
            title: 'Cookie-based pass-through proxy instead of credential storage',
            detail:
              'The backend exchanges credentials once to obtain the upstream session cookie and uses only that token for subsequent requests, avoiding long-term storage of university passwords.',
          },
          {
            title: 'Cross-page participant check across X-1, X, and X+1',
            detail:
              'Because the upstream timetable splits overlapping sessions across neighboring pages, parsing adjacent offsets guarantees accurate free-room and group matching.',
          },
          {
            title: 'Simplified 3 to 4 bottom-button mobile navigation',
            detail:
              'Replaced nested university menus with direct thumb-reachable views for schedule, free rooms, and dashboard info.',
          },
        ],
        outcome:
          '42 commits and a clean containerized Nginx + Node + React stack. Built out of daily frustration as an ESIR student and tested against live university timetables.',
        screenshotSlotNote:
          'Optional visual slot: drop a screenshot at public/images/agenda-remake.png to show the redesigned timetable UI.',
      },
      fr: {
        title: 'ENT Rennes Remake · Emploi du temps & salles libres',
        category: 'Web & Reverse Proxy · Outil étudiant',
        statusLabel: 'Auto-hébergé (Homelab)',
        summary:
          'Refonte mobile de l’ENT de l’Université de Rennes : proxy de session par cookie, parsing HTML côté serveur et recherche rapide de salles disponibles.',
        highlights: [
          'Workflow proxy en 3 étapes récupérant le cookie de session SIUAPS à la connexion sans stocker les mots de passe.',
          'Parsing HTML des pages brutes pour extraire l’emploi du temps, les salles libres et valider les participants sur les pages voisines (X-1, X, X+1).',
          'Déploiement conteneurisé avec reverse proxy Nginx et Docker Compose.',
        ],
        problem:
          'L’ENT officiel de l’Université de Rennes est lourd sur téléphone, demande trop de clics pour trouver une salle libre et ne propose aucune API publique exploitable par les étudiants.',
        architecture:
          'Nginx sert l’interface React et redirige les appels vers un backend Node.js dans Docker. Lors de la connexion, le proxy simule l’authentification sur le serveur SIUAPS pour capturer le cookie de session, récupère le HTML brut à la demande, extrait les balises utiles et croise les créneaux sur les pages adjacentes (X-1, X, X+1).',
        decisions: [
          {
            title: 'Relais par cookie de session plutôt que stockage d’identifiants',
            detail:
              'Le serveur n’utilise les identifiants qu’à la première requête pour obtenir le cookie de session, puis ne manipule plus que ce jeton.',
          },
          {
            title: 'Validation croisée sur trois pages (X-1, X, X+1)',
            detail:
              'L’emploi du temps source découpe certains créneaux entre pages voisines ; vérifier les trois pages évite les faux créneaux libres.',
          },
          {
            title: 'Ergonomie mobile à 3 ou 4 boutons principaux',
            detail:
              'Suppression des sous-menus profonds au profit d’un accès direct à la journée, aux salles libres et au tableau de bord.',
          },
        ],
        outcome:
          '42 commits et une architecture propre Nginx + Node + React sous Docker Compose, testée au quotidien sur les emplois du temps de l’université.',
        screenshotSlotNote:
          'Emplacement visuel prêt : déposez une capture dans public/images/agenda-remake.png pour illustrer l’interface.',
      },
    },
  },
  {
    slug: 'chaosedge',
    index: '03',
    year: '2026',
    commitsLabel: '12 commits · Team of 2',
    githubUrl: 'https://github.com/Timote-Godard/ChaosEdge',
    statusKind: 'fablab',
    diagramKey: 'chaosedge',
    stack: ['TypeScript', 'Node.js', 'Zigbee', 'IoT Security', 'HTML / CSS'],
    locales: {
      en: {
        title: 'ChaosEdge · FabLab IoT & Zigbee Network Analyzer',
        category: 'IoT Security · ESIR FabLab Project',
        statusLabel: 'ESIR FabLab (S7)',
        summary:
          'TypeScript network scanning, device inspection, and security attack demonstration tool built for Zigbee IoT deployments at the ESIR FabLab.',
        highlights: [
          'Separates low-level Zigbee network scanning/attack demonstrations in the backend from a clean TypeScript web analysis UI.',
          'Built collaboratively in a two-student team (with mak-kr) as part of the ESIR IoT, Security & Smart City track.',
          'Demonstrates real Zigbee security weaknesses alongside defensive visibility.',
        ],
        problem:
          'Wireless IoT networks like Zigbee are widely used in smart buildings, yet students and operators rarely have a clear visual tool to inspect active nodes, traffic behavior, and concrete attack vectors in a lab environment.',
        architecture:
          'A TypeScript/Node.js backend interfaces with Zigbee scanning routines and controlled attack demonstrations, streaming structured network state to a TypeScript/HTML/CSS frontend dashboard so operators can inspect discovered devices and link behavior.',
        decisions: [
          {
            title: 'Strict split between backend radio/protocol logic and frontend UI',
            detail:
              'Keeping protocol scanning and attack scripts isolated in the backend makes it easy to test scenarios safely in the FabLab without coupling radio hardware timing to browser rendering.',
          },
          {
            title: 'End-to-end TypeScript for payload consistency',
            detail:
              'Shared data shapes between scanner output and UI panels reduce parsing errors when inspecting Zigbee frames and node metadata.',
          },
          {
            title: 'Dedicated attack demo workflow inside the lab scope',
            detail:
              'Adding a repeatable attack demonstration alongside passive scanning turns abstract IoT security theory into observable behavior.',
          },
        ],
        outcome:
          'Built between September and November 2026 during Semester 7 at ESIR, combining hands-on FabLab hardware work with full-stack TypeScript tooling.',
        screenshotSlotNote:
          'Optional visual slot: drop a screenshot at public/images/chaosedge.png to show the Zigbee scan topology view.',
      },
      fr: {
        title: 'ChaosEdge · Analyse & sécurité réseau IoT / Zigbee',
        category: 'Sécurité IoT · Projet FabLab ESIR',
        statusLabel: 'FabLab ESIR (S7)',
        summary:
          'Outil TypeScript de scan, d’analyse réseau et de démonstration d’attaque sur des équipements IoT Zigbee, développé au FabLab de l’ESIR.',
        highlights: [
          'Séparation nette entre le backend (scan Zigbee et scénario de démonstration d’attaque) et l’interface web TypeScript.',
          'Projet mené en binôme (avec mak-kr) dans le cadre de la filière IoT, sécurité et ville intelligente à l’ESIR.',
          'Met en évidence de façon concrète les surfaces d’exposition d’un réseau Zigbee.',
        ],
        problem:
          'Les réseaux sans fil IoT comme Zigbee équipent de nombreux bâtiments connectés, mais il est souvent difficile de visualiser rapidement les nœuds actifs et de démontrer concrètement l’impact d’une vulnérabilité en laboratoire.',
        architecture:
          'Un backend TypeScript/Node.js orchestre le scan réseau et les démonstrations d’attaque contrôlées, puis expose les résultats à un frontend TypeScript/HTML/CSS permettant d’observer les équipements détectés et l’état des échanges.',
        decisions: [
          {
            title: 'Découplage strict entre logique radio/protocole et interface web',
            detail:
              'Isoler les opérations de scan et les scripts de test côté backend évite de lier les contraintes temps réel du matériel à l’affichage navigateur.',
          },
          {
            title: 'TypeScript sur le frontend et le backend',
            detail:
              'Typer les structures de données réseau réduit les erreurs d’interprétation lors de l’affichage des trames et des nœuds.',
          },
          {
            title: 'Scénario de démonstration intégré dans un cadre contrôlé',
            detail:
              'Associer le scan passif à une démonstration reproductible rend les notions de sécurité IoT immédiatement tangibles.',
          },
        ],
        outcome:
          'Développé entre septembre et novembre 2026 au semestre 7 à l’ESIR, à la croisée du matériel FabLab et du développement TypeScript.',
        screenshotSlotNote:
          'Emplacement visuel prêt : déposez une capture dans public/images/chaosedge.png pour afficher l’interface d’analyse.',
      },
    },
  },
  {
    slug: 'culture-de-geek',
    index: '04',
    year: '2026',
    commitsLabel: '27 commits',
    githubUrl: 'https://github.com/Timote-Godard/Culture-de-geek',
    statusKind: 'homelab',
    diagramKey: 'culture-de-geek',
    stack: ['React', 'Node.js', 'Socket.io', 'Tailwind CSS', 'Docker', 'GitHub Actions'],
    locales: {
      en: {
        title: 'Culture-de-geek · Real-Time Multiplayer Quiz',
        category: 'Real-Time WebSockets · Game App',
        statusLabel: 'Self-hosted Homelab',
        summary:
          'Multiplayer general-knowledge quiz app with private rooms, synchronized rounds (MCQs, open questions, photo guessing, Wordle), and live scoring over Socket.io.',
        highlights: [
          'Event-driven WebSocket room state synchronization across all connected players in real time.',
          'Profile image caching and asset loading optimizations added across 27 iterations.',
          'Containerized with Docker Compose and wired to a self-hosted GitHub Actions runner.',
        ],
        problem:
          'Online quiz sites with friends are often full of ads, account walls, or laggy polling. The aim was a fast, self-hostable party quiz with multiple round formats and instant lobby creation.',
        architecture:
          'A React + Tailwind CSS client opens a persistent Socket.io connection to a Node.js game server (`serveur-quiz/`). The server acts as the authoritative source of truth for room state, round timers, answer validation, and scoreboards, broadcasting deltas to every participant in the room.',
        decisions: [
          {
            title: 'Server-authoritative timers and scoring via Socket.io',
            detail:
              'Keeping countdowns and answer grading on the Node.js server prevents client clock drift and keeps all players synchronized to the same question state.',
          },
          {
            title: 'Profile picture caching and payload trimming',
            detail:
              'Repeated broadcasts of player avatars slowed down room joins; caching profile images noticeably improved load times on slower connections.',
          },
          {
            title: 'Docker Compose multi-service setup',
            detail:
              'Running client and quiz server side by side in Compose made local testing and home-server deployment identical.',
          },
        ],
        outcome:
          '27 commits between February and March 2026. Used with friends on my home server; kept in the portfolio as a clean reference for stateful WebSocket architecture.',
        screenshotSlotNote:
          'Optional visual slot: drop a screenshot at public/images/culture-de-geek.png to show a live game lobby or quiz round.',
      },
      fr: {
        title: 'Culture-de-geek · Quiz multijoueur temps réel',
        category: 'WebSockets temps réel · Application Web',
        statusLabel: 'Auto-hébergé (Homelab)',
        summary:
          'Application de quiz multijoueur entre amis avec gestion de salons privés, manches variées (QCM, questions ouvertes, photo mystère, Wordle) et scores synchronisés via Socket.io.',
        highlights: [
          'Synchronisation d’état temps réel par WebSockets entre tous les joueurs d’un même salon.',
          'Mise en cache des photos de profil et optimisation du chargement au fil des 27 commits.',
          'Conteneurisation Docker Compose avec pipeline de déploiement sur runner GitHub auto-hébergé.',
        ],
        problem:
          'Les sites de quiz entre amis sont souvent chargés de publicités ou imposent de créer un compte. L’idée était d’avoir une application légère, auto-hébergeable, avec plusieurs types d’épreuves et des salons instantanés.',
        architecture:
          'Le client React + Tailwind CSS maintient une connexion Socket.io persistante avec le serveur Node.js (`serveur-quiz/`). Le serveur garde l’autorité sur l’état des salons, les chronomètres, la validation des réponses et les classements, puis diffuse chaque mise à jour aux joueurs.',
        decisions: [
          {
            title: 'Serveur autoritaire sur les timers et les scores via Socket.io',
            detail:
              'Gérer les décomptes et la correction côté serveur évite les décalages d’horloge entre navigateurs et garantit l’équité entre joueurs.',
          },
          {
            title: 'Cache des avatars et allègement des échanges',
            detail:
              'La mise en cache des images de profil a permis de fluidifier l’entrée dans les salons et les transitions entre manches.',
          },
          {
            title: 'Configuration Docker Compose unifiée',
            detail:
              'Regrouper client et serveur dans Compose assure un comportement identique entre le poste de dev et le serveur Ubuntu.',
          },
        ],
        outcome:
          '27 commits entre février et mars 2026. Testé lors de parties entre amis sur mon serveur ; présenté ici pour son architecture WebSocket stateful.',
        screenshotSlotNote:
          'Emplacement visuel prêt : déposez une capture dans public/images/culture-de-geek.png pour illustrer un salon ou une manche.',
      },
    },
  },
];

export const otherProjects: OtherProject[] = [
  {
    id: 'gamejam-esir-2025',
    category: 'games',
    year: '2025',
    stack: ['Python', 'Pygame', 'Git'],
    githubUrl: 'https://github.com/Timote-Godard/GameJamEsir2025',
    locales: {
      en: {
        title: 'Swing Without Falling · ESIR GameJam 2025',
        badge: '2nd / 12 teams',
        description:
          '2D climbing and swinging platformer built in 48 hours (team of 3). I led the custom swinging/grip physics engine, pixel-perfect mask collisions, visible-tile rendering, and built-in CSV/JSON map editor.',
      },
      fr: {
        title: 'Swing Without Falling · GameJam ESIR 2025',
        badge: '2e / 12 équipes',
        description:
          'Platformer 2D d’escalade et de balancement réalisé en 48 h (équipe de 3). J’ai conçu le moteur physique sur mesure (balancement, jauge de prise), les collisions au pixel près, le rendu optimisé et l’éditeur de niveaux CSV/JSON.',
      },
    },
  },
  {
    id: 'guitare-en-clavier',
    category: 'hardware',
    year: '2025',
    stack: ['C++', 'Arduino', '2x LM741 Op-Amp'],
    githubUrl: 'https://github.com/Timote-Godard/guitare-en-clavier',
    locales: {
      en: {
        title: 'Electric Guitar to Keyboard Input',
        badge: 'Analog + C++',
        description:
          'Hardware and C++ project converting an analog electric guitar signal through two LM741 op-amp conditioning stages into PC keyboard inputs via Arduino, calibrated with an oscilloscope.',
      },
      fr: {
        title: 'Signal de guitare converti en touches clavier',
        badge: 'Analogique + C++',
        description:
          'Projet électronique et C++ transformant le signal analogique d’une guitare électrique (conditionné via deux ampli-op LM741 et vérifié à l’oscilloscope) en frappes clavier PC sur Arduino.',
      },
    },
  },
  {
    id: 'handwired-keyboards',
    category: 'hardware',
    year: '2025',
    stack: ['Fusion 360', 'Raspberry Pi Pico', 'VIA', 'CircuitPython'],
    locales: {
      en: {
        title: 'Handwired 60% Keyboard & Solderless Numpad',
        badge: '3D + Hardware',
        description:
          'Custom 3D-modeled plates and enclosures (Fusion 360 & TinkerCad) paired with handwired mechanical switches, a USB-C Raspberry Pi Pico flashed with VIA, and a solderless CircuitPython numpad with an integrated LCD.',
      },
      fr: {
        title: 'Clavier 60 % handwired & pavé numérique sans soudure',
        badge: '3D + Hardware',
        description:
          'Conception de plaques et boîtiers 3D (Fusion 360 & TinkerCad), câblage matriciel d’interrupteurs sur Raspberry Pi Pico USB-C programmé sous VIA, et pavé numérique sans soudure avec écran LCD en CircuitPython.',
      },
    },
  },
  {
    id: 'nonogram-arduino',
    category: 'hardware',
    year: '2025',
    stack: ['C', 'Arduino Uno', 'Touch LCD'],
    locales: {
      en: {
        title: 'Touch LCD Nonogram on Arduino Uno',
        badge: 'ESIR Lab',
        description:
          'Interactive Nonogram logic puzzle programmed in C on an Arduino Uno driving a resistive touchscreen display within tight SRAM constraints.',
      },
      fr: {
        title: 'Nonogram tactile sur Arduino Uno',
        badge: 'Projet ESIR',
        description:
          'Jeu de logique Nonogram programmé en C sur Arduino Uno avec gestion d’un écran LCD tactile résistif sous fortes contraintes de mémoire.',
      },
    },
  },
  {
    id: 'break-the-code',
    category: 'games',
    year: '2025',
    stack: ['Python', 'Algorithms'],
    locales: {
      en: {
        title: 'Sopra Steria Break The Code',
        badge: '5th place',
        description:
          '90-minute team algorithmic and problem-solving competition organized by Sopra Steria (team of 3), finishing 5th overall.',
      },
      fr: {
        title: 'Concours Break The Code · Sopra Steria',
        badge: '5e place',
        description:
          'Épreuve algorithmique chronométrée de 1 h 30 organisée par Sopra Steria (équipe de 3), terminée à la 5e place.',
      },
    },
  },
  {
    id: 'vocab-anglais',
    category: 'web',
    year: '2025',
    stack: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    githubUrl: 'https://github.com/Timote-Godard/vocab-anglais',
    liveUrl: 'https://timote-godard.github.io/vocab-anglais/',
    locales: {
      en: {
        title: 'English Spaced-Repetition Trainer',
        badge: 'Live tool',
        description:
          'Lightweight static vocabulary trainer with JSON/CSV deck import and export plus browser localStorage persistence.',
      },
      fr: {
        title: 'Outil de révision de vocabulaire anglais',
        badge: 'En ligne',
        description:
          'Application statique légère d’entraînement par répétition espacée, avec import/export JSON/CSV et sauvegarde locale.',
      },
    },
  },
];
