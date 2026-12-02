<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { identite, stage } from '../data/profil.js'
import { etatRobot, ouvrirDiscussion } from '../assistant/etatRobot.js'
import { mouvementReduit } from '../composables/directives.js'
import { fichier } from '../lib/chemin.js'

const canvas = ref(null)
const scene3dPrete = ref(false)
const sans3d = ref(false)
const survol = ref(false)
const bulle = ref(false)

const metiers = ['développeuse web full stack', 'passionnée de 3D interactive', 'curieuse de l’IA appliquée', 'créatrice d’interfaces colorées']
const metier = ref(metiers[0])
const lettresNom = identite.nom.split('')

let scene = null
let observateurVisibilite = null
let observateurTaille = null
let minuteurs = []

function surVisibilitePage() {
  if (!scene) return
  if (document.hidden) scene.arreter()
  else if (scene.estVisible) scene.demarrer()
}

async function lancer3d() {
  try {
    const { SceneAccueil } = await import('../three/SceneAccueil.js')
    if (!canvas.value) return
    scene = new SceneAccueil(canvas.value, {
      etat: etatRobot,
      mouvementReduit: mouvementReduit(),
      auClicRobot: ouvrirDiscussion,
      survolRobot: (oui) => (survol.value = oui)
    })
    observateurVisibilite = new IntersectionObserver(([e]) => {
      scene.estVisible = e.isIntersecting
      if (e.isIntersecting && !document.hidden) scene.demarrer()
      else scene.arreter()
    })
    observateurVisibilite.observe(canvas.value)
    observateurTaille = new ResizeObserver(() => scene.redimensionner())
    observateurTaille.observe(canvas.value)
    document.addEventListener('visibilitychange', surVisibilitePage)
    scene3dPrete.value = true
    minuteurs.push(setTimeout(() => scene?.direBonjour(), 700))
  } catch (erreur) {
    // Pas de WebGL (vieux téléphone, mode économie) : on affiche une version sans 3D.
    console.warn('3D indisponible :', erreur)
    sans3d.value = true
  }
}

// Machine à écrire : les métiers défilent
function machineAEcrire() {
  if (mouvementReduit()) return
  let i = 0
  const suivant = () => {
    i = (i + 1) % metiers.length
    const cible = metiers[i]
    let n = metier.value.length
    const effacer = setInterval(() => {
      metier.value = metier.value.slice(0, --n)
      if (n <= 0) {
        clearInterval(effacer)
        let k = 0
        const ecrire = setInterval(() => {
          metier.value = cible.slice(0, ++k)
          if (k >= cible.length) clearInterval(ecrire)
        }, 45)
        minuteurs.push(ecrire)
      }
    }, 22)
    minuteurs.push(effacer)
  }
  const boucle = setInterval(suivant, 3600)
  minuteurs.push(boucle)
}

onMounted(() => {
  lancer3d()
  machineAEcrire()
  minuteurs.push(setTimeout(() => (bulle.value = true), 1400))
})

onBeforeUnmount(() => {
  minuteurs.forEach((m) => (clearInterval(m), clearTimeout(m)))
  observateurVisibilite?.disconnect()
  observateurTaille?.disconnect()
  document.removeEventListener('visibilitychange', surVisibilitePage)
  scene?.detruire()
})
</script>

