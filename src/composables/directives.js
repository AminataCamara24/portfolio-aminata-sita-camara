// Directives Vue réutilisables pour donner vie à la page.
//   v-apparition : l'élément apparaît en douceur quand il entre à l'écran.
//   v-inclinaison : la carte s'incline en 3D en suivant la souris (ordinateur seulement).

export const mouvementReduit = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const pointeurPrecis = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

let observateur = null
function observer(el) {
  if (!('IntersectionObserver' in window)) {
    el.classList.add('visible')
    return
  }
  observateur ??= new IntersectionObserver(
    (entrees) => {
      for (const e of entrees) {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          observateur.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
  )
  observateur.observe(el)
}

export const apparition = {
  mounted(el, { value }) {
    el.setAttribute('data-apparition', '')
    if (value?.delai) el.style.setProperty('--delai', `${value.delai}s`)
    if (value?.rot) el.style.setProperty('--rot', `${value.rot}deg`)
    observer(el)
  },
  unmounted(el) {
    observateur?.unobserve(el)
  }
}

export const inclinaison = {
  mounted(el, { value }) {
    if (!pointeurPrecis() || mouvementReduit()) return
    const force = value ?? 8
    el.classList.add('inclinable')
    el._bouger = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.classList.add('actif')
      el.style.setProperty('--rx', `${(-y * force).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${(x * force).toFixed(2)}deg`)
      el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`)
    }
    el._sortir = () => {
      el.classList.remove('actif')
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }
    el.addEventListener('pointermove', el._bouger)
    el.addEventListener('pointerleave', el._sortir)
  },
  unmounted(el) {
    el.removeEventListener('pointermove', el._bouger)
    el.removeEventListener('pointerleave', el._sortir)
  }
}
