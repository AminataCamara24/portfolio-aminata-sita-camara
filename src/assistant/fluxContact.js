// Conversation guidée pour écrire à Aminata : nom, e-mail, message, puis récapitulatif.
// C'est une petite machine à états, pure et testable : avancer(etat, saisie) -> { etat, reponse }.
// À la fin, on ouvre la messagerie du visiteur avec un e-mail déjà rempli (lien mailto).

import { contact } from '../data/profil.js'

export const ETAPES = Object.freeze({
  NOM: 'nom',
  EMAIL: 'email',
  MESSAGE: 'message',
  CONFIRMATION: 'confirmation',
  TERMINE: 'termine',
  ANNULE: 'annule'
})

const MOTS_ANNULER = ['annuler', 'stop', 'laisse tomber', 'non merci', 'arreter']
const MOTS_OUI = ['oui', 'ok', 'd accord', 'vas y', 'envoyer', 'go', 'parfait', 'c est bon', 'yes', 'valider']

function simplifier(texte) {
  return String(texte ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/['’]/g, ' ')
    .trim()
}

/** Vérifie qu'une adresse e-mail a une forme correcte. */
export function emailValide(email) {
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(email ?? '').trim())
}

/** Construit le lien mailto vers Aminata avec l'objet et le texte remplis. */
export function lienMailto({ nom, email, message }) {
  const objet = `Portfolio : message de ${nom}`
  const corps = `${message}\n\n${nom}\n${email}`
  return `mailto:${contact.email}?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps)}`
}

export function demarrer() {
  return {
    etat: { etape: ETAPES.NOM, nom: '', email: '', message: '' },
    reponse: { texte: "Super ! Pour commencer, comment tu t'appelles ? (tu peux écrire « annuler » à tout moment)", suggestions: [] }
  }
}

export function avancer(etat, saisie) {
  const brut = String(saisie ?? '').trim()
  const simple = simplifier(brut)

  if (MOTS_ANNULER.some((m) => simple === m || simple.startsWith(m + ' '))) {
    return {
      etat: { ...etat, etape: ETAPES.ANNULE },
      reponse: { texte: "Pas de souci, j'ai tout effacé. Tu as une autre question ?", suggestions: ['Ton stage ?', 'Tes projets'] }
    }
  }

  switch (etat.etape) {
    case ETAPES.NOM: {
      if (brut.length < 2 || brut.length > 80) {
        return { etat, reponse: { texte: 'Je veux bien ton prénom et ton nom (ou celui de ton entreprise) 🙂', suggestions: [] } }
      }
      return {
        etat: { ...etat, etape: ETAPES.EMAIL, nom: brut },
        reponse: { texte: `Enchantée ${brut} ! À quelle adresse e-mail Aminata peut-elle te répondre ?`, suggestions: [] }
      }
    }
    case ETAPES.EMAIL: {
      if (!emailValide(brut)) {
        return { etat, reponse: { texte: "Hum, cette adresse ne semble pas correcte. Exemple : prenom.nom@entreprise.fr", suggestions: [] } }
      }
      return {
        etat: { ...etat, etape: ETAPES.MESSAGE, email: brut },
        reponse: { texte: "Merci ! Et ton message ? (une offre de stage, une question, un simple bonjour...)", suggestions: [] }
      }
    }
    case ETAPES.MESSAGE: {
      if (brut.length < 5) {
        return { etat, reponse: { texte: 'Ton message est un peu court, dis-m’en un peu plus 😊', suggestions: [] } }
      }
      const suivant = { ...etat, etape: ETAPES.CONFIRMATION, message: brut.slice(0, 2000) }
      return {
        etat: suivant,
        reponse: {
          texte: `Voici ton message :\n« ${suivant.message} »\nDe : ${suivant.nom} (${suivant.email})\nJe l'ouvre dans ta messagerie ?`,
          suggestions: ['Oui, envoyer', 'Annuler']
        }
      }
    }
    case ETAPES.CONFIRMATION: {
      if (MOTS_OUI.some((m) => simple === m || simple.startsWith(m + ' ') || simple.startsWith(m + ','))) {
        return {
          etat: { ...etat, etape: ETAPES.TERMINE },
          reponse: {
            texte: "C'est parti ! Ta messagerie s'ouvre avec le message prêt, il ne reste qu'à cliquer sur Envoyer. Merci 💌",
            suggestions: ['Tes projets'],
            action: 'mailto',
            lien: lienMailto(etat)
          }
        }
      }
      return { etat, reponse: { texte: 'Réponds « oui » pour ouvrir ta messagerie, ou « annuler ».', suggestions: ['Oui, envoyer', 'Annuler'] } }
    }
    default:
      return demarrer()
  }
}

export function enCours(etat) {
  return Boolean(etat) && ![ETAPES.TERMINE, ETAPES.ANNULE].includes(etat.etape)
}
