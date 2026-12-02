<script setup>
import { projetsPhares, autresProjets, autresTravaux } from '../data/profil.js'
import MiniArchiSim from './MiniArchiSim.vue'
import { fichier } from '../lib/chemin.js'

const couleursCartes = ['rouge', 'abricot', 'papier', 'orange']
</script>

<template>
  <section id="projets" class="section projets">
    <div class="conteneur">
      <p class="surtitre" v-apparition><b>03</b>Projets</p>
      <h2 class="titre-section" v-apparition>Ce que j'ai <em>construit</em>.</h2>
      <p class="intro" v-apparition>Trois projets phares à tester directement ici, puis tout le reste de mon parcours.</p>

      <article
        v-for="(p, i) in projetsPhares"
        :id="`projet-${p.id}`"
        :key="p.id"
        :class="['phare', { inverse: i % 2 === 1 }]"
      >
        <div class="infos" v-apparition>
          <p class="etiquette mono">{{ p.etiquette }}</p>
          <h3>{{ p.titre }}</h3>
          <p class="accroche-projet">{{ p.accroche }}</p>
          <p>{{ p.description }}</p>
          <ul class="points">
            <li v-for="pt in p.points" :key="pt">{{ pt }}</li>
          </ul>
          <ul class="puces">
            <li v-for="t in p.techno" :key="t">{{ t }}</li>
          </ul>
          <div class="liens">
            <a v-if="p.demo" class="bouton" :href="p.demo" target="_blank" rel="noopener">Voir la démo ↗</a>
            <a v-if="p.code" class="bouton clair" :href="p.code" target="_blank" rel="noopener">Le code sur GitHub ↗</a>
          </div>
        </div>

        <div class="visuel" v-apparition="{ delai: 0.15 }">
          <div v-if="p.id === 'sav-ia'" class="navigateur carte" v-inclinaison="8">
            <div class="barre-nav mono"><span class="pastilles"><i></i><i></i><i></i></span>assistant-sav-ia</div>
            <img :src="fichier(p.image)" width="1200" height="794" alt="Capture de l'Assistant SAV IA : boîte de réception triée et analyse d'un message urgent" loading="lazy" />
            <span class="flottant f1">🔴 Urgent</span>
            <span class="flottant f2">Remboursement · 82 %</span>
            <span class="flottant f3">✓ 44 tests</span>
          </div>

          <MiniArchiSim v-else-if="p.id === 'archisim'" />

          <a v-else-if="p.id === 'hypoxia'" class="hypoxia carte" :href="p.demo" target="_blank" rel="noopener" v-inclinaison="10" aria-label="Ouvrir Hypoxia dans un nouvel onglet">
            <span class="orbe" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="onde" aria-hidden="true" v-for="n in 3" :key="n" :style="{ '--n': n }"></span>
            <strong>Hypoxia</strong>
            <small class="mono">Explorer en 3D ↗</small>
          </a>
        </div>
      </article>

      <h3 class="sous-titre" v-apparition>Et aussi...</h3>
      <ul class="grille-projets">
        <li
          v-for="(p, i) in autresProjets"
          :key="p.titre"
          :class="['mini', 'carte', couleursCartes[i % couleursCartes.length]]"
          v-apparition="{ delai: (i % 4) * 0.07, rot: (i % 3) - 1 }"
          v-inclinaison="10"
        >
          <span class="icone" aria-hidden="true">{{ p.icone }}</span>
          <small class="mono">{{ p.type }}</small>
          <h4>{{ p.titre }}</h4>
          <p>{{ p.description }}</p>
          <p class="technos mono">{{ p.techno.join(' · ') }}</p>
        </li>
      </ul>

      <details class="travaux carte" v-apparition>
        <summary>
          <span>Gestion de projet et autres travaux</span>
          <span class="plus" aria-hidden="true">+</span>
        </summary>
        <dl>
          <div v-for="t in autresTravaux" :key="t.sujet">
            <dt class="mono">{{ t.domaine }}</dt>
            <dd><b>{{ t.sujet }}</b> {{ t.detail }}</dd>
          </div>
        </dl>
      </details>
    </div>
  </section>
</template>

<style scoped>
.phare {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: clamp(30px, 5vw, 70px);
  align-items: center;
  padding-block: clamp(40px, 6vw, 70px);
  scroll-margin-top: 80px;
}
.phare + .phare {
  border-top: 2.5px dashed rgba(43, 20, 14, 0.25);
}
.phare.inverse .infos {
  order: 2;
}
.etiquette {
  display: inline-block;
  margin: 0 0 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--brun);
  color: var(--abricot);
  font-size: 12px;
  font-weight: 700;
}
.infos h3 {
  font-size: clamp(40px, 5.5vw, 68px);
  font-weight: 800;
  margin-bottom: 10px;
}
.accroche-projet {
  font-family: var(--titre);
  font-size: 22px;
  font-weight: 700;
  color: var(--rouge-fonce);
  margin: 0 0 10px;
}
.points {
  margin: 0 0 18px;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}