<template>
  <section id="accueil" class="accueil">
    <div class="soleil" aria-hidden="true"></div>
    <div class="conteneur grille">
      <div class="texte">
        <p class="statut" v-apparition>
          <i aria-hidden="true"></i>Disponible pour un stage de {{ stage.duree }} dès {{ stage.debut }}
        </p>
        <h1 class="nom" v-apparition="{ delai: 0.1 }">
          <span class="prenom">{{ identite.prenom }}</span>
          <span class="famille" :aria-label="identite.nom">
            <span v-for="(l, i) in lettresNom" :key="i" class="lettre" :style="{ '--i': i }" aria-hidden="true">{{ l }}</span>
          </span>
        </h1>
        <p class="role" v-apparition="{ delai: 0.2 }">
          {{ identite.titre }},<br />
          <span class="metier">{{ metier }}</span><span class="curseur" aria-hidden="true"></span>
        </p>
        <p class="accroche" v-apparition="{ delai: 0.3 }">
          J'aime les interfaces vivantes, la 3D et le code bien testé. En 2e année de BUT à l'IUT d'Aix-Marseille, je cherche un stage pour construire de vrais projets avec une équipe.
        </p>
        <div class="actions" v-apparition="{ delai: 0.4 }">
          <a class="bouton" href="#projets">Voir mes projets <span aria-hidden="true">→</span></a>
          <button class="bouton clair" type="button" @click="ouvrirDiscussion">Parler à Mina 🤖</button>
        </div>
      </div>

      <div class="scene" :class="{ survol, prete: scene3dPrete }">
        <canvas
          v-show="!sans3d"
          ref="canvas"
          class="canvas"
          role="img"
          aria-label="Mina, un robot en 3D avec le visage d'Aminata sur son écran. Cliquez dessus pour discuter."
        ></canvas>
        <div v-if="sans3d" class="robot-secours" aria-hidden="true">
          <img :src="fichier('images/visage.jpg')" alt="" width="240" height="240" />
        </div>
        <button v-if="bulle" class="bulle" type="button" @click="ouvrirDiscussion">
          Bonjour, je suis <b>Mina</b> 👋<br />le robot d'Aminata. Clique sur moi !
        </button>
        <span class="autocollant a1" aria-hidden="true">BUT Info</span>
        <span class="autocollant a2" aria-hidden="true">Vue · Three.js</span>
      </div>
    </div>
    <a class="indice" href="#profil" aria-label="Défiler vers le profil">
      <span></span>
    </a>
  </section>
</template>

