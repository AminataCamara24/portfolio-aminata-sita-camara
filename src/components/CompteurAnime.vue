<script setup>
// Un nombre qui compte de 0 jusqu'à sa valeur quand il apparaît à l'écran.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { mouvementReduit } from '../composables/directives.js'

const props = defineProps({ valeur: { type: Number, required: true }, duree: { type: Number, default: 1400 } })
const affiche = ref(0)
const el = ref(null)
let obs = null

function lancer() {
  if (mouvementReduit()) {
    affiche.value = props.valeur
    return
  }
  const debut = performance.now()
  const pas = (t) => {
    const p = Math.min(1, (t - debut) / props.duree)
    affiche.value = Math.round(props.valeur * (1 - Math.pow(1 - p, 3)))
    if (p < 1) requestAnimationFrame(pas)
  }
  requestAnimationFrame(pas)
}

onMounted(() => {
  obs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      lancer()
      obs.disconnect()
    }
  })
  obs.observe(el.value)
})
onBeforeUnmount(() => obs?.disconnect())
</script>

<template>
  <span ref="el">{{ affiche }}</span>
</template>
