<script setup>
// Démo interactive : une mini version d'ArchiSim qui exécute un programme assembleur pas à pas.
import { ref, computed } from 'vue'
import { assembler, executer, etatInitial, hex, REGISTRES } from '../lib/archisim.js'

const source = ['MOV RAX, 5', 'MOV RBX, 7', 'ADD RAX, RBX', 'INC RAX', 'MUL RBX']
const programme = assembler(source.join('\n'))

const etat = ref(etatInitial())
const modifies = ref([])
const fini = ref(false)
const journal = ref('Appuie sur « Instruction suivante » pour lancer le processeur.')
const bus = ref(0)

const ligneCourante = computed(() => Number(etat.value.RIP))

function suivante() {
  if (fini.value) {
    etat.value = etatInitial()
    modifies.value = []
    fini.value = false
    journal.value = 'Processeur remis à zéro.'
    return
  }
  const instruction = source[ligneCourante.value]
  const r = executer(etat.value, programme)
  etat.value = r.etat
  modifies.value = r.modifies
  fini.value = r.fini
  bus.value++
  const cible = r.modifies[0]
  journal.value = `${instruction}  →  ${cible} = ${r.etat[cible]}`
}
</script>

<template>
  <div class="archisim carte" aria-label="Mini simulateur ArchiSim">
    <div class="haut mono">
      <span class="pastilles" aria-hidden="true"><i></i><i></i><i></i></span>
      archisim.vue
    </div>
    <div class="corps">
      <div class="bloc cpu">
        <h4 class="mono">CPU</h4>
        <ul>
          <li v-for="r in [...REGISTRES, 'RIP']" :key="r + (modifies.includes(r) ? bus : '')" :class="{ flash: modifies.includes(r) }">
            <span>{{ r }}</span>
            <code>{{ hex(etat[r]) }}</code>
            <small>{{ etat[r].toString() }}</small>
          </li>
        </ul>
      </div>
      <div class="bloc ram">
        <h4 class="mono">RAM</h4>
        <ol>
          <li v-for="(l, i) in source" :key="i" :class="{ courante: i === ligneCourante && !fini, faite: i < ligneCourante }">
            <span class="adresse">{{ String(i).padStart(2, '0') }}</span>{{ l }}
          </li>
        </ol>
      </div>
      <div class="bus" aria-hidden="true">
        <span :key="bus" class="paquet"></span>
        <small class="mono">bus de données</small>
      </div>
    </div>
    <div class="bas">
      <p class="journal mono" aria-live="polite">{{ journal }}</p>
      <button class="bouton petit orange" type="button" @click="suivante">
        {{ fini ? 'Recommencer ↺' : 'Instruction suivante ▶' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.archisim {
  background: var(--brun);
  color: var(--creme);
  overflow: hidden;
  border-color: var(--brun);
}
.haut {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  font-size: 12.5px;
  color: var(--abricot);
  border-bottom: 1.5px solid rgba(255, 241, 220, 0.15);
}
.pastilles {
  display: flex;
  gap: 6px;
}
.pastilles i {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--rouge);
}
.pastilles i:nth-child(2) {
  background: var(--orange);
}
.pastilles i:nth-child(3) {
  background: var(--abricot);
}
.corps {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 16px;
}
.bloc {
  border: 1.5px solid rgba(255, 241, 220, 0.25);
  border-radius: 14px;
  padding: 12px;
}
.bloc h4 {
  font-size: 12px;
  color: var(--orange);
  margin-bottom: 8px;
  letter-spacing: 0.1em;
}
ul,
ol {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 5px;
  font-family: var(--mono);
  font-size: 12.5px;
}
.cpu li {
  display: grid;
  grid-template-columns: 34px 1fr auto;
  gap: 8px;
  align-items: center;
  padding: 3px 6px;
  border-radius: 6px;
}
.cpu li span {
  color: var(--abricot);
  font-weight: 700;
}
.cpu small {
  color: rgba(255, 241, 220, 0.55);
}
.cpu li.flash {
  animation: flash 0.9s ease;
}
@keyframes flash {
  0% {
    background: var(--orange);
    color: var(--brun);
  }
}
.ram li {
  padding: 3px 6px;
  border-radius: 6px;
  color: rgba(255, 241, 220, 0.7);
  white-space: nowrap;
}
.adresse {
  color: rgba(255, 241, 220, 0.4);
  margin-right: 10px;
}
.ram li.faite {
  color: rgba(255, 241, 220, 0.4);
  text-decoration: line-through;
  text-decoration-color: var(--rouge);
}
.ram li.courante {
  background: var(--abricot);
  color: var(--brun);
  font-weight: 700;
}
.bus {
  grid-column: 1 / -1;
  position: relative;
  height: 26px;
  border-radius: 99px;
  background: rgba(255, 241, 220, 0.08);
  overflow: hidden;
}
.bus small {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 11px;
  color: rgba(255, 241, 220, 0.5);
}
.paquet {
  position: absolute;
  top: 7px;
  left: 0;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--orange);
  box-shadow: 0 0 14px var(--orange);
  animation: voyage 0.9s cubic-bezier(0.6, 0, 0.3, 1) both;
}
@keyframes voyage {
  from {
    left: 100%;
  }
  to {
    left: 0;
  }
}
.bas {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 0 16px 16px;
}
.journal {
  margin: 0;
  font-size: 12.5px;
  color: var(--abricot);
  min-height: 1.6em;
  flex: 1 1 200px;
}
@media (max-width: 480px) {
  .corps {
    grid-template-columns: 1fr;
  }
}
</style>
