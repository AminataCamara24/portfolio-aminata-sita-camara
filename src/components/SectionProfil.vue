<script setup>
import { identite, presentation, chiffres } from '../data/profil.js'
import CompteurAnime from './CompteurAnime.vue'
import { fichier } from '../lib/chemin.js'

const fiches = [
  { cle: 'Formation', val: 'BUT Informatique, 2e année' },
  { cle: 'École', val: "IUT d'Aix-Marseille, Arles" },
  { cle: 'Ville', val: identite.ville },
  { cle: 'Mobilité', val: 'Permis B, véhiculée' },
  { cle: 'Langues', val: identite.langues.map((l) => `${l.nom} ${l.niveau.toLowerCase()}`).join(', ') }
]
</script>

<template>
  <section id="profil" class="section profil">
    <div class="conteneur grille">
      <div class="colonne-photo" v-apparition>
        <figure class="cadre carte" v-inclinaison="10">
          <img :src="fichier('images/photo.jpg')" width="282" height="432" alt="Portrait d'Aminata Sita Camara" loading="lazy" />
          <figcaption class="mono">aminata.jpg</figcaption>
          <span class="badge b1">🦁 Totem : {{ identite.totem }}</span>
          <span class="badge b2">Conakry → Nîmes</span>
        </figure>
      </div>

      <div class="colonne-texte">
        <p class="surtitre" v-apparition><b>01</b>Profil</p>
        <h2 class="titre-section" v-apparition>Curieuse, rigoureuse et <em>colorée</em>.</h2>
        <p v-for="(p, i) in presentation" :key="i" class="paragraphe" v-apparition="{ delai: 0.1 * i }">{{ p }}</p>

        <ul class="chiffres">
          <li v-for="(c, i) in chiffres" :key="c.libelle" class="carte" v-apparition="{ delai: 0.1 * i, rot: i % 2 ? 3 : -3 }">
            <strong><CompteurAnime :valeur="c.valeur" />{{ c.suffixe }}</strong>
            <span class="libelle">{{ c.libelle }}</span>
          </li>
        </ul>

        <dl class="fiches" v-apparition>
          <div v-for="f in fiches" :key="f.cle">
            <dt class="mono">{{ f.cle }}</dt>
            <dd>{{ f.val }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grille {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: clamp(40px, 6vw, 90px);
  align-items: start;
}
.colonne-photo {
  position: sticky;
  top: 110px;
}
.cadre {
  position: relative;
  margin: 0;
  padding: 14px 14px 46px;
  background: var(--papier);
  rotate: -3deg;
}
.cadre img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 12px;
  border: 2px solid var(--brun);
  filter: saturate(1.08) contrast(1.03);
}
.cadre figcaption {
  position: absolute;
  bottom: 14px;
  left: 18px;
  font-size: 13px;
  color: var(--texte-doux);
}
.badge {
  position: absolute;
  padding: 8px 14px;
  border: 2px solid var(--brun);
  border-radius: 999px;
  font-weight: 700;
  font-size: 14px;
  box-shadow: 3px 3px 0 var(--brun);
  white-space: nowrap;
  transform: translateZ(40px);
}
.b1 {
  top: 24px;
  right: -26px;
  background: var(--abricot);
  rotate: 7deg;
}
.b2 {
  bottom: 70px;
  left: -26px;
  background: var(--rouge);
  color: var(--papier);
  rotate: -5deg;
}
.paragraphe {
  margin: 0 0 16px;
  font-size: 18px;
  max-width: 60ch;
}
.chiffres {
  list-style: none;
  padding: 0;
  margin: 40px 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.chiffres li {
  padding: 20px;
  display: grid;
  gap: 4px;
}
.chiffres li:nth-child(1) {
  background: var(--rouge);
  color: var(--papier);
}
.chiffres li:nth-child(2) {
  background: var(--abricot);
}
.chiffres strong {
  font-family: var(--titre);
  font-size: clamp(38px, 4.5vw, 56px);
  line-height: 1;
}
.chiffres .libelle {
  font-size: 14px;
  font-weight: 500;
}
.fiches {
  margin: 0;
  display: grid;
  border: 2.5px solid var(--brun);
  border-radius: var(--rayon);
  overflow: hidden;
  background: var(--papier);
}
.fiches div {
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 12px;
  padding: 13px 20px;
}
.fiches div + div {
  border-top: 1.5px dashed rgba(43, 20, 14, 0.35);
}
.fiches dt {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--rouge-fonce);
  font-weight: 700;
  padding-top: 3px;
}
.fiches dd {
  margin: 0;
  font-weight: 500;
}
@media (max-width: 900px) {
  .grille {
    grid-template-columns: 1fr;
  }
  .colonne-photo {
    position: relative;
    top: 0;
    max-width: 320px;
    margin-inline: auto;
  }
  .b1 {
    right: -10px;
  }
  .b2 {
    left: -10px;
  }
}
@media (max-width: 560px) {
  .chiffres {
    grid-template-columns: 1fr;
  }
  .fiches div {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}
</style>
