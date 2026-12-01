// La voix de Mina : synthèse vocale du navigateur (Web Speech API), en français.
// Rien n'est envoyé sur Internet. Si le navigateur ne sait pas parler, Mina reste muette.

import { texteParle } from './moteur.js'

export function voixDisponible() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
}

/** Choisit de préférence une voix française féminine. */
export function choisirVoix(voix) {
  const fr = voix.filter((v) => v.lang && v.lang.toLowerCase().startsWith('fr'))
  const feminines = /(amelie|amélie|audrey|aurelie|marie|julie|celine|denise|hortense|virginie|google français|female|femme)/i
  return fr.find((v) => feminines.test(v.name)) ?? fr[0] ?? null
}

/**
 * Lit un texte à voix haute.
 * @param {string} texte
 * @param {{ debut?: () => void, fin?: () => void }} rappels
 */
export function parler(texte, { debut, fin } = {}) {
  if (!voixDisponible()) {
    fin?.()
    return
  }
  const synth = window.speechSynthesis
  synth.cancel()
  const phrase = new SpeechSynthesisUtterance(texteParle(texte))
  phrase.lang = 'fr-FR'
  phrase.rate = 1.05
  phrase.pitch = 1.15
  const v = choisirVoix(synth.getVoices())
  if (v) phrase.voice = v
  phrase.onstart = () => debut?.()
  phrase.onend = () => fin?.()
  phrase.onerror = () => fin?.()
  synth.speak(phrase)
}

export function taire() {
  if (voixDisponible()) window.speechSynthesis.cancel()
}
