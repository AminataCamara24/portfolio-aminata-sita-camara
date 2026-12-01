<script setup>
// Un halo chaud suit la souris et grossit au-dessus des éléments cliquables (ordinateur seulement).
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { mouvementReduit } from '../composables/directives.js'

const actif = ref(false)
const halo = ref(null)
const anneau = ref(null)
const survol = ref(false)
let cible = { x: -200, y: -200 }
let pos = { x: -200, y: -200 }
let id = 0

function bouge(e) {
  cible = { x: e.clientX, y: e.clientY }
  survol.value = Boolean(e.target.closest?.('a, button, summary, input, .sphere, canvas'))
}

function boucle() {
  pos.x += (cible.x - pos.x) * 0.18
  pos.y += (cible.y - pos.y) * 0.18
  if (halo.value) halo.value.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
  if (anneau.value) anneau.value.style.transform = `translate3d(${cible.x}px, ${cible.y}px, 0)`
  id = requestAnimationFrame(boucle)
}

onMounted(() => {
  if (!matchMedia('(pointer: fine)').matches || mouvementReduit()) return
  actif.value = true
  addEventListener('pointermove', bouge, { passive: true })
  id = requestAnimationFrame(boucle)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(id)
  removeEventListener('pointermove', bouge)
})
</script>

<template>
  <div v-if="actif" class="curseur" :class="{ survol }" aria-hidden="true">
    <div ref="halo" class="halo"></div>
    <div ref="anneau" class="anneau"><span></span></div>
  </div>
</template>

<style scoped>
.curseur {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 90;
}
.halo,
.anneau {
  position: absolute;
  left: 0;
  top: 0;
  will-change: transform;
}
.halo::before {
  content: '';
  position: absolute;
  width: 420px;
  height: 420px;
  margin: -210px 0 0 -210px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 122, 26, 0.16), transparent 65%);
}
.anneau span {
  position: absolute;
  width: 14px;
  height: 14px;
  margin: -7px 0 0 -7px;
  border-radius: 50%;
  border: 2px solid var(--rouge);
  transition: width 0.25s, height 0.25s, margin 0.25s, background 0.25s;
}
.survol .anneau span {
  width: 46px;
  height: 46px;
  margin: -23px 0 0 -23px;
  background: rgba(255, 179, 71, 0.25);
}
</style>
