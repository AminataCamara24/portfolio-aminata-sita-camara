<script setup>
// Fenêtre de discussion avec Mina, le robot assistant d'Aminata.
import { ref, nextTick, watch, onMounted, onBeforeUnmount } from 'vue'
import AvatarMina from './AvatarMina.vue'
import { repondre } from '../assistant/moteur.js'
import { suggestionsAccueil } from '../assistant/intentions.js'
import { demarrer, avancer, enCours } from '../assistant/fluxContact.js'
import { parler, taire, voixDisponible } from '../assistant/voix.js'
import { etatRobot, faireCoucou } from '../assistant/etatRobot.js'
import { contact } from '../data/profil.js'

const messages = ref([])
const suggestions = ref([])
const saisie = ref('')
const ecrit = ref(false)
const voixActive = ref(false)
const peutParler = ref(false)
const invitation = ref(false)
const liste = ref(null)
const champ = ref(null)

let flux = null
let minuteurInvitation = null
let identifiant = 0

const accueil = {
  texte: "Bonjour et bienvenue ! 👋 Je suis Mina, le robot d'Aminata. Je connais son stage, ses projets et ses compétences, et je peux t'aider à lui écrire. Que veux-tu savoir ?",
  suggestions: suggestionsAccueil
}

function defilerEnBas() {
  nextTick(() => liste.value?.scrollTo({ top: liste.value.scrollHeight, behavior: 'smooth' }))
}

function ajouter(auteur, texte) {
  messages.value.push({ id: ++identifiant, auteur, texte })
  defilerEnBas()
}

/** Mina « écrit » un peu avant de répondre, puis lit sa réponse à voix haute si la voix est activée. */
function minaRepond(reponse) {
  ecrit.value = true
  etatRobot.parle = true
  suggestions.value = []
  defilerEnBas()
  const delai = Math.min(1300, 450 + reponse.texte.length * 6)
  setTimeout(() => {
    ecrit.value = false
    ajouter('mina', reponse.texte)
    suggestions.value = reponse.suggestions ?? []
    if (voixActive.value) {
      parler(reponse.texte, { fin: () => (etatRobot.parle = false) })
    } else {
      setTimeout(() => (etatRobot.parle = false), 600)
    }
    executerAction(reponse)
  }, delai)
}

function executerAction(reponse) {
  const action = reponse.action
  if (!action) return
  if (action.startsWith('aller:')) {
    const cible = document.getElementById(action.slice(6))
    if (cible) {
      // Sur téléphone, la fenêtre cache la page : on la ferme pour montrer la section.
      if (matchMedia('(max-width: 640px)').matches) setTimeout(fermer, 900)
      setTimeout(() => cible.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400)
    }
  } else if (action === 'cv') {
    const a = document.createElement('a')
    a.href = contact.cv
    a.download = ''
    document.body.appendChild(a)
    a.click()
    a.remove()
  } else if (action === 'flux-contact') {
    const debut = demarrer()
    flux = debut.etat
    setTimeout(() => minaRepond(debut.reponse), 300)
  } else if (action === 'mailto') {
    window.location.href = reponse.lien
  }
}

function envoyer(texte = saisie.value) {
  const t = String(texte).trim()
  if (!t || ecrit.value) return
  saisie.value = ''
  ajouter('visiteur', t)
  if (enCours(flux)) {
    const r = avancer(flux, t)
    flux = r.etat
    minaRepond(r.reponse)
  } else {
    minaRepond(repondre(t))
  }
}

function ouvrir() {
  etatRobot.ouvert = true
}

function fermer() {
  etatRobot.ouvert = false
  taire()
  etatRobot.parle = false
}

function basculerVoix() {
  voixActive.value = !voixActive.value
  if (!voixActive.value) {
    taire()
    etatRobot.parle = false
  } else {
    const dernier = [...messages.value].reverse().find((m) => m.auteur === 'mina')
    if (dernier) {
      etatRobot.parle = true
      parler(dernier.texte, { fin: () => (etatRobot.parle = false) })
    }
  }
}

function surTouche(e) {
  if (e.key === 'Escape' && etatRobot.ouvert) fermer()
}

watch(
  () => etatRobot.ouvert,
  (ouvert) => {
    invitation.value = false
    if (!ouvert) return
    faireCoucou()
    if (messages.value.length === 0) minaRepond(accueil)
    nextTick(() => {
      // Sur ordinateur, on place le curseur dans le champ ; sur téléphone, on évite d'ouvrir le clavier.
      if (matchMedia('(pointer: fine)').matches) champ.value?.focus()
    })
  }
)

