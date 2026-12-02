// Toutes les informations du portfolio sont ici : une seule source de vérité.
// Les composants et l'assistant Mina lisent ce fichier, rien n'est écrit en dur ailleurs.

export const identite = {
  prenom: 'Aminata Sita',
  nom: 'Camara',
  titre: 'Étudiante en BUT Informatique',
  specialite: 'Développement web full stack',
  formation: "BUT Informatique, 2e année, IUT d'Aix-Marseille (site d'Arles)",
  ville: 'Nîmes (30)',
  mobilite: 'Permis B, véhiculée, prête à déménager pour un stage',
  langues: [
    { nom: 'Français', niveau: 'Courant', valeur: 92 },
    { nom: 'Anglais', niveau: 'Niveau scolaire', valeur: 45 }
  ],
  qualites: ["Esprit d'analyse", 'Rigueur', 'Adaptabilité', "Esprit d'équipe", 'Curiosité'],
  interets: ['Sport', 'Lecture', 'Cuisine', 'Voyage', 'La 3D'],
  totem: 'la Lionne',
  citation: 'Construire le futur, un pixel à la fois.'
}

export const stage = {
  debut: 'février 2027',
  duree: '3 mois',
  domaine: 'Développement web full stack',
  resume:
    "Je recherche un stage de 3 mois à partir de février 2027 en développement web. Je suis ouverte au front, au back, à la 3D et aux outils qui utilisent l'IA.",
  alternance: "Ensuite, je vise une alternance en 3e année de BUT à partir de septembre 2027."
}

export const contact = {
  email: 'aminatasitacamara2005@gmail.com',
  emailUniversitaire: 'aminata-sita.camara@etu.univ-amu.fr',
  telephone: '+33 7 59 07 24 25',
  telephoneLien: 'tel:+33759072425',
  github: 'https://github.com/AminataCamara24',
  linkedin: 'https://www.linkedin.com/in/aminata-sita-camara-a53024392',
  cv: 'CV_Aminata_Sita_Camara.pdf'
}

export const presentation = [
  "Je suis en 2e année de BUT Informatique à l'IUT d'Aix-Marseille, site d'Arles. Avant, j'ai fait deux années de licence en nouvelles technologies de l'information et de la communication à l'Université Gamal Abdel Nasser de Conakry. Mon parcours relie mes racines en Guinée et mon ambition dans le numérique en France.",
  "J'aime construire des applications de bout en bout : des interfaces vivantes et colorées, la logique métier, les bases de données. Et j'adore quand une page se met à bouger en 3D.",
  "Je cherche un stage pour apprendre au sein d'une vraie équipe, sur des projets utiles."
]

export const competences = [
  {
    id: 'front',
    titre: 'Front-end & 3D',
    couleur: 'rouge',
    description: 'Interfaces web, animations et scènes 3D dans le navigateur.',
    outils: ['HTML / CSS', 'JavaScript', 'Vue.js', 'React.js', 'Three.js', 'React Three Fiber', 'GSAP', 'Vite', 'Bootstrap']
  },
  {
    id: 'back',
    titre: 'Back-end & langages',
    couleur: 'orange',
    description: 'Programmation orientée objet, serveurs et applications de bureau.',
    outils: ['Node.js', 'PHP', 'Python', 'Java', 'C++', 'Qt']
  },
  {
    id: 'donnees',
    titre: 'Données & IA',
    couleur: 'abricot',
    description: 'Modélisation, requêtes et intégration de modèles de langage.',
    outils: ['PostgreSQL', 'SQL', 'Oracle', 'WinDesign', 'Matplotlib', 'API de modèles de langage']
  },
  {
    id: 'methodes',
    titre: 'Méthodes & systèmes',
    couleur: 'brun',
    description: 'Travail en équipe agile, tests et environnements Linux.',
    outils: ['Git', 'GitLab', 'GitHub Actions', 'Vitest', 'Scrum', 'Jira', 'Trello', 'Debian', 'VirtualBox', 'Postfix']
  }
]

// Projets mis en avant, avec une démonstration interactive chacun.
export const projetsPhares = [
  {
    id: 'sav-ia',
    titre: 'Assistant SAV IA',
    etiquette: 'Projet phare · IA',
    contexte: 'Projet personnel',
    accroche: "Un outil interne pour le service client d'une boutique en ligne.",
    description:
      "L'assistant trie les messages des clients, retrouve la commande, résume la demande et prépare un brouillon de réponse. Un humain relit et valide toujours avant l'envoi.",
    points: [
      'Tri par catégorie, urgence et ton du client, avec les mots qui ont décidé du tri',
      'Mode démo gratuit et mode IA avec un format de réponse JSON imposé puis revérifié',
      'Tableau de bord : temps gagné, précision du tri, export CSV',
      '44 tests Vitest et mise en ligne automatique avec GitHub Actions'
    ],
    techno: ['Vue 3', 'Vite', 'API de modèle de langage', 'Vitest', 'GitHub Actions'],
    demo: 'https://aminatacamara24.github.io/assistant-sav-ia/',
    code: 'https://github.com/AminataCamara24/assistant-sav-ia',
    image: 'images/sav-ia.jpg'
  },
  {
    id: 'archisim',
    titre: 'ArchiSim',
    etiquette: 'SAÉ S3.A.01 · Équipe de 5',
    contexte: 'Projet universitaire en Scrum',
    accroche: "Un simulateur visuel de l'architecture de Von Neumann.",
    description:
      "ArchiSim exécute du code assembleur x86 pas à pas. On voit les registres, la mémoire et les bus s'animer à chaque instruction. Essaie la mini version juste à côté.",
    points: [
      'Registres 64 bits RAX, RBX, RCX, RDX, RIP',
      'Instructions MOV, ADD, SUB, INC, DEC, MUL',
      "Mon rôle : l'assembleur (lecture du code NASM, des opérandes, des nombres en décimal, hexadécimal, binaire), validé par des tests Vitest"
    ],
    techno: ['Vue.js', 'JavaScript', 'Vitest', 'Git', 'Scrum']
  },
  {
    id: 'hypoxia',
    titre: 'Hypoxia',
    etiquette: 'Web 3D · Équipe Nebula',
    contexte: 'Projet en équipe',
    accroche: "Rendre visible l'empreinte cachée du numérique.",
    description:
      "Une visualisation interactive de l'impact écologique du numérique : un environnement 3D avec des effets de résonance et d'échos. J'ai développé l'environnement 3D.",
    points: ["Environnement 3D interactif", 'Animations au défilement', 'Travail en équipe sur un même dépôt'],
    techno: ['React Three Fiber', 'Three.js', 'GSAP'],
    demo: 'https://nebula-gray-seven.vercel.app/'
  }
]

