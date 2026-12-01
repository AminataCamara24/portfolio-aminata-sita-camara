<script setup>
import { stage, contact } from '../data/profil.js'
import { ouvrirDiscussion } from '../assistant/etatRobot.js'
</script>

<template>
  <section id="stage" class="stage">
    <div class="conteneur">
      <div class="panneau" v-apparition>
        <p class="surtitre"><b>05</b>Je recherche un stage</p>
        <h2>
          <span class="petit">À partir de</span>
          <span class="grand">février 2027</span>
          <span class="petit">pour {{ stage.duree }}.</span>
        </h2>
        <p class="texte">{{ stage.resume }} {{ stage.alternance }}</p>
        <div class="actions">
          <a class="bouton orange" href="#contact">Proposer un stage →</a>
          <a class="bouton clair" :href="contact.cv" download>Télécharger mon CV</a>
          <button class="bouton clair" type="button" @click="ouvrirDiscussion">Demander à Mina 🤖</button>
        </div>
        <span class="etoile e1" aria-hidden="true">✸</span>
        <span class="etoile e2" aria-hidden="true">✸</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stage {
  padding-block: clamp(40px, 8vw, 100px);
}
.panneau {
  position: relative;
  overflow: hidden;
  padding: clamp(32px, 6vw, 80px);
  border: 3px solid var(--brun);
  border-radius: 36px;
  box-shadow: 10px 10px 0 var(--brun);
  color: var(--papier);
  background:
    radial-gradient(60% 80% at 100% 0%, var(--orange), transparent 70%),
    radial-gradient(50% 70% at 0% 100%, var(--rouge-fonce), transparent 70%),
    var(--rouge);
}
.surtitre {
  color: var(--papier);
}
h2 {
  display: grid;
  margin-bottom: 24px;
}
.petit {
  font-size: clamp(24px, 3vw, 38px);
  font-weight: 700;
}
.grand {
  font-size: clamp(56px, 12vw, 160px);
  font-weight: 800;
  line-height: 0.92;
  color: var(--abricot);
  -webkit-text-stroke: 3px var(--brun);
  paint-order: stroke fill;
  text-shadow: 6px 6px 0 var(--brun);
}
.texte {
  max-width: 60ch;
  font-size: 18px;
  margin: 0 0 28px;
}
.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  position: relative;
  z-index: 1;
}
.etoile {
  position: absolute;
  color: var(--abricot);
  font-size: 90px;
  line-height: 1;
  animation: tourne 12s linear infinite;
}
.e1 {
  right: 6%;
  top: 8%;
}
.e2 {
  right: 22%;
  bottom: 6%;
  font-size: 46px;
  color: var(--papier);
  animation-direction: reverse;
}
@keyframes tourne {
  to {
    rotate: 360deg;
  }
}
</style>
