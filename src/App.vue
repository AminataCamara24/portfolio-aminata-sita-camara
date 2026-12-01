<script setup>
import BarreNavigation from './components/BarreNavigation.vue'
import SectionAccueil from './components/SectionAccueil.vue'
import BandeDefilante from './components/BandeDefilante.vue'
import SectionProfil from './components/SectionProfil.vue'
import SectionCompetences from './components/SectionCompetences.vue'
import SectionProjets from './components/SectionProjets.vue'
import SectionParcours from './components/SectionParcours.vue'
import SectionStage from './components/SectionStage.vue'
import SectionContact from './components/SectionContact.vue'
import AssistantMina from './components/AssistantMina.vue'
import CurseurLumineux from './components/CurseurLumineux.vue'
</script>

<template>
  <a class="lien-evitement" href="#contenu">Aller au contenu</a>
  <BarreNavigation />
  <main id="contenu">
    <SectionAccueil />
    <BandeDefilante />
    <SectionProfil />
    <SectionCompetences />
    <SectionProjets />
    <SectionParcours />
    <SectionStage />
    <SectionContact />
  </main>
  <footer class="pied">
    <div class="conteneur">
      <span>© 2026 Aminata Sita Camara</span>
      <span>Codé avec Vue 3, Three.js et beaucoup de curiosité</span>
    </div>
  </footer>
  <AssistantMina />
  <CurseurLumineux />
  <div class="grain" aria-hidden="true"></div>
</template>

<style>
.lien-evitement {
  position: absolute;
  left: 12px;
  top: -60px;
  z-index: 300;
  background: var(--brun);
  color: var(--papier);
  padding: 10px 16px;
  border-radius: 10px;
}
.lien-evitement:focus {
  top: 12px;
}
.pied {
  background: var(--brun);
  color: var(--creme-2);
  font-family: var(--mono);
  font-size: 13px;
  padding-block: 30px calc(30px + env(safe-area-inset-bottom));
}
.pied .conteneur {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