<style scoped>
.accueil {
  position: relative;
  min-height: 100svh;
  padding-top: 72px;
  overflow: hidden;
  background:
    radial-gradient(60% 50% at 90% 10%, rgba(255, 179, 71, 0.55), transparent 70%),
    radial-gradient(50% 45% at 0% 100%, rgba(230, 59, 46, 0.22), transparent 70%),
    var(--creme);
}
.soleil {
  position: absolute;
  width: min(62vw, 720px);
  aspect-ratio: 1;
  right: -6vw;
  top: 50%;
  translate: 0 -46%;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, var(--abricot), var(--orange) 45%, var(--rouge) 80%);
  border: 3px solid var(--brun);
  box-shadow: 10px 10px 0 var(--brun);
  animation: respire 7s ease-in-out infinite;
}
@keyframes respire {
  50% {
    scale: 1.04;
  }
}
.grille {
  position: relative;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  align-items: center;
  min-height: calc(100svh - 72px);
  gap: 24px;
}
.statut {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 22px;
  padding: 8px 16px;
  border: 2px solid var(--brun);
  border-radius: 999px;
  background: var(--papier);
  font-weight: 700;
  font-size: 14px;
  box-shadow: 3px 3px 0 var(--brun);
}
.statut i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #2fbf71;
  box-shadow: 0 0 0 0 rgba(47, 191, 113, 0.6);
  animation: ping 1.8s infinite;
}
@keyframes ping {
  70% {
    box-shadow: 0 0 0 10px rgba(47, 191, 113, 0);
  }
}
.nom {
  font-weight: 800;
  margin-bottom: 18px;
}
.prenom {
  display: block;
  font-size: clamp(34px, 5.4vw, 66px);
  color: var(--brun);
}
.famille {
  display: block;
  font-size: clamp(72px, 10.5vw, 150px);
  white-space: nowrap;
  line-height: 0.9;
  color: var(--rouge);
  -webkit-text-stroke: 3px var(--brun);
  paint-order: stroke fill;
  text-shadow: 6px 6px 0 var(--brun);
}
.lettre {
  display: inline-block;
  animation: saute 0.9s cubic-bezier(0.2, 1.6, 0.4, 1) both;
  animation-delay: calc(0.35s + var(--i) * 0.06s);
  transition: transform 0.25s cubic-bezier(0.2, 1.8, 0.4, 1), color 0.2s;
}
.lettre:hover {
  transform: translateY(-14px) rotate(-6deg);
  color: var(--orange);
}
@keyframes saute {
  from {
    transform: translateY(80px) rotate(12deg);
    opacity: 0;
  }
}
.role {
  font-family: var(--titre);
  font-size: clamp(20px, 2.4vw, 28px);
  font-weight: 700;
  margin: 0 0 18px;
  min-height: 2.3em;
}
.metier {
  color: var(--rouge-fonce);
  background: linear-gradient(transparent 62%, rgba(255, 179, 71, 0.7) 62%);
}
.curseur {
  display: inline-block;
  width: 3px;
  height: 1em;
  margin-left: 3px;
  vertical-align: -0.12em;
  background: var(--rouge);
  animation: clignote 1s steps(1) infinite;
}
@keyframes clignote {
  50% {
    opacity: 0;
  }
}
.accroche {
  max-width: 50ch;
  color: var(--texte-doux);
  margin: 0 0 30px;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
.scene {
  position: relative;
  height: min(84svh, 760px);
}
.canvas {
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
  transform: scale(0.92);
  transition: opacity 0.8s ease, transform 1s cubic-bezier(0.2, 1.4, 0.4, 1);
  touch-action: pan-y;
}
.prete .canvas {
  opacity: 1;
  transform: none;
}
.survol .canvas {
  cursor: pointer;
}
.robot-secours {
  display: grid;
  place-items: center;
  height: 100%;
}
.robot-secours img {
  width: 60%;
  max-width: 280px;
  border-radius: 40px;
  border: 10px solid var(--brun);
  box-shadow: var(--ombre);
}
.bulle {
  position: absolute;
  left: 2%;
  top: 12%;
  max-width: 230px;
  padding: 14px 18px;
  border: 2.5px solid var(--brun);
  border-radius: 22px 22px 22px 6px;
  background: var(--papier);
  color: var(--brun);
  font: 500 15px/1.4 var(--corps);
  text-align: left;
  box-shadow: var(--ombre-petite);
  cursor: pointer;
  animation: pop 0.6s cubic-bezier(0.2, 1.6, 0.4, 1) both, flotte 4s ease-in-out 0.6s infinite;
}
.bulle b {
  color: var(--rouge);
}
@keyframes pop {
  from {
    transform: scale(0.3) rotate(-8deg);
    opacity: 0;
  }
}
@keyframes flotte {
  50% {
    transform: translateY(-8px);
  }
}
.autocollant {
  position: absolute;
  padding: 8px 14px;
  border: 2px solid var(--brun);
  border-radius: 12px;
  font-family: var(--mono);
  font-weight: 700;
  font-size: 13px;
  box-shadow: 3px 3px 0 var(--brun);
  pointer-events: none;
}
.a1 {
  right: 4%;
  top: 14%;
  background: var(--abricot);
  rotate: 8deg;
}
.a2 {
  right: 10%;
  bottom: 12%;
  background: var(--papier);
  rotate: -6deg;
}
.indice {
  position: absolute;
  left: 50%;
  bottom: 22px;
  translate: -50% 0;
  width: 30px;
  height: 48px;
  border: 2.5px solid var(--brun);
  border-radius: 20px;
  background: var(--papier);
}
.indice span {
  position: absolute;
  left: 50%;
  top: 9px;
  width: 5px;
  height: 10px;
  margin-left: -2.5px;
  border-radius: 4px;
  background: var(--rouge);
  animation: molette 1.6s ease-in-out infinite;
}
@keyframes molette {
  60% {
    transform: translateY(14px);
    opacity: 0;
  }
}

@media (max-width: 900px) {
  .grille {
    grid-template-columns: 1fr;
    gap: 0;
    min-height: auto;
    padding-bottom: 90px;
  }
  .scene {
    order: -1;
    height: 52svh;
    min-height: 340px;
    margin-inline: calc(var(--marge) * -1);
  }
  .soleil {
    width: 92vw;
    right: 4vw;
    top: 72px;
    translate: 0 0;
  }
  .bulle {
    top: auto;
    bottom: 6%;
    left: 4%;
    max-width: 190px;
    font-size: 13.5px;
  }
  .a1 {
    top: 6%;
    right: 6%;
  }
  .a2 {
    display: none;
  }
  .famille {
    -webkit-text-stroke-width: 2px;
    text-shadow: 4px 4px 0 var(--brun);
  }
}
</style>
