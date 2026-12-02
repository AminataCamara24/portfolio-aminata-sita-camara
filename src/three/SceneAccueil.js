// Scène 3D de l'accueil : Mina le robot flotte au milieu de formes colorées.
// La classe gère tout le cycle de vie : création, animation, interactions, nettoyage.

import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { creerRobot } from './robot.js'
import { couleurs } from './palette.js'

const lerp = (a, b, t) => a + (b - a) * t

/** Petite étiquette de texte (« </> », « { } »...) dessinée sur un canvas. */
function etiquette(texte, couleur) {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 128
  const ctx = c.getContext('2d')
  ctx.font = '700 84px "JetBrains Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = couleur
  ctx.fillText(texte, 128, 68)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }))
  sprite.scale.set(0.9, 0.45, 1)
  return sprite
}

/** Ombre douce sous le robot (dégradé radial). */
function ombre() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(91,30,15,0.45)')
  g.addColorStop(1, 'rgba(91,30,15,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 0.9),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })
  )
  m.rotation.x = -Math.PI / 2
  return m
}

export class SceneAccueil {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {{ etat: { parle: boolean, salue: number }, mouvementReduit: boolean, auClicRobot: () => void, survolRobot: (oui: boolean) => void }} options
   */
  constructor(canvas, { etat, mouvementReduit = false, auClicRobot, survolRobot } = {}) {
    this.canvas = canvas
    this.etat = etat
    this.mouvementReduit = mouvementReduit
    this.auClicRobot = auClicRobot
    this.survolRobot = survolRobot
    this.temps = 0
    this.pointeur = new THREE.Vector2(0, 0)
    this.pointeurLisse = new THREE.Vector2(0, 0)
    this.etalement = 1 // resserre les formes décoratives sur un écran étroit
    this.coucou = 0 // temps restant du coucou (secondes)
    this.glitch = 0
    this.dernierSalut = etat?.salue ?? 0
    this.actif = false
    this.formes = []

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.05
    this.renderer.outputColorSpace = THREE.SRGBColorSpace

    this.scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(this.renderer)
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.55
    pmrem.dispose()

    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60)
    this.camera.position.set(0, 0.2, 8)

    this.#lumieres()
    this.#robot()
    this.#decor()

