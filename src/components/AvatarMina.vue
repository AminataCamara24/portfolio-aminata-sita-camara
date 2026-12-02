<script setup>
// Version 2D du robot Mina (pour la bulle de discussion) : casque rouge, écran avec le visage d'Aminata.
import { fichier } from '../lib/chemin.js'

defineProps({ taille: { type: Number, default: 64 }, parle: { type: Boolean, default: false } })
</script>

<template>
  <span class="avatar" :class="{ parle }" :style="{ '--t': taille + 'px' }" aria-hidden="true">
    <span class="antenne"><i></i></span>
    <span class="oreille g"></span>
    <span class="oreille d"></span>
    <span class="casque">
      <span class="ecran"><img :src="fichier('images/visage-mini.jpg')" alt="" width="160" height="160" /></span>
      <span class="bouche"><i></i><i></i><i></i><i></i></span>
    </span>
  </span>
</template>

<style scoped>
.avatar {
  position: relative;
  display: inline-block;
  width: var(--t);
  height: var(--t);
  flex: none;
}
.casque {
  position: absolute;
  inset: 14% 8% 0;
  border-radius: 30%;
  background: var(--creme);
  border: calc(var(--t) * 0.04) solid var(--brun);
  display: grid;
  justify-items: center;
  padding-top: 9%;
  overflow: hidden;
}
.ecran {
  width: 78%;
  aspect-ratio: 1.15;
  border-radius: 26%;
  border: calc(var(--t) * 0.035) solid var(--brun);
  overflow: hidden;
  background: var(--brun);
  position: relative;
}
.ecran img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ecran::after {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(transparent 0 2px, rgba(255, 122, 26, 0.12) 2px 3px);
  box-shadow: inset 0 0 0 calc(var(--t) * 0.02) var(--orange);
  border-radius: inherit;
}
.bouche {
  display: flex;
  gap: 6%;
  height: 10%;
  width: 40%;
  margin-top: 5%;
  align-items: center;
  justify-content: center;
}
.bouche i {
  width: 18%;
  height: 50%;
  border-radius: 2px;
  background: var(--orange);
  transition: height 0.1s;
}
.parle .bouche i {
  animation: voix 0.35s ease-in-out infinite alternate;
}
.parle .bouche i:nth-child(2) {
  animation-delay: -0.1s;
}
.parle .bouche i:nth-child(3) {
  animation-delay: -0.2s;
}
.parle .bouche i:nth-child(4) {
  animation-delay: -0.15s;
}
@keyframes voix {
  to {
    height: 100%;
  }
}
.oreille {
  position: absolute;
  top: 44%;
  width: 14%;
  height: 26%;
  border-radius: 40%;
  background: var(--rouge);
  border: calc(var(--t) * 0.035) solid var(--brun);
}
.oreille.g {
  left: 0;
}
.oreille.d {
  right: 0;
}
.antenne {
  position: absolute;
  left: 50%;
  top: 0;
  width: 4%;
  height: 16%;
  margin-left: -2%;
  background: var(--brun);
}
.antenne i {
  position: absolute;
  left: 50%;
  top: -40%;
  width: calc(var(--t) * 0.13);
  height: calc(var(--t) * 0.13);
  margin-left: calc(var(--t) * -0.065);
  border-radius: 50%;
  background: var(--orange);
  border: calc(var(--t) * 0.025) solid var(--brun);
  animation: lueur 1.6s ease-in-out infinite;
}
@keyframes lueur {
  50% {
    background: var(--abricot);
    box-shadow: 0 0 10px var(--orange);
  }
}
</style>
