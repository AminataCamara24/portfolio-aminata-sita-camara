<script setup>
const mots = ['Vue.js', 'Three.js', 'JavaScript', 'React', 'Node.js', 'Python', 'C++', 'SQL', 'Vitest', 'Git', 'IA', 'UI colorées']
</script>

<template>
  <div class="bandes" aria-hidden="true">
    <div class="bande rouge">
      <div class="piste">
        <span v-for="n in 2" :key="n" class="groupe">
          <span v-for="m in mots" :key="m">{{ m }} <i>✸</i></span>
        </span>
      </div>
    </div>
    <div class="bande orange">
      <div class="piste inverse">
        <span v-for="n in 2" :key="n" class="groupe">
          <span v-for="k in 4" :key="k">Stage février 2027 <i>●</i> Nîmes et partout en France <i>●</i></span>
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bandes {
  position: relative;
  z-index: 2;
  margin-block: -40px -10px;
  overflow: hidden;
  padding-block: 40px;
}
.bande {
  border-block: 2.5px solid var(--brun);
  overflow: hidden;
  white-space: nowrap;
  font-family: var(--titre);
  font-weight: 800;
  font-size: clamp(22px, 3.4vw, 38px);
  padding-block: 12px;
}
.rouge {
  background: var(--rouge);
  color: var(--papier);
  rotate: -2.2deg;
  position: relative;
  z-index: 1;
}
.orange {
  background: var(--abricot);
  color: var(--brun);
  rotate: 1.6deg;
  margin-top: -14px;
  font-size: clamp(16px, 2vw, 22px);
  font-family: var(--mono);
}
.piste {
  display: inline-flex;
  animation: defile 38s linear infinite;
}
.piste.inverse {
  animation-direction: reverse;
  animation-duration: 60s;
}
.groupe {
  display: inline-flex;
}
.groupe > span {
  padding-inline: 18px;
}
i {
  font-style: normal;
  color: var(--abricot);
  margin-left: 18px;
}
.orange i {
  color: var(--rouge);
}
@keyframes defile {
  to {
    transform: translateX(-50%);
  }
}
</style>
