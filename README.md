# Portfolio · Aminata Sita Camara

Portfolio interactif en 3D d'une étudiante en BUT Informatique (développement web full stack).
Stage de 3 mois recherché à partir de **février 2027**.

👉 **En ligne** : [aminatacamara24.github.io/portfolio-aminata-sita-camara](https://aminatacamara24.github.io/portfolio-aminata-sita-camara/)

## Ce qu'on y trouve

* **Mina, un robot en 3D avec mon visage** : il flotte sur la page d'accueil, suit la souris des yeux, fait coucou et s'anime quand il parle.
* **Une assistante qui discute** : Mina accueille les visiteurs, répond aux questions (stage, projets, compétences, parcours), peut lire ses réponses à voix haute et aide à m'écrire un message.
* **Des démos à tester** : une mini version d'ArchiSim qui exécute de l'assembleur pas à pas, un nuage de compétences à faire tourner, des cartes qui s'inclinent en 3D.
* **Pensé pour le téléphone** : la 3D se met en pause quand elle n'est plus visible, les animations respectent le réglage « réduire les animations ».

## Technique

* **Vue 3** + **Vite**, composants séparés par section
* **Three.js** pour la scène 3D (chargée à part, après le texte, pour que la page s'affiche vite) et un **shader GLSL** pour l'écran du robot
* **Assistante sans serveur** : un moteur de conversation en JavaScript (normalisation du texte, score par intention, conversation guidée pour le contact) et la **Web Speech API** pour la voix
* **Vitest** : tests du moteur de Mina, de la conversation de contact, du mini simulateur ArchiSim et des données du site
* **GitHub Actions** : tests et construction à chaque modification, puis mise en ligne sur GitHub Pages

```
src/
  data/profil.js        toutes les infos du site (une seule source de vérité)
  assistant/            Mina : moteur, intentions, conversation de contact, voix
  three/                scène 3D, robot, shaders
  lib/                  mini simulateur ArchiSim, sphère de compétences
  components/           une section = un composant Vue
tests/                  tests Vitest
public/                 images et CV
```

## Lancer le projet

```bash
npm install
npm run dev      # site en local
npm test         # tests
npm run build    # version finale dans dist/
```