onMounted(() => {
  peutParler.value = voixDisponible()
  if (peutParler.value) window.speechSynthesis.getVoices() // précharge la liste des voix
  minuteurInvitation = setTimeout(() => {
    if (!etatRobot.ouvert) invitation.value = true
    // Le message disparaît tout seul pour ne pas cacher la page trop longtemps.
    minuteurInvitation = setTimeout(() => (invitation.value = false), 9000)
  }, 5000)
  addEventListener('keydown', surTouche)
})

onBeforeUnmount(() => {
  clearTimeout(minuteurInvitation)
  removeEventListener('keydown', surTouche)
  taire()
})
</script>

<template>
  <div class="assistant">
    <Transition name="bulle">
      <div v-if="invitation && !etatRobot.ouvert" class="invitation-boite">
        <button class="invitation" type="button" @click="ouvrir">Bienvenue ! Une question sur Aminata ? 😊</button>
        <button class="fermer-invitation" type="button" aria-label="Masquer le message" @click="invitation = false">×</button>
      </div>
    </Transition>

    <button
      v-show="!etatRobot.ouvert"
      class="lanceur"
      type="button"
      aria-label="Discuter avec Mina, le robot assistant d'Aminata"
      @click="ouvrir"
    >
      <AvatarMina :taille="62" :parle="etatRobot.parle" />
      <span class="point-vert" aria-hidden="true"></span>
    </button>

    <Transition name="panneau">
      <section v-if="etatRobot.ouvert" class="panneau" role="dialog" aria-label="Discussion avec Mina">
        <header class="entete">
          <AvatarMina :taille="52" :parle="etatRobot.parle" />
          <div class="qui">
            <strong>Mina</strong>
            <small><i aria-hidden="true"></i>Le robot d'Aminata · en ligne</small>
          </div>
          <button
            v-if="peutParler"
            class="icone"
            type="button"
            :aria-pressed="voixActive"
            :title="voixActive ? 'Couper la voix' : 'Activer la voix'"
            @click="basculerVoix"
          >
            <span aria-hidden="true">{{ voixActive ? '🔊' : '🔈' }}</span>
            <span class="visuellement-cache">{{ voixActive ? 'Couper la voix de Mina' : 'Activer la voix de Mina' }}</span>
          </button>
          <button class="icone" type="button" aria-label="Fermer la discussion" @click="fermer">×</button>
        </header>

        <ol ref="liste" class="messages" aria-live="polite">
          <li v-for="m in messages" :key="m.id" :class="['message', m.auteur]">{{ m.texte }}</li>
          <li v-if="ecrit" class="message mina ecrit" aria-label="Mina écrit">
            <i></i><i></i><i></i>
          </li>
        </ol>

        <div v-if="suggestions.length" class="suggestions">
          <button v-for="s in suggestions" :key="s" type="button" @click="envoyer(s)">{{ s }}</button>
        </div>

        <form class="saisie" @submit.prevent="envoyer()">
          <label class="visuellement-cache" for="question-mina">Ta question pour Mina</label>
          <input
            id="question-mina"
            ref="champ"
            v-model="saisie"
            type="text"
            autocomplete="off"
            maxlength="500"
            placeholder="Pose ta question..."
          />
          <button class="envoyer" type="submit" :disabled="!saisie.trim() || ecrit" aria-label="Envoyer">➤</button>
        </form>
      </section>
    </Transition>
  </div>
</template>

<style scoped>
.assistant {
  position: fixed;
  right: max(16px, env(safe-area-inset-right));
  bottom: max(16px, env(safe-area-inset-bottom));
  z-index: 80;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}