    this.raycaster = new THREE.Raycaster()
    this.#ecouter()
    this.redimensionner()
  }

  #lumieres() {
    this.scene.add(new THREE.HemisphereLight(couleurs.papier, couleurs.rouge, 0.8))
    const cle = new THREE.DirectionalLight('#ffffff', 1.6)
    cle.position.set(3, 4, 5)
    this.scene.add(cle)
    const contre = new THREE.DirectionalLight(couleurs.abricot, 1.4)
    contre.position.set(-3, 2, -4)
    this.scene.add(contre)
    this.lumiereOrange = new THREE.PointLight(couleurs.orange, 8, 9)
    this.lumiereOrange.position.set(-2.5, 0.5, 2)
    this.scene.add(this.lumiereOrange)
  }

  #robot() {
    const tex = new THREE.TextureLoader().load(`${import.meta.env.BASE_URL}images/visage.jpg`)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    const { groupe, parties, uniformsEcran } = creerRobot(tex)
    this.robot = groupe
    this.parties = parties
    this.uniformsEcran = uniformsEcran
    this.support = new THREE.Group()
    this.support.add(groupe)
    this.scene.add(this.support)

    this.ombre = ombre()
    this.ombre.position.y = -1.85
    this.support.add(this.ombre)
  }

  #decor() {
    const mat = (c, o = {}) =>
      new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2, ...o })
    const definitions = [
      { geo: new THREE.TorusKnotGeometry(0.32, 0.11, 140, 18), mat: mat(couleurs.orange), pos: [-2.3, 1.4, -0.6] },
      { geo: new THREE.TorusGeometry(0.4, 0.13, 24, 64), mat: mat(couleurs.rouge), pos: [2.2, 1.5, -1] },
      { geo: new THREE.IcosahedronGeometry(0.36, 0), mat: mat(couleurs.abricot, { flatShading: true }), pos: [2.4, -0.7, 0.2] },
      { geo: new THREE.SphereGeometry(0.26, 32, 32), mat: mat(couleurs.rouge), pos: [-2.0, -1.0, 0.6] },
      { geo: new THREE.OctahedronGeometry(0.3, 0), mat: mat(couleurs.creme, { flatShading: true }), pos: [-1.4, 2.1, -1.6] },
      { geo: new THREE.CapsuleGeometry(0.12, 0.34, 6, 16), mat: mat(couleurs.orange), pos: [1.5, 2.3, -1.8] },
      { geo: new THREE.SphereGeometry(0.14, 24, 24), mat: mat(couleurs.abricot), pos: [-2.8, 0.2, -1.4] },
      { geo: new THREE.TorusGeometry(0.22, 0.07, 16, 48), mat: mat(couleurs.orange), pos: [2.9, 0.5, -2] },
      { geo: new THREE.BoxGeometry(0.34, 0.34, 0.34), mat: mat(couleurs.creme), pos: [1.0, -1.7, 0.8] }
    ]
    for (const [i, d] of definitions.entries()) {
      const m = new THREE.Mesh(d.geo, d.mat)
      m.position.set(...d.pos)
      m.userData = { base: new THREE.Vector3(...d.pos), phase: i * 1.7, vitesse: 0.5 + (i % 4) * 0.18, profondeur: 0.25 + (i % 3) * 0.2 }
      this.scene.add(m)
      this.formes.push(m)
    }
    const textes = [
      ['</>', couleurs.rougeFonce, [-2.6, -0.1, -1]],
      ['{ }', couleurs.orange, [2.6, 1.0, -1.4]],
      ['3D', couleurs.rouge, [-1.8, 2.5, -2.2]],
      ['Vue', couleurs.rougeFonce, [2.0, -1.5, -1.2]]
    ]
    for (const [i, [t, c, p]] of textes.entries()) {
      const s = etiquette(t, c)
      s.position.set(...p)
      s.userData = { base: new THREE.Vector3(...p), phase: i * 2.3 + 0.5, vitesse: 0.4, profondeur: 0.35 }
      this.scene.add(s)
      this.formes.push(s)
    }
  }

  #ecouter() {
    this.surMouvement = (e) => {
      const r = this.canvas.getBoundingClientRect()
      // Le pointeur est suivi dans toute la fenêtre : le robot regarde la souris partout.
      this.pointeur.set(
        THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1.5, 1.5),
        THREE.MathUtils.clamp(-((e.clientY - r.top) / r.height) * 2 + 1, -1.5, 1.5)
      )
      if (e.target === this.canvas) this.survolRobot?.(this.#toucheRobot(e))
    }
    this.surClic = (e) => {
      if (this.#toucheRobot(e)) {
        this.glitch = 1
        this.coucou = 2.2
        this.auClicRobot?.()
      }
    }
    window.addEventListener('pointermove', this.surMouvement, { passive: true })
    this.canvas.addEventListener('click', this.surClic)
  }

  #toucheRobot(e) {
    const r = this.canvas.getBoundingClientRect()
    const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    this.raycaster.setFromCamera(ndc, this.camera)
    return this.raycaster.intersectObject(this.robot, true).length > 0
  }

  redimensionner() {
    const l = this.canvas.clientWidth
    const h = this.canvas.clientHeight
    if (!l || !h) return
    this.renderer.setSize(l, h, false)
    this.camera.aspect = l / h
    // Sur un écran étroit (téléphone), on recule la caméra pour garder le robot entier.
    this.camera.position.z = l / h < 0.9 ? 9.2 : 8
    this.camera.updateProjectionMatrix()
    const demiLargeur = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * this.camera.position.z * this.camera.aspect
    this.etalement = Math.min(1, demiLargeur / 3.2)
    if (!this.actif) this.renderer.render(this.scene, this.camera)
  }

  demarrer() {
    if (this.actif) return
    this.actif = true
    let avant = performance.now()
    const boucle = (maintenant = performance.now()) => {
      if (!this.actif) return
      this.#animer(Math.min((maintenant - avant) / 1000, 0.05))
      avant = maintenant
      this.renderer.render(this.scene, this.camera)
      this.idBoucle = requestAnimationFrame(boucle)
    }
    boucle()
  }

  arreter() {
    this.actif = false
    cancelAnimationFrame(this.idBoucle)
  }

  /** Le robot fait coucou de la main (appelé à l'arrivée et quand on lui parle). */
  direBonjour() {
    this.coucou = 2.2
  }

  #animer(dt) {
    const vitesse = this.mouvementReduit ? 0.25 : 1
    this.temps += dt * vitesse
    const t = this.temps
    const p = this.parties

    if (this.etat && this.etat.salue !== this.dernierSalut) {
      this.dernierSalut = this.etat.salue
      this.direBonjour()
    }

    this.pointeurLisse.lerp(this.pointeur, 0.06)
    const px = this.pointeurLisse.x
    const py = this.pointeurLisse.y

    // Le robot flotte et regarde le pointeur
    this.robot.position.y = 0.35 + Math.sin(t * 1.4) * 0.08
    this.robot.rotation.y = lerp(this.robot.rotation.y, px * 0.35, 0.08)
    p.tete.rotation.y = lerp(p.tete.rotation.y, px * 0.45, 0.1)
    p.tete.rotation.x = lerp(p.tete.rotation.x, -py * 0.25, 0.1)
    p.tete.rotation.z = Math.sin(t * 0.9) * 0.04
    this.ombre.scale.setScalar(1 - Math.sin(t * 1.4) * 0.06)

    // Antenne et cœur lumineux
    p.antenne.rotation.z = Math.sin(t * 2.2) * 0.12
    p.boule.material.emissiveIntensity = 1.8 + Math.sin(t * 4) * 0.8
    p.coeur.scale.setScalar(1 + Math.max(0, Math.sin(t * 3.2)) * 0.18)

    // Coucou de la main
    if (this.coucou > 0) {
      this.coucou -= dt
      const leve = Math.min(1, this.coucou * 2, (2.2 - this.coucou) * 3)
      p.brasDroit.rotation.z = lerp(0.22, 2.6 + Math.sin(t * 14) * 0.35, Math.max(0, leve))
    } else {
      p.brasDroit.rotation.z = lerp(p.brasDroit.rotation.z, 0.22 + Math.sin(t * 1.4) * 0.05, 0.1)
    }
    p.brasGauche.rotation.z = -0.22 - Math.sin(t * 1.4 + 1) * 0.05

    // Mina parle : les LED dansent, l'écran s'illumine
    const parle = this.etat?.parle ? 1 : 0
    this.uniformsEcran.uParle.value = lerp(this.uniformsEcran.uParle.value, parle, 0.15)
    p.leds.forEach((led, i) => {
      const cible = parle ? 0.6 + Math.abs(Math.sin(t * 18 + i * 1.3)) * 2.2 : 1
      led.scale.y = lerp(led.scale.y, cible, 0.35)
    })

    this.glitch = Math.max(0, this.glitch - dt * 2.5)
    this.uniformsEcran.uGlitch.value = this.glitch
    this.uniformsEcran.uTemps.value = t

    // Les formes flottent et réagissent au pointeur (effet de profondeur)
    for (const f of this.formes) {
      const { base, phase, vitesse: v, profondeur } = f.userData
      f.position.x = base.x * this.etalement + px * profondeur * 0.6
      f.position.y = base.y + Math.sin(t * v + phase) * 0.18 + py * profondeur * 0.4
      if (f.isMesh) {
        f.rotation.x = t * v * 0.6 + phase
        f.rotation.y = t * v * 0.4
      }
    }
    this.lumiereOrange.position.x = -2.5 + px * 1.5
  }

  detruire() {
    this.arreter()
    window.removeEventListener('pointermove', this.surMouvement)
    this.canvas.removeEventListener('click', this.surClic)
    this.scene.traverse((o) => {
      o.geometry?.dispose()
      const m = o.material
      if (m) {
        m.map?.dispose()
        m.dispose()
      }
    })
    this.uniformsEcran.uVisage.value?.dispose()
    this.scene.environment?.dispose()
    this.renderer.dispose()
  }
}
