// Moteur de conversation de Mina, le robot assistant du portfolio.
// Il fonctionne entièrement dans le navigateur, sans serveur ni clé :
// 1. on normalise la question (minuscules, sans accents, sans ponctuation),
// 2. chaque intention reçoit un score selon les mots-clés trouvés,
// 3. la meilleure intention donne la réponse, sinon Mina propose des pistes.

import { intentions, reponseParDefaut } from './intentions.js'

/** Met un texte sous une forme comparable : minuscules, sans accents ni ponctuation. */
export function normaliser(texte) {
  return String(texte ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/['’]/g, ' ')
    .replace(/[^a-z0-9@.+\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Découpe un texte normalisé en mots. */
export function mots(texteNormalise) {
  return texteNormalise.split(' ').filter(Boolean)
}

/**
 * Score d'une intention pour une question.
 * Un mot-clé d'un seul mot compte s'il commence un mot de la question
 * (« projet » trouve « projets »). Une expression de plusieurs mots compte double.
 */
export function scoreIntention(intention, question) {
  const texte = normaliser(question)
  const liste = mots(texte)
  let score = 0
  for (const cle of intention.motsCles) {
    const c = normaliser(cle)
    if (c.includes(' ')) {
      if (` ${texte} `.includes(` ${c} `)) score += 2
    } else if (liste.some((m) => m === c || (c.length >= 4 && m.startsWith(c)))) {
      score += 1
    }
  }
  return score * (intention.poids ?? 1)
}

/** Trouve l'intention la plus probable, ou null si aucune ne correspond. */
export function detecterIntention(question, liste = intentions) {
  let meilleure = null
  let meilleurScore = 0
  for (const intention of liste) {
    const s = scoreIntention(intention, question)
    if (s > meilleurScore) {
      meilleure = intention
      meilleurScore = s
    }
  }
  return meilleure ? { intention: meilleure, score: meilleurScore } : null
}

/**
 * Répond à une question.
 * @returns {{ id: string, texte: string, suggestions: string[], action?: string }}
 */
export function repondre(question) {
  if (!normaliser(question)) {
    return { id: 'vide', texte: "Tu peux m'écrire ta question, je t'écoute !", suggestions: reponseParDefaut.suggestions }
  }
  const trouve = detecterIntention(question)
  const base = trouve ? trouve.intention : reponseParDefaut
  return {
    id: base.id,
    texte: base.reponse,
    suggestions: base.suggestions ?? [],
    ...(base.action ? { action: base.action } : {})
  }
}

/** Le texte à lire à voix haute : sans émojis ni symboles. */
export function texteParle(texte) {
  return String(texte)
    .replace(/\p{Extended_Pictographic}/gu, '')
    .replace(/[*_#>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}
