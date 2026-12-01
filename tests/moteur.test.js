import { describe, it, expect } from 'vitest'
import { normaliser, repondre, detecterIntention, texteParle } from '../src/assistant/moteur.js'
import { intentions } from '../src/assistant/intentions.js'

describe('normaliser', () => {
  it('enlève accents, majuscules et ponctuation', () => {
    expect(normaliser("  Quelles sont TES compétences ?!  ")).toBe('quelles sont tes competences')
    expect(normaliser("Parle-moi d'ArchiSim")).toBe('parle moi d archisim')
  })
  it('accepte une valeur vide', () => {
    expect(normaliser(undefined)).toBe('')
  })
})

describe('repondre', () => {
  const cas = [
    ['Bonjour !', 'salutation'],
    ['Quand commence ton stage ?', 'stage'],
    ['Tu es disponible à partir de quand ?', 'stage'],
    ['Et pour une alternance en septembre ?', 'alternance'],
    ['Quels langages tu maîtrises ?', 'competences'],
    ['Tu connais React et Three.js ?', 'competences'],
    ['Montre-moi tes projets', 'projets'],
    ["C'est quoi le projet ArchiSim ?", 'archisim'],
    ["Parle-moi de l'assistant SAV", 'sav'],
    ['Hypoxia', 'hypoxia'],
    ['Comment la contacter ?', 'contact'],
    ['Je veux lui écrire un message', 'ecrire'],
    ['Je peux avoir ton CV ?', 'cv'],
    ['Tu habites où ? Tu peux te déplacer ?', 'lieu'],
    ['Qui es-tu, robot ?', 'mina'],
    ['Quelle formation as-tu suivie ?', 'parcours'],
    ['Tes qualités ?', 'qualites'],
    ['Merci beaucoup', 'merci'],
    ['Au revoir', 'aurevoir']
  ]
  it.each(cas)('« %s » donne l’intention %s', (question, id) => {
    expect(repondre(question).id).toBe(id)
  })

  it('les suggestions de Mina mènent toujours à une vraie réponse', () => {
    const suggestions = new Set(intentions.flatMap((i) => i.suggestions ?? []))
    for (const s of suggestions) {
      if (s === 'Oui, envoyer' || s === 'Annuler') continue
      expect(repondre(s).id, s).not.toBe('inconnu')
    }
  })

  it('propose des pistes quand la question est inconnue', () => {
    const r = repondre('xyzzy plop')
    expect(r.id).toBe('inconnu')
    expect(r.suggestions.length).toBeGreaterThan(0)
  })

  it('gère une question vide', () => {
    expect(repondre('   ').id).toBe('vide')
  })

  it('renvoie null quand aucun mot-clé ne correspond', () => {
    expect(detecterIntention('zzz')).toBeNull()
  })
})

describe('texteParle', () => {
  it('retire les émojis avant la lecture à voix haute', () => {
    expect(texteParle('Bonjour 👋 à toi 🦁')).toBe('Bonjour à toi')
  })
})
