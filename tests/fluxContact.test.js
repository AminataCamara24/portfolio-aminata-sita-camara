import { describe, it, expect } from 'vitest'
import { demarrer, avancer, emailValide, lienMailto, ETAPES, enCours } from '../src/assistant/fluxContact.js'

describe('emailValide', () => {
  it.each(['a@b.fr', 'prenom.nom@entreprise.com', 'rh+stage@groupe.co'])('%s est valide', (e) => {
    expect(emailValide(e)).toBe(true)
  })
  it.each(['', 'pasunemail', 'a@b', 'a b@c.fr', '@b.fr'])('« %s » est refusé', (e) => {
    expect(emailValide(e)).toBe(false)
  })
})

describe('conversation de contact', () => {
  it('suit les étapes nom, e-mail, message, confirmation', () => {
    let { etat } = demarrer()
    expect(etat.etape).toBe(ETAPES.NOM)
    ;({ etat } = avancer(etat, 'Julie Martin'))
    expect(etat.etape).toBe(ETAPES.EMAIL)
    ;({ etat } = avancer(etat, 'julie@studio.fr'))
    expect(etat.etape).toBe(ETAPES.MESSAGE)
    ;({ etat } = avancer(etat, 'Nous avons un stage en front-end pour vous.'))
    expect(etat.etape).toBe(ETAPES.CONFIRMATION)
    const fin = avancer(etat, 'Oui, envoyer')
    expect(fin.etat.etape).toBe(ETAPES.TERMINE)
    expect(fin.reponse.action).toBe('mailto')
    expect(fin.reponse.lien).toContain('mailto:aminatasitacamara2005@gmail.com')
    expect(enCours(fin.etat)).toBe(false)
  })

  it('redemande une adresse e-mail incorrecte sans changer d’étape', () => {
    const etat = { etape: ETAPES.EMAIL, nom: 'Léo', email: '', message: '' }
    const r = avancer(etat, 'leo-at-mail')
    expect(r.etat.etape).toBe(ETAPES.EMAIL)
    expect(r.reponse.texte).toMatch(/pas correcte/)
  })

  it('peut être annulée à tout moment', () => {
    const etat = { etape: ETAPES.MESSAGE, nom: 'Léo', email: 'leo@a.fr', message: '' }
    expect(avancer(etat, 'Annuler').etat.etape).toBe(ETAPES.ANNULE)
  })

  it('refuse un nom trop court', () => {
    const { etat } = demarrer()
    expect(avancer(etat, 'a').etat.etape).toBe(ETAPES.NOM)
  })
})

describe('lienMailto', () => {
  it('encode le sujet et le texte', () => {
    const lien = lienMailto({ nom: 'Zoé & Co', email: 'z@co.fr', message: 'Bonjour ? Oui !' })
    expect(lien).toContain('subject=Portfolio%20%3A%20message%20de%20Zo%C3%A9%20%26%20Co')
    expect(lien).not.toContain(' ')
  })
})
