// État partagé du robot : la scène 3D et la fenêtre de discussion le lisent et l'écrivent.
import { reactive } from 'vue'

export const etatRobot = reactive({
  ouvert: false, // la fenêtre de discussion est-elle ouverte ?
  parle: false, // Mina est-elle en train de parler ou d'écrire ?
  salue: 0 // incrémenté pour déclencher un coucou de la main dans la scène 3D
})

export function ouvrirDiscussion() {
  etatRobot.ouvert = true
}

export function faireCoucou() {
  etatRobot.salue++
}
