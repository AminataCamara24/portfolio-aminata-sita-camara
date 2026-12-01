<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ouvrirDiscussion } from '../assistant/etatRobot.js'

const liens = [
  { id: 'profil', texte: 'Profil' },
  { id: 'competences', texte: 'Compétences' },
  { id: 'projets', texte: 'Projets' },
  { id: 'parcours', texte: 'Parcours' },
  { id: 'contact', texte: 'Contact' }
]

const menuOuvert = ref(false)
const actif = ref('')
const progression = ref(0)
const compacte = ref(false)

function surDefilement() {
  const max = document.documentElement.scrollHeight - innerHeight
  progression.value = max > 0 ? scrollY / max : 0
  compacte.value = scrollY > 40
  let courant = ''
  for (const l of liens) {
    const el = document.getElementById(l.id)
    if (el && el.getBoundingClientRect().top < innerHeight * 0.45) courant = l.id
  }
  actif.value = courant
}

function fermer() {
  menuOuvert.value = false
}

function parlerAMina() {
  fermer()
  ouvrirDiscussion()
}

onMounted(() => {
  addEventListener('scroll', surDefilement, { passive: true })
  surDefilement()
})
onBeforeUnmount(() => removeEventListener('scroll', surDefilement))
</script>

<template>
  <header class="barre" :class="{ compacte, ouvert: menuOuvert }">
    <div class="progression" :style="{ transform: `scaleX(${progression})` }" aria-hidden="true"></div>
    <nav class="conteneur interieur" aria-label="Navigation principale">
      <a class="logo" href="#accueil" @click="fermer">
        <span class="pastille" aria-hidden="true">A</span>
        <span>aminata<b>.dev</b></span>
      </a>
      <ul id="menu" class="liens" :class="{ ouvert: menuOuvert }">
        <li v-for="(l, i) in liens" :key="l.id">
          <a :href="`#${l.id}`" :class="{ actif: actif === l.id }" @click="fermer">
            <small class="mono">0{{ i + 1 }}</small>{{ l.texte }}
          </a>
        </li>
        <li class="mobile-seulement">
          <button class="bouton" type="button" @click="parlerAMina">Parler à Mina 🤖</button>
        </li>
      </ul>
      <a class="bouton petit cv" href="CV_Aminata_Sita_Camara.pdf" download>Mon CV</a>
      <button
        class="burger"
        type="button"
        :aria-expanded="menuOuvert"
        aria-controls="menu"
        :aria-label="menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'"
        @click="menuOuvert = !menuOuvert"
      >
        <span></span><span></span>
      </button>
    </nav>
  </header>
</template>

<style scoped>
.barre {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  padding-top: env(safe-area-inset-top);
  transition: background 0.3s, box-shadow 0.3s;
}
.barre.compacte {
  background: rgba(255, 241, 220, 0.88);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 2px 0 var(--brun);
}
.progression {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 4px;
  background: linear-gradient(90deg, var(--rouge), var(--orange), var(--abricot));
  transform-origin: left;
}
.interieur {
  display: flex;
  align-items: center;
  gap: 20px;
  height: 72px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--brun);
  font-family: var(--mono);
  font-weight: 700;
  font-size: 16px;
  margin-right: auto;
}
.logo b {
  color: var(--rouge);
}
.pastille {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: var(--rouge);
  color: var(--papier);
  border: 2.5px solid var(--brun);
  font-family: var(--titre);
  font-size: 20px;
  box-shadow: 3px 3px 0 var(--brun);
  transition: transform 0.3s;
}
.logo:hover .pastille {
  transform: rotate(-10deg) scale(1.08);
}
.liens {
  display: flex;
  gap: 4px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.liens a {
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  color: var(--brun);
  text-decoration: none;
  font-weight: 700;
  font-size: 15px;
  transition: background 0.2s, color 0.2s;
}
.liens a small {
  font-size: 10px;
  color: var(--rouge);
}
.liens a:hover,
.liens a.actif {
  background: var(--brun);
  color: var(--creme);
}
.liens a.actif small,
.liens a:hover small {
  color: var(--abricot);
}
.mobile-seulement,
.burger {
  display: none;
}

@media (max-width: 900px) {
  .cv {
    display: none;
  }
  .burger {
    display: grid;
    place-content: center;
    gap: 6px;
    width: 46px;
    height: 46px;
    border-radius: 14px;
    border: 2.5px solid var(--brun);
    background: var(--orange);
    box-shadow: 3px 3px 0 var(--brun);
    cursor: pointer;
    position: relative;
    z-index: 2;
  }
  .burger span {
    display: block;
    width: 20px;
    height: 2.5px;
    background: var(--brun);
    border-radius: 2px;
    transition: transform 0.3s;
  }
  .ouvert .burger span:first-child {
    transform: translateY(4.25px) rotate(45deg);
  }
  .ouvert .burger span:last-child {
    transform: translateY(-4.25px) rotate(-45deg);
  }
  .liens {
    position: fixed;
    inset: 0;
    flex-direction: column;
    justify-content: center;
    gap: 6px;
    padding: 90px var(--marge) 40px;
    background: var(--rouge);
    clip-path: circle(0 at calc(100% - 40px) 40px);
    transition: clip-path 0.6s cubic-bezier(0.7, 0, 0.2, 1);
    visibility: hidden;
  }
  .liens.ouvert {
    clip-path: circle(150% at calc(100% - 40px) 40px);
    visibility: visible;
  }
  .liens a {
    font-family: var(--titre);
    font-size: clamp(36px, 11vw, 56px);
    color: var(--papier);
    padding: 4px 0;
  }
  .liens a small {
    color: var(--abricot);
    font-size: 14px;
  }
  .liens a:hover,
  .liens a.actif {
    background: none;
    color: var(--abricot);
  }
  .mobile-seulement {
    display: block;
    margin-top: 24px;
  }
  .mobile-seulement .bouton {
    --fond: var(--abricot);
    --couleur: var(--brun);
  }
}
</style>
