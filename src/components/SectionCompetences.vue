<script setup>
import { competences } from '../data/profil.js'
import SphereCompetences from './SphereCompetences.vue'
</script>

<template>
  <section id="competences" class="section competences">
    <div class="conteneur">
      <p class="surtitre" v-apparition><b>02</b>Compétences</p>
      <h2 class="titre-section" v-apparition>Ma boîte à <em>outils</em>.</h2>
      <p class="intro" v-apparition>Les langages et outils que j'ai pratiqués en projet, du pixel jusqu'à la base de données.</p>

      <div class="grille">
        <div v-apparition><SphereCompetences /></div>
        <div class="familles">
          <article
            v-for="(c, i) in competences"
            :key="c.id"
            :class="['famille', 'carte', c.couleur]"
            v-apparition="{ delai: 0.08 * i, rot: i % 2 ? 2 : -2 }"
            v-inclinaison="6"
          >
            <h3>{{ c.titre }}</h3>
            <p>{{ c.description }}</p>
            <ul class="puces">
              <li v-for="o in c.outils" :key="o">{{ o }}</li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.competences {
  background:
    radial-gradient(40% 40% at 100% 20%, rgba(255, 122, 26, 0.18), transparent 70%),
    var(--creme-2);
  border-block: 2.5px solid var(--brun);
}
.grille {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(30px, 5vw, 70px);
  align-items: center;
}
.familles {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}
.famille {
  padding: 22px;
}
.famille h3 {
  font-size: 22px;
  margin-bottom: 6px;
}
.famille p {
  font-size: 14.5px;
  color: var(--texte-doux);
  margin: 0 0 14px;
}
.famille.rouge {
  border-top: 12px solid var(--rouge);
}
.famille.orange {
  border-top: 12px solid var(--orange);
}
.famille.abricot {
  border-top: 12px solid var(--abricot);
}
.famille.brun {
  border-top: 12px solid var(--brun);
}
@media (max-width: 1000px) {
  .grille {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 600px) {
  .familles {
    grid-template-columns: 1fr;
  }
}
</style>
