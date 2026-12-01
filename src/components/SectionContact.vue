<script setup>
import { ref } from 'vue'
import { contact, identite } from '../data/profil.js'
import { ouvrirDiscussion } from '../assistant/etatRobot.js'

const copie = ref(false)

async function copier() {
  try {
    await navigator.clipboard.writeText(contact.email)
    copie.value = true
    setTimeout(() => (copie.value = false), 2000)
  } catch {
    window.location.href = `mailto:${contact.email}`
  }
}
</script>

<template>
  <section id="contact" class="section contact">
    <div class="conteneur">
      <p class="surtitre" v-apparition><b>06</b>Contact</p>
      <h2 class="titre-section" v-apparition>On construit <em>ensemble</em> ?</h2>
      <p class="intro" v-apparition>Je réponds vite, par e-mail ou par téléphone. Et si tu préfères, Mina t'aide à rédiger ton message. « {{ identite.citation }} »</p>

      <div class="cartes">
        <article class="carte c-mail" v-apparition v-inclinaison="8">
          <small class="mono">E-mail</small>
          <a class="valeur" :href="`mailto:${contact.email}`">{{ contact.email }}</a>
          <button class="bouton petit clair" type="button" @click="copier">{{ copie ? 'Adresse copiée ✓' : "Copier l'adresse" }}</button>
          <p class="note">Universitaire : {{ contact.emailUniversitaire }}</p>
        </article>
        <article class="carte c-tel" v-apparition="{ delai: 0.1 }" v-inclinaison="8">
          <small class="mono">Téléphone</small>
          <a class="valeur" :href="contact.telephoneLien">{{ contact.telephone }}</a>
          <p class="note">{{ identite.ville }}</p>
        </article>
        <article class="carte c-reseaux" v-apparition="{ delai: 0.2 }" v-inclinaison="8">
          <small class="mono">En ligne</small>
          <div class="reseaux">
            <a class="bouton petit" :href="contact.linkedin" target="_blank" rel="noopener">LinkedIn ↗</a>
            <a class="bouton petit clair" :href="contact.github" target="_blank" rel="noopener">GitHub ↗</a>
          </div>
          <button class="bouton petit orange" type="button" @click="ouvrirDiscussion">Écrire avec Mina 🤖</button>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  background:
    radial-gradient(50% 50% at 100% 100%, rgba(230, 59, 46, 0.2), transparent 70%),
    var(--creme-2);
  border-top: 2.5px solid var(--brun);
}
.cartes {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr;
  gap: 20px;
}
.carte {
  padding: 26px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.carte small {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--rouge-fonce);
}
.valeur {
  font-family: var(--titre);
  font-size: clamp(20px, 2.2vw, 26px);
  font-weight: 700;
  color: var(--brun);
  text-decoration: none;
  word-break: break-all;
}
.valeur:hover {
  color: var(--rouge);
}
.note {
  margin: 0;
  font-size: 14px;
  color: var(--texte-doux);
  word-break: break-all;
}
.c-tel {
  background: var(--abricot);
}
.c-tel small,
.c-tel .note {
  color: var(--brun);
}
.reseaux {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
@media (max-width: 900px) {
  .cartes {
    grid-template-columns: 1fr;
  }
}
</style>
