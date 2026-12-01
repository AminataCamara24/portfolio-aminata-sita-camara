<script setup>
// Nuage de compétences en 3D (CSS) : on peut le faire tourner à la souris ou au doigt.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { competences } from '../data/profil.js'
import { pointsFibonacci, tourner } from '../lib/sphere.js'
import { mouvementReduit } from '../composables/directives.js'

const mots = competences.flatMap((c) => c.outils.map((o) => ({ texte: o, couleur: c.couleur })))
const bases = pointsFibonacci(mots.length)
const elements = ref([])
const boite = ref(null)
const rayon = ref(160)

let ax = 0.3
let ay = 0
let vx = 0
let vy = 0.004
let glisse = null
let id = 0
let visible = false
let obs = null
let obsTaille = null

function image() {
  if (!glisse) {
    vx *= 0.95
    vy = vy * 0.95 + 0.004 * 0.05
  }
  ax += vx
  ay += vy
  dessiner()
  if (visible) id = requestAnimationFrame(image)
}

function debut(e) {
  glisse = { x: e.clientX, y: e.clientY }
  boite.value.setPointerCapture?.(e.pointerId)
}
function bouge(e) {
  if (!glisse) return
  vy = (e.clientX - glisse.x) * 0.0025
  vx = (e.clientY - glisse.y) * 0.0025
  glisse = { x: e.clientX, y: e.clientY }
}
function fin() {
  glisse = null
}

// On écrit directement le style des éléments : plus rapide qu'un nouveau rendu Vue à chaque image.
function dessiner() {
  const r = rayon.value
  bases.forEach((base, i) => {
    const el = elements.value[i]
    if (!el) return
    const p = tourner(base, ax, ay)
    el.style.transform = `translate(-50%, -50%) translate3d(${(p.x * r).toFixed(1)}px, ${(p.y * r).toFixed(1)}px, 0) scale(${((p.z + 2) / 3).toFixed(3)})`
    el.style.opacity = (0.3 + 0.7 * ((p.z + 1) / 2)).toFixed(2)
    el.style.zIndex = String(Math.round(p.z * 100) + 100)
  })
}

onMounted(() => {
  obsTaille = new ResizeObserver(([e]) => {
    rayon.value = e.contentRect.width * 0.38
    dessiner()
  })
  obsTaille.observe(boite.value)
  if (mouvementReduit()) return
  obs = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    cancelAnimationFrame(id)
    if (visible) id = requestAnimationFrame(image)
  })
  obs.observe(boite.value)
})
onBeforeUnmount(() => {
  visible = false
  cancelAnimationFrame(id)
  obs?.disconnect()
  obsTaille?.disconnect()
})
</script>

<template>
  <div
    ref="boite"
    class="sphere"
    role="img"
    :aria-label="`Nuage de compétences : ${mots.map((m) => m.texte).join(', ')}`"
    @pointerdown="debut"
    @pointermove="bouge"
    @pointerup="fin"
    @pointercancel="fin"
    @pointerleave="fin"
  >
    <div class="noyau" aria-hidden="true"></div>
    <span v-for="(m, i) in mots" :key="m.texte" :ref="(el) => (elements[i] = el)" :class="['mot', m.couleur]" aria-hidden="true">{{ m.texte }}</span>
    <p class="aide mono" aria-hidden="true">↻ fais-moi tourner</p>
  </div>
</template>

<style scoped>
.sphere {
  position: relative;
  width: 100%;
  max-width: 520px;
  aspect-ratio: 1;
  margin-inline: auto;
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
}
.sphere:active {
  cursor: grabbing;
}
.noyau {
  position: absolute;
  inset: 22%;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, var(--abricot), var(--orange) 50%, var(--rouge));
  border: 2.5px solid var(--brun);
  box-shadow: 8px 8px 0 var(--brun);
  opacity: 0.9;
}
.mot {
  position: absolute;
  left: 50%;
  top: 50%;
  padding: 6px 12px;
  border: 2px solid var(--brun);
  border-radius: 999px;
  font-family: var(--mono);
  font-size: clamp(11px, 1.5vw, 14px);
  font-weight: 700;
  white-space: nowrap;
  background: var(--papier);
  will-change: transform, opacity;
}
.mot.rouge {
  background: var(--rouge);
  color: var(--papier);
}
.mot.orange {
  background: var(--orange);
}
.mot.abricot {
  background: var(--abricot);
}
.mot.brun {
  background: var(--brun);
  color: var(--creme);
}
.aide {
  position: absolute;
  bottom: -8px;
  left: 0;
  right: 0;
  margin: 0;
  text-align: center;
  font-size: 13px;
  color: var(--texte-doux);
}
</style>
