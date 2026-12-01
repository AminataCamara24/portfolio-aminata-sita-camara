<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { parcours, identite } from '../data/profil.js'

const frise = ref(null)
const avance = ref(0)
const rugit = ref(false)

// La ligne de la frise se dessine au fil du défilement.
function surDefilement() {
  const el = frise.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const p = (innerHeight * 0.7 - r.top) / r.height
  avance.value = Math.max(0, Math.min(1, p))
}

function rugir() {
  rugit.value = false
  requestAnimationFrame(() => (rugit.value = true))
}

onMounted(() => {
  addEventListener('scroll', surDefilement, { passive: true })
  surDefilement()
})
onBeforeUnmount(() => removeEventListener('scroll', surDefilement))
</script>

<template>
  <section id="parcours" class="section parcours">
    <div class="conteneur">
      <p class="surtitre" v-apparition><b>04</b>Parcours</p>
      <h2 class="titre-section" v-apparition>De Conakry à <em>Arles</em>.</h2>

      <div class="grille">
        <ol ref="frise" class="frise" :style="{ '--avance': avance }">
          <li v-for="(e, i) in parcours" :key="e.titre" v-apparition="{ delai: i * 0.1 }">
            <span class="point" aria-hidden="true"></span>
            <p class="periode mono">{{ e.periode }}</p>
            <h3>{{ e.titre }}</h3>
            <p class="lieu">{{ e.lieu }}</p>
            <p>{{ e.detail }}</p>
          </li>
        </ol>

        <div class="cote">
          <div class="bloc carte" v-apparition>
            <h4 class="mono">Savoir-être</h4>
            <ul class="puces">
              <li v-for="q in identite.qualites" :key="q">{{ q }}</li>
            </ul>
          </div>
          <div class="bloc carte" v-apparition="{ delai: 0.1 }">
            <h4 class="mono">Langues</h4>
            <ul class="langues">
              <li v-for="l in identite.langues" :key="l.nom">
                <span>{{ l.nom }}</span><small>{{ l.niveau }}</small>
                <i :style="{ '--v': l.valeur + '%' }"></i>
              </li>
            </ul>
          </div>
          <div class="bloc carte lionne" v-apparition="{ delai: 0.2 }">
            <h4 class="mono">En dehors du code</h4>
            <ul class="puces">
              <li v-for="c in identite.interets" :key="c">{{ c }}</li>
            </ul>
            <button class="totem" type="button" :class="{ rugit }" @click="rugir">
              <span aria-hidden="true">🦁</span> Mon totem : {{ identite.totem }}
              <small>(clique !)</small>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.parcours {
  background:
    radial-gradient(45% 35% at 0% 30%, rgba(255, 179, 71, 0.35), transparent 70%),
    var(--creme);
}
.grille {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: clamp(40px, 6vw, 90px);
  margin-top: 30px;
}
.frise {
  position: relative;
  list-style: none;
  margin: 0;
  padding: 0 0 0 52px;
  display: grid;
  gap: 44px;
}
.frise::before,
.frise::after {
  content: '';
  position: absolute;
  left: 14px;
  top: 6px;
  bottom: 6px;
  width: 6px;
  border-radius: 6px;
  background: rgba(43, 20, 14, 0.15);
}
.frise::after {
  background: linear-gradient(var(--rouge), var(--orange), var(--abricot));
  transform-origin: top;
  transform: scaleY(var(--avance));
}
.frise li {
  position: relative;
}
.point {
  position: absolute;
  left: -48px;
  top: 2px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 3px solid var(--brun);
  background: var(--abricot);
  box-shadow: 3px 3px 0 var(--brun);
  z-index: 1;
}
.frise li:first-child .point {
  background: var(--rouge);
}
.periode {
  margin: 0 0 4px;
  font-size: 13px;
  font-weight: 700;
  color: var(--rouge-fonce);
}
.frise h3 {
  font-size: clamp(26px, 3vw, 34px);
}
.lieu {
  font-weight: 700;
  margin: 4px 0 6px;
}
.frise p:last-child {
  margin: 0;
  color: var(--texte-doux);
}
.cote {
  display: grid;
  gap: 18px;
  align-content: start;
}
.bloc {
  padding: 22px;
}
.bloc h4 {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--rouge-fonce);
  margin-bottom: 14px;
}
.langues {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 14px;
}
.langues li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px;
  font-weight: 700;
}
.langues small {
  font-family: var(--mono);
  font-weight: 500;
  color: var(--texte-doux);
}
.langues i {
  grid-column: 1 / -1;
  height: 12px;
  border-radius: 99px;
  border: 2px solid var(--brun);
  background: linear-gradient(90deg, var(--rouge), var(--orange)) 0 / var(--v) 100% no-repeat, var(--papier);
}
.lionne {
  background: var(--abricot);
}
.totem {
  margin-top: 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 2px solid var(--brun);
  border-radius: 999px;
  background: var(--papier);
  font: 700 15px var(--corps);
  color: var(--brun);
  cursor: pointer;
  box-shadow: 3px 3px 0 var(--brun);
}
.totem small {
  font-weight: 500;
  color: var(--texte-doux);
}
.totem span {
  display: inline-block;
  font-size: 22px;
}
.totem.rugit span {
  animation: rugit 0.8s cubic-bezier(0.2, 1.8, 0.4, 1);
}
@keyframes rugit {
  40% {
    transform: scale(2.2) rotate(-12deg);
  }
}
@media (max-width: 900px) {
  .grille {
    grid-template-columns: 1fr;
  }
}
</style>
