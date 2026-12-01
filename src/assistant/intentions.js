// Ce que Mina sait dire. Les réponses reprennent les données du portfolio
// (src/data/profil.js) pour rester toujours à jour.

import { identite, stage, contact, projetsPhares, competences, parcours } from '../data/profil.js'

const projetsNoms = projetsPhares.map((p) => p.titre).join(', ')
const outilsFront = competences.find((c) => c.id === 'front').outils.slice(0, 6).join(', ')

export const suggestionsAccueil = ['Ton stage ?', 'Tes projets', 'Tes compétences', 'Te contacter']

export const intentions = [
  {
    id: 'salutation',
    motsCles: ['bonjour', 'salut', 'hello', 'coucou', 'bonsoir', 'hey', 'yo', 'hi'],
    poids: 0.6,
    reponse: `Bonjour et bienvenue ! 👋 Je suis Mina, le robot d'Aminata. Je connais tout son parcours. Que veux-tu savoir ?`,
    suggestions: suggestionsAccueil
  },
  {
    id: 'mina',
    motsCles: ['qui es tu', 'tu es qui', 'robot', 'mina', 'ton nom', 'comment tu marches', 'es tu une ia', 'intelligence artificielle', 'chatbot'],
    reponse:
      "Je suis Mina, l'assistante robot de ce portfolio, avec le visage d'Aminata. Je tourne entièrement dans ton navigateur : un petit moteur écrit en JavaScript analyse ta question et choisit la bonne réponse. Aminata m'a codée et testée avec Vitest !",
    suggestions: ['Tes projets', 'Te contacter']
  },
  {
    id: 'presentation',
    motsCles: ['presente', 'presentation', 'qui est aminata', 'parle moi d elle', 'profil', 'aminata', 'qui est elle', 'decris'],
    poids: 0.9,
    reponse: `${identite.prenom} ${identite.nom} est ${identite.titre.toLowerCase()}, en ${identite.formation.replace('BUT Informatique, ', '')}. Elle aime le développement web, la 3D et les interfaces pleines de couleurs. Elle vient de Guinée et vit à ${identite.ville}.`,
    suggestions: ['Ton stage ?', 'Ton parcours', 'Tes projets']
  },
  {
    id: 'stage',
    motsCles: ['stage', 'stagiaire', 'disponible', 'disponibilite', 'quand', 'date', 'debut', 'duree', 'fevrier', 'combien de temps', 'recrute', 'recruter', 'embaucher', 'offre'],
    reponse: `Aminata cherche un stage de ${stage.duree} à partir de ${stage.debut}, en ${stage.domaine.toLowerCase()}. ${stage.alternance} Tu as une offre ? Je peux t'aider à lui écrire.`,
    suggestions: ['Te contacter', 'Ton CV', 'Tu peux te déplacer ?']
  },
  {
    id: 'alternance',
    motsCles: ['alternance', 'apprentissage', 'alternante', 'septembre', 'but3', 'troisieme annee'],
    poids: 1.2,
    reponse: `${stage.alternance} Avant, elle fait son stage de ${stage.duree} à partir de ${stage.debut}.`,
    suggestions: ['Te contacter', 'Tes compétences']
  },
  {
    id: 'competences',
    motsCles: ['competence', 'competences', 'langage', 'langages', 'techno', 'technologies', 'stack', 'sais faire', 'maitrise', 'outils', 'javascript', 'vue', 'react', 'python', 'java', 'php', 'sql', 'three', '3d', 'frontend', 'backend', 'front', 'back'],
    reponse: `Côté front et 3D : ${outilsFront}. Côté back : Node.js, PHP, Python, Java, C++. Elle travaille aussi avec SQL (PostgreSQL, Oracle), Git, les tests Vitest et la méthode Scrum. Le détail est dans la section Compétences.`,
    suggestions: ['Tes projets', 'Ton CV'],
    action: 'aller:competences'
  },
  {
    id: 'projets',
    motsCles: ['projet', 'projets', 'realisation', 'realisations', 'portfolio', 'travaux', 'exemple', 'github', 'code', 'montre'],
    reponse: `Ses projets phares : ${projetsNoms}. Il y en a aussi en C++, réseau, bases de données et Arduino. Je t'emmène à la section Projets !`,
    suggestions: ['Assistant SAV IA', 'ArchiSim', 'Hypoxia'],
    action: 'aller:projets'
  },
  {
    id: 'sav',
    motsCles: ['sav', 'assistant sav', 'service client', 'e commerce', 'ecommerce', 'boutique', 'sav ia'],
    poids: 1.6,
    reponse:
      "L'Assistant SAV IA trie les messages des clients d'une boutique en ligne, retrouve la commande et prépare un brouillon de réponse qu'un humain valide. Vue 3, un modèle de langage avec une réponse JSON vérifiée, 44 tests Vitest. La démo est gratuite et en ligne !",
    suggestions: ['ArchiSim', 'Te contacter'],
    action: 'aller:projet-sav-ia'
  },
  {
    id: 'archisim',
    motsCles: ['archisim', 'von neumann', 'assembleur', 'simulateur', 'registre', 'registres', 'x86', 'nasm'],
    poids: 1.6,
    reponse:
      "ArchiSim est un simulateur de l'architecture de Von Neumann, fait en équipe de 5 en Scrum. Aminata a codé l'assembleur : il lit le code NASM, les opérandes et les nombres. Tu peux tester une mini version dans la section Projets.",
    suggestions: ['Hypoxia', 'Tes compétences'],
    action: 'aller:projet-archisim'
  },
  {
    id: 'hypoxia',
    motsCles: ['hypoxia', 'nebula', 'ecologie', 'ecologique', 'empreinte'],
    poids: 1.6,
    reponse:
      "Hypoxia rend visible l'impact écologique du numérique dans un environnement 3D interactif. Aminata a développé la scène 3D avec React Three Fiber, Three.js et GSAP.",
    suggestions: ['Assistant SAV IA', 'Te contacter'],
    action: 'aller:projet-hypoxia'
  },
  {
    id: 'parcours',
    motsCles: ['parcours', 'formation', 'etudes', 'ecole', 'iut', 'but', 'universite', 'licence', 'diplome', 'bac', 'guinee', 'conakry', 'arles'],
    reponse: `Aujourd'hui : ${parcours[0].titre} (${parcours[0].lieu}). Avant : ${parcours[1].titre} à l'${parcours[1].lieu}, et un ${parcours[2].titre.toLowerCase()} obtenu avec mention.`,
    suggestions: ['Ton stage ?', 'Tes qualités ?']
  },
  {
    id: 'qualites',
    motsCles: ['qualite', 'qualites', 'defaut', 'personnalite', 'caractere', 'loisir', 'loisirs', 'passion', 'hobby', 'interet', 'lionne', 'totem'],
    reponse: `Ses qualités : ${identite.qualites.join(', ').toLowerCase()}. Elle aime ${identite.interets.join(', ').toLowerCase()}. Son totem ? ${identite.totem} 🦁`,
    suggestions: ['Tes projets', 'Te contacter']
  },
  {
    id: 'lieu',
    motsCles: ['habite', 'habites', 'ville', 'nimes', 'localisation', 'deplacer', 'demenager', 'mobilite', 'teletravail', 'distance', 'region', 'permis', 'voiture', 'deplaces', 'deplacer'],
    reponse: `Elle habite à ${identite.ville}. ${identite.mobilite}. Toute la France l'intéresse.`,
    suggestions: ['Ton stage ?', 'Te contacter']
  },
  {
    id: 'cv',
    motsCles: ['cv', 'curriculum', 'resume', 'telecharger', 'pdf'],
    poids: 1.4,
    reponse: 'Voici son CV en PDF, je lance le téléchargement 📄',
    suggestions: ['Te contacter', 'Tes projets'],
    action: 'cv'
  },
  {
    id: 'contact',
    motsCles: ['contact', 'contacter', 'joindre', 'email', 'mail', 'adresse', 'telephone', 'appeler', 'numero', 'ecrire', 'message', 'linkedin', 'entretien', 'rencontrer', 'te contacter'],
    poids: 1.3,
    reponse: `Avec plaisir ! Tu peux l'écrire à ${contact.email} ou l'appeler au ${contact.telephone}. Et si tu veux, je prépare le message avec toi ici même.`,
    suggestions: ['Écrire un message', 'Ton CV']
  },
  {
    id: 'ecrire',
    motsCles: ['ecrire un message', 'laisser un message', 'envoyer un message', 'lui ecrire', 'rediger', 'prepare le message'],
    poids: 2,
    reponse: "D'accord, préparons ton message ensemble ✍️",
    suggestions: [],
    action: 'flux-contact'
  },
  {
    id: 'merci',
    motsCles: ['merci', 'super', 'genial', 'parfait', 'top', 'cool', 'bravo', 'trop bien'],
    poids: 0.8,
    reponse: 'Avec plaisir ! Aminata sera ravie de te lire. 😊',
    suggestions: ['Te contacter', 'Tes projets']
  },
  {
    id: 'aurevoir',
    motsCles: ['au revoir', 'bye', 'a bientot', 'ciao', 'bonne journee', 'bonne soiree'],
    poids: 1.2,
    reponse: 'À bientôt ! Merci de ta visite. 👋',
    suggestions: []
  }
]

export const reponseParDefaut = {
  id: 'inconnu',
  reponse:
    "Je ne suis pas sûre d'avoir compris 🤖 Je connais bien le stage, les projets, les compétences et le parcours d'Aminata. Tu peux aussi lui écrire directement.",
  suggestions: ['Ton stage ?', 'Tes projets', 'Te contacter']
}
