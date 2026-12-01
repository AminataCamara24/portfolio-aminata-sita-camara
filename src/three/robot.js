// Construction du robot Mina en 3D : une tête avec un écran qui affiche le visage d'Aminata,
// des oreilles, une antenne, un corps et deux bras (dont un qui fait coucou).

import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { couleurs } from './palette.js'
import { ecranVertex, ecranFragment } from './shaders.js'

function plastique(couleur, options = {}) {
  return new THREE.MeshPhysicalMaterial({
    color: couleur,
    roughness: 0.32,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.18,
    ...options
  })
}

function lumineux(couleur, intensite = 2) {
  return new THREE.MeshStandardMaterial({ color: couleur, emissive: couleur, emissiveIntensity: intensite, roughness: 0.4 })
}

/**
 * @param {THREE.Texture} texturVisage photo du visage (carrée)
 * @returns {{ groupe: THREE.Group, parties: object, uniformsEcran: object }}
 */
export function creerRobot(textureVisage) {
  const groupe = new THREE.Group()
  groupe.name = 'robot'

  const matCreme = plastique(couleurs.creme)
  const matRouge = plastique(couleurs.rouge)
  const matBrun = plastique(couleurs.brun, { roughness: 0.25 })
  const matOrangeLumineux = lumineux(couleurs.orange, 2.4)

  // Tête
  const tete = new THREE.Group()
  tete.position.y = 0.55
  groupe.add(tete)

  const crane = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.3, 1.2, 6, 0.34), matCreme)
  tete.add(crane)

  // Visière (cadre sombre) et écran avec le visage
  const visiere = new THREE.Mesh(new RoundedBoxGeometry(1.24, 1.02, 0.14, 4, 0.1), matBrun)
  visiere.position.set(0, 0.07, 0.56)
  tete.add(visiere)

  const uniformsEcran = {
    uVisage: { value: textureVisage },
    uTemps: { value: 0 },
    uParle: { value: 0 },
    uGlitch: { value: 0 },
    uBord: { value: new THREE.Color(couleurs.orange) },
    uTaille: { value: new THREE.Vector2(1.1, 0.9) }
  }
  const ecran = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 0.9),
    new THREE.ShaderMaterial({ uniforms: uniformsEcran, vertexShader: ecranVertex, fragmentShader: ecranFragment, transparent: true })
  )
  ecran.position.set(0, 0.07, 0.634)
  tete.add(ecran)

  // Barre de LED sous l'écran : elle s'anime quand Mina parle
  const leds = []
  const geoLed = new RoundedBoxGeometry(0.07, 0.07, 0.04, 2, 0.02)
  for (let i = 0; i < 5; i++) {
    const led = new THREE.Mesh(geoLed, matOrangeLumineux)
    led.position.set((i - 2) * 0.11, -0.53, 0.6)
    tete.add(led)
    leds.push(led)
  }

  // Oreilles
  for (const cote of [-1, 1]) {
    const oreille = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 40), matRouge)
    oreille.rotation.z = Math.PI / 2
    oreille.position.set(cote * 0.8, 0, 0)
    tete.add(oreille)
    const voyant = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 32), matOrangeLumineux)
    voyant.rotation.z = Math.PI / 2
    voyant.position.set(cote * 0.9, 0, 0)
    tete.add(voyant)
  }

  // Antenne
  const antenne = new THREE.Group()
  antenne.position.y = 0.65
  tete.add(antenne)
  const tige = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.36, 12), matBrun)
  tige.position.y = 0.18
  antenne.add(tige)
  const boule = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 24), matOrangeLumineux)
  boule.position.y = 0.4
  antenne.add(boule)

  // Cou et corps
  const cou = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.22, 24), matBrun)
  cou.position.y = -0.2
  groupe.add(cou)

  const corps = new THREE.Mesh(new RoundedBoxGeometry(1.25, 1.0, 0.85, 6, 0.3), matRouge)
  corps.position.y = -0.8
  groupe.add(corps)

  const coeur = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 40), lumineux(couleurs.abricot, 1.8))
  coeur.rotation.x = Math.PI / 2
  coeur.position.set(0, -0.68, 0.43)
  groupe.add(coeur)

  // Bras : un pivot à l'épaule pour pouvoir les faire tourner
  const bras = []
  for (const cote of [-1, 1]) {
    const epaule = new THREE.Group()
    epaule.position.set(cote * 0.72, -0.45, 0)
    const membre = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.45, 6, 16), matCreme)
    membre.position.y = -0.32
    epaule.add(membre)
    const main = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 24), plastique(couleurs.orange))
    main.position.y = -0.66
    epaule.add(main)
    epaule.rotation.z = cote * 0.22
    groupe.add(epaule)
    bras.push(epaule)
  }

  return {
    groupe,
    uniformsEcran,
    parties: { tete, ecran, leds, antenne, boule, coeur, brasGauche: bras[0], brasDroit: bras[1] }
  }
}