.lanceur {
  position: relative;
  display: grid;
  place-items: center;
  width: 80px;
  height: 80px;
  border-radius: 26px;
  border: 2.5px solid var(--brun);
  background: var(--rouge);
  box-shadow: var(--ombre-petite);
  cursor: pointer;
  animation: flotte 3.5s ease-in-out infinite;
  transition: transform 0.2s;
}
.lanceur:hover {
  transform: rotate(-6deg) scale(1.06);
}
@keyframes flotte {
  50% {
    translate: 0 -6px;
  }
}
.point-vert {
  position: absolute;
  top: -5px;
  right: -5px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #2fbf71;
  border: 2.5px solid var(--brun);
}
.invitation-boite {
  position: relative;
}
.invitation {
  max-width: 240px;
  padding: 12px 34px 12px 16px;
  border: 2.5px solid var(--brun);
  border-radius: 20px 20px 6px 20px;
  background: var(--papier);
  color: var(--brun);
  font: 600 15px/1.4 var(--corps);
  text-align: left;
  box-shadow: var(--ombre-petite);
  cursor: pointer;
}
.fermer-invitation {
  position: absolute;
  top: 4px;
  right: 6px;
  width: 28px;
  height: 28px;
  border: 0;
  background: none;
  font-size: 20px;
  color: var(--texte-doux);
  cursor: pointer;
}
.panneau {
  width: min(400px, calc(100vw - 32px));
  height: min(600px, calc(100svh - 110px));
  display: flex;
  flex-direction: column;
  border: 2.5px solid var(--brun);
  border-radius: 26px;
  background: var(--papier);
  box-shadow: var(--ombre);
  overflow: hidden;
  transform-origin: bottom right;
}
.entete {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 14px 14px 16px;
  background: var(--rouge);
  color: var(--papier);
  border-bottom: 2.5px solid var(--brun);
}
.qui {
  display: grid;
  margin-right: auto;
  line-height: 1.25;
}
.qui strong {
  font-family: var(--titre);
  font-size: 22px;
}
.qui small {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  opacity: 0.95;
}
.qui small i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #7dffb0;
}
.icone {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 2px solid var(--brun);
  background: var(--papier);
  color: var(--brun);
  font-size: 20px;
  cursor: pointer;
}
.icone[aria-pressed='true'] {
  background: var(--abricot);
}
.messages {
  flex: 1;
  overflow-y: auto;
  list-style: none;
  margin: 0;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overscroll-behavior: contain;
  background:
    radial-gradient(circle at 1px 1px, rgba(43, 20, 14, 0.09) 1px, transparent 0) 0 0 / 18px 18px,
    var(--creme);
}
.message {
  max-width: 85%;
  padding: 10px 14px;
  border: 2px solid var(--brun);
  border-radius: 18px;
  font-size: 15px;
  line-height: 1.45;
  white-space: pre-line;
  animation: entre 0.35s cubic-bezier(0.2, 1.4, 0.4, 1) both;
}
@keyframes entre {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.95);
  }
}
.message.mina {
  align-self: flex-start;
  background: var(--papier);
  border-bottom-left-radius: 4px;
}
.message.visiteur {
  align-self: flex-end;
  background: var(--abricot);
  border-bottom-right-radius: 4px;
}
.ecrit {
  display: flex;
  gap: 5px;
  padding: 14px 16px;
}
.ecrit i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--rouge);
  animation: rebond 1s infinite;
}
.ecrit i:nth-child(2) {
  animation-delay: 0.15s;
}
.ecrit i:nth-child(3) {
  animation-delay: 0.3s;
}
@keyframes rebond {
  30% {
    transform: translateY(-6px);
  }
}
.suggestions {
  display: flex;
  gap: 8px;
  padding: 10px 14px 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.suggestions button {
  flex: none;
  padding: 7px 13px;
  border: 2px solid var(--brun);
  border-radius: 999px;
  background: var(--papier);
  color: var(--brun);
  font: 600 14px var(--corps);
  cursor: pointer;
  transition: background 0.2s;
}
.suggestions button:hover {
  background: var(--abricot);
}
.saisie {
  display: flex;
  gap: 8px;
  padding: 12px 14px 14px;
}
.saisie input {
  flex: 1;
  min-width: 0;
  padding: 12px 16px;
  border: 2px solid var(--brun);
  border-radius: 999px;
  background: var(--creme);
  color: var(--brun);
  font: 500 16px var(--corps);
}
.saisie input:focus {
  outline: none;
  border-color: var(--orange);
  box-shadow: 0 0 0 3px rgba(255, 122, 26, 0.3);
}
.envoyer {
  width: 48px;
  height: 48px;
  flex: none;
  border-radius: 50%;
  border: 2px solid var(--brun);
  background: var(--rouge);
  color: var(--papier);
  font-size: 18px;
  cursor: pointer;
}
.envoyer:disabled {
  opacity: 0.45;
  cursor: default;
}
.panneau-enter-active,
.panneau-leave-active,
.bulle-enter-active,
.bulle-leave-active {
  transition: opacity 0.3s, transform 0.4s cubic-bezier(0.2, 1.4, 0.4, 1);
}
.panneau-enter-from,
.panneau-leave-to,
.bulle-enter-from,
.bulle-leave-to {
  opacity: 0;
  transform: scale(0.6) translateY(30px);
}

@media (max-width: 640px) {
  .assistant:has(.panneau) {
    inset: 0;
  }
  .panneau {
    width: 100%;
    height: 100%;
    border-radius: 0;
    border: 0;
    box-shadow: none;
  }
  .entete {
    padding-top: max(14px, env(safe-area-inset-top));
  }
  .saisie {
    padding-bottom: max(14px, env(safe-area-inset-bottom));
  }
  .lanceur {
    width: 70px;
    height: 70px;
  }
}
</style>