.points li {
  position: relative;
  padding-left: 28px;
  font-size: 15.5px;
}
.points li::before {
  content: '✸';
  position: absolute;
  left: 0;
  color: var(--orange);
}
.liens {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 24px;
}
.visuel {
  position: relative;
}
.navigateur {
  position: relative;
  overflow: visible;
  padding: 0;
}
.barre-nav {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-bottom: 2.5px solid var(--brun);
  font-size: 12px;
  background: var(--creme-2);
  border-radius: 19px 19px 0 0;
}
.pastilles {
  display: flex;
  gap: 6px;
}
.pastilles i {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid var(--brun);
  background: var(--rouge);
}
.pastilles i:nth-child(2) {
  background: var(--orange);
}
.pastilles i:nth-child(3) {
  background: var(--abricot);
}
.navigateur img {
  border-radius: 0 0 19px 19px;
  width: 100%;
  height: auto;
}
.flottant {
  position: absolute;
  padding: 8px 14px;
  border: 2px solid var(--brun);
  border-radius: 999px;
  background: var(--papier);
  font-weight: 700;
  font-size: 14px;
  box-shadow: 3px 3px 0 var(--brun);
  white-space: nowrap;
  transform: translateZ(50px);
  animation: flotte 5s ease-in-out infinite;
}
.f1 {
  top: 22%;
  left: -18px;
}
.f2 {
  bottom: 18%;
  right: -16px;
  background: var(--abricot);
  animation-delay: -1.5s;
}
.f3 {
  bottom: -18px;
  left: 18%;
  background: var(--rouge);
  color: var(--papier);
  animation-delay: -3s;
}
@keyframes flotte {
  50% {
    translate: 0 -10px;
  }
}
.hypoxia {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  text-decoration: none;
  color: var(--creme);
  background: radial-gradient(circle at 50% 60%, #6b1d14, var(--brun) 70%);
}
.orbe {
  position: absolute;
  width: 46%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, var(--abricot), var(--orange) 40%, var(--rouge) 75%, #5a120c);
  box-shadow: 0 0 80px rgba(255, 122, 26, 0.6);
  animation: tourne 18s linear infinite;
}
.orbe i {
  position: absolute;
  inset: -14%;
  border: 2px solid rgba(255, 179, 71, 0.6);
  border-radius: 50%;
  transform: rotateX(70deg) rotateY(var(--a, 0deg));
}
.orbe i:nth-child(2) {
  --a: 60deg;
  inset: -24%;
  border-color: rgba(230, 59, 46, 0.6);
}
.orbe i:nth-child(3) {
  --a: 120deg;
  inset: -34%;
  border-color: rgba(255, 241, 220, 0.35);
}
@keyframes tourne {
  to {
    rotate: 360deg;
  }
}
.onde {
  position: absolute;
  width: 46%;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 2px solid var(--orange);
  animation: onde 3.6s ease-out infinite;
  animation-delay: calc(var(--n) * -1.2s);
}
@keyframes onde {
  to {
    scale: 2.6;
    opacity: 0;
  }
}
.hypoxia strong {
  position: relative;
  font-family: var(--titre);
  font-size: clamp(40px, 6vw, 72px);
  font-weight: 800;
  text-shadow: 4px 4px 0 var(--brun);
}
.hypoxia small {
  position: absolute;
  bottom: 18px;
  font-size: 13px;
  color: var(--abricot);
}
.sous-titre {
  font-size: clamp(32px, 4vw, 48px);
  margin: 60px 0 28px;
}
.grille-projets {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.mini {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mini.rouge {
  background: var(--rouge);
  color: var(--papier);
}
.mini.abricot {
  background: var(--abricot);
}
.mini.orange {
  background: var(--orange);
}
.icone {
  font-size: 34px;
  line-height: 1;
  margin-bottom: 6px;
  transform: translateZ(30px);
}
.mini small {
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  opacity: 0.8;
}
.mini h4 {
  font-size: 21px;
}
.mini p {
  margin: 0;
  font-size: 14.5px;
}
.mini .technos {
  margin-top: auto;
  padding-top: 10px;
  font-size: 12px;
  opacity: 0.85;
}
.travaux {
  margin-top: 40px;
  padding: 0;
}
.travaux summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  cursor: pointer;
  font-family: var(--titre);
  font-size: 22px;
  font-weight: 700;
  list-style: none;
}
.travaux summary::-webkit-details-marker {
  display: none;
}
.plus {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--rouge);
  color: var(--papier);
  border: 2px solid var(--brun);
  transition: rotate 0.3s;
}
.travaux[open] .plus {
  rotate: 45deg;
}
.travaux dl {
  margin: 0;
  padding: 0 24px 20px;
  display: grid;
  gap: 10px;
}
.travaux dl div {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 12px;
  padding-top: 10px;
  border-top: 1.5px dashed rgba(43, 20, 14, 0.25);
}
.travaux dt {
  font-size: 12px;
  font-weight: 700;
  color: var(--rouge-fonce);
  padding-top: 3px;
}
.travaux dd {
  margin: 0;
  font-size: 15px;
}
@media (max-width: 1000px) {
  .grille-projets {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 900px) {
  .phare {
    grid-template-columns: 1fr;
  }
  .phare.inverse .infos {
    order: 0;
  }
  .f1 {
    left: -6px;
  }
  .f2 {
    right: -6px;
  }
}
@media (max-width: 520px) {
  .grille-projets {
    grid-template-columns: 1fr;
  }
  .travaux dl div {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}
</style>
