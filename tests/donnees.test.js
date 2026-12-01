import { describe, it, expect } from 'vitest'
import * as profil from '../src/data/profil.js'
import { intentions, reponseParDefaut } from '../src/assistant/intentions.js'
import { pointsFibonacci, tourner } from '../src/lib/sphere.js'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

function tousLesTextes(valeur, acc = []) {
  if (typeof valeur === 'string') acc.push(valeur)
  else if (Array.isArray(valeur)) valeur.forEach((v) => tousLesTextes(v, acc))
  else if (valeur && typeof valeur === 'object') Object.values(valeur).forEach((v) => tousLesTextes(v, acc))
  return acc
}

function fichiers(dossier) {
  return readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom)
    return statSync(chemin).isDirectory() ? fichiers(chemin) : [chemin]
  })
}

describe('contenu du portfolio', () => {
  it('aucun tiret long ni demi-cadratin dans les textes et le code', () => {
    const textes = [...tousLesTextes(profil), ...tousLesTextes(intentions), ...tousLesTextes(reponseParDefaut)]
    for (const t of textes) expect(t, t).not.toMatch(/[–—]/)
    for (const f of [...fichiers('src'), 'index.html']) {
      expect(readFileSync(f, 'utf8'), f).not.toMatch(/[–—]/)
    }
  })

  it('chaque projet phare a un titre, une description et des technos', () => {
    for (const p of profil.projetsPhares) {
      expect(p.titre).toBeTruthy()
      expect(p.description.length).toBeGreaterThan(40)
      expect(p.techno.length).toBeGreaterThan(0)
      for (const lien of [p.demo, p.code].filter(Boolean)) expect(lien).toMatch(/^https:\/\//)
    }
  })

  it('les liens de contact sont en https', () => {
    expect(profil.contact.github).toMatch(/^https:\/\//)
    expect(profil.contact.linkedin).toMatch(/^https:\/\//)
  })

  it('le stage commence en février 2027', () => {
    expect(profil.stage.debut).toBe('février 2027')
  })
})

describe('sphère de compétences', () => {
  it('place les points sur une sphère de rayon 1', () => {
    for (const p of pointsFibonacci(25)) expect(Math.hypot(p.x, p.y, p.z)).toBeCloseTo(1, 6)
  })
  it('une rotation garde la distance au centre', () => {
    const p = tourner({ x: 0.3, y: 0.5, z: Math.sqrt(1 - 0.34) }, 0.7, -1.2)
    expect(Math.hypot(p.x, p.y, p.z)).toBeCloseTo(1, 6)
  })
})