export const autresProjets = [
  {
    titre: "Immatriculation d'automobiles",
    type: 'Application de bureau',
    description: 'Gestion des immatriculations de véhicules avec une interface graphique Qt.',
    techno: ['C++', 'Qt', 'Git'],
    icone: '🚗'
  },
  {
    titre: 'Temps de route entre villes',
    type: 'SAÉ S2.02 · Graphes',
    description: "Comparaison d'algorithmes de plus court chemin, dont Floyd-Warshall, avec des graphiques de performance.",
    techno: ['C++', 'Python', 'Matplotlib'],
    icone: '🗺️'
  },
  {
    titre: 'Service de messagerie',
    type: 'SAÉ S2.03 · Réseau',
    description: "Installation d'un service de courriel sous Linux pour une entreprise fictive.",
    techno: ['Linux', 'Postfix', 'Dovecot', 'SMTP'],
    icone: '✉️'
  },
  {
    titre: 'Base de données',
    type: 'Conception · SQL',
    description: 'Modélisation avec WinDesign, base sous PostgreSQL et Oracle, accès depuis PHP.',
    techno: ['PostgreSQL', 'Oracle', 'SQL', 'PHP'],
    icone: '🗄️'
  },
  {
    titre: "Création d'un site web",
    type: 'Front-end · Back-end',
    description: "Site complet, de l'interface responsive jusqu'au serveur.",
    techno: ['JavaScript', 'React.js', 'Node.js', 'Java'],
    icone: '🌐'
  },
  {
    titre: 'Poste de développement virtuel',
    type: 'Système',
    description: 'Machines virtuelles Debian 12 et Windows 11 configurées pour développer.',
    techno: ['VirtualBox', 'Debian 12', 'Windows 11'],
    icone: '🖥️'
  },
  {
    titre: 'Détecteur de chaleur',
    type: 'Licence · Arduino',
    description: 'Un buzzer se déclenche quand la température dépasse un seuil.',
    techno: ['Arduino', 'C++', 'LM35'],
    icone: '🔥'
  },
  {
    titre: 'Poubelle intelligente',
    type: 'Licence · IoT',
    description: "Le couvercle s'ouvre tout seul grâce à un capteur de proximité.",
    techno: ['Microcontrôleur', 'Ultrason', 'Servomoteur'],
    icone: '♻️'
  }
]

export const autresTravaux = [
  { domaine: 'Agile', sujet: 'Gestion de projet', detail: 'Sprints et suivi des tâches avec Jira, Trello et GitLab' },
  { domaine: 'SAÉ S1.02', sujet: 'Algorithmes de tri', detail: "Comparaison et optimisation d'algorithmes de tri" },
  { domaine: 'SAÉ S2.05', sujet: 'Planification', detail: 'Diagramme PERT, coûts et planning en équipe de 5' },
  { domaine: 'Sécurité', sujet: 'Cryptographie RSA', detail: "Clés, chiffrement en SageMath, étude de l'attaque de Wiener" },
  { domaine: 'Réseaux', sujet: 'Adressage et routage', detail: 'Sous-réseaux, adressage IP, DHCP et tables de routage' },
  { domaine: 'C++', sujet: "Codage d'image", detail: 'Classe GrayImage : lecture et écriture au format PGM' }
]

export const parcours = [
  {
    periode: "2025 à aujourd'hui",
    titre: 'BUT Informatique',
    lieu: "IUT d'Aix-Marseille, site d'Arles",
    detail: 'Développement, conception et validation : algorithmique, C++, web, bases de données, architecture.'
  },
  {
    periode: '2023 à 2025',
    titre: 'Licence 1 et 2 · NTIC',
    lieu: 'Université Gamal Abdel Nasser de Conakry',
    detail: "Nouvelles technologies de l'information et de la communication, premiers projets Arduino."
  },
  {
    periode: '2022 à 2023',
    titre: 'Baccalauréat scientifique',
    lieu: 'CSU-INSET, Guinée',
    detail: 'Obtenu avec mention.'
  }
]

export const chiffres = [
  { valeur: 11, suffixe: '', libelle: 'projets présentés' },
  { valeur: 3, suffixe: ' mois', libelle: 'de stage dès février 2027' },
  { valeur: 44, suffixe: '', libelle: 'tests sur mon projet phare' }
]
