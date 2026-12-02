// Mini simulateur inspiré d'ArchiSim : un processeur x86 très simplifié.
// Il lit des instructions assembleur et les exécute une par une.

export const REGISTRES = ['RAX', 'RBX', 'RCX', 'RDX']
export const INSTRUCTIONS = ['MOV', 'ADD', 'SUB', 'INC', 'DEC', 'MUL']
const MASQUE = (1n << 64n) - 1n

/** Lit un nombre écrit en décimal, hexadécimal (0x / h) ou binaire (0b / b). */
export function lireNombre(texte) {
  const t = String(texte).trim().toLowerCase()
  let n
  if (/^-?\d+$/.test(t)) n = BigInt(t)
  else if (/^0x[0-9a-f]+$/.test(t)) n = BigInt(t)
  else if (/^[0-9][0-9a-f]*h$/.test(t)) n = BigInt('0x' + t.slice(0, -1))
  else if (/^0b[01]+$/.test(t)) n = BigInt(t)
  else if (/^[01]+b$/.test(t)) n = BigInt('0b' + t.slice(0, -1))
  else throw new Error(`Nombre invalide : ${texte}`)
  return n & MASQUE // complément à deux sur 64 bits pour les négatifs
}

/** Transforme une ligne en instruction { op, operandes }. */
export function analyserLigne(ligne) {
  const sansCommentaire = String(ligne).split(';')[0].trim()
  if (!sansCommentaire) return null
  const m = sansCommentaire.match(/^([a-z]+)\s*(.*)$/i)
  if (!m) throw new Error(`Ligne invalide : ${ligne}`)
  const op = m[1].toUpperCase()
  if (!INSTRUCTIONS.includes(op)) throw new Error(`Instruction inconnue : ${op}`)
  const operandes = m[2] ? m[2].split(',').map((o) => o.trim().toUpperCase()) : []
  const attendu = { MOV: 2, ADD: 2, SUB: 2, INC: 1, DEC: 1, MUL: 1 }[op]
  if (operandes.length !== attendu) throw new Error(`${op} attend ${attendu} opérande(s)`)
  if (!REGISTRES.includes(operandes[0])) throw new Error(`Registre inconnu : ${operandes[0]}`)
  return { op, operandes }
}

export function assembler(source) {
  return String(source)
    .split('\n')
    .map(analyserLigne)
    .filter(Boolean)
}

export function etatInitial() {
  return { RAX: 0n, RBX: 0n, RCX: 0n, RDX: 0n, RIP: 0n }
}

function valeur(etat, operande) {
  return REGISTRES.includes(operande) ? etat[operande] : lireNombre(operande)
}

/** Exécute l'instruction pointée par RIP et renvoie un nouvel état (l'ancien n'est pas modifié). */
export function executer(etat, programme) {
  const i = Number(etat.RIP)
  if (i >= programme.length) return { etat, fini: true, modifies: [] }
  const { op, operandes } = programme[i]
  const [dest, src] = operandes
  const e = { ...etat }
  let modifies = [dest]
  switch (op) {
    case 'MOV': e[dest] = valeur(e, src); break
    case 'ADD': e[dest] = (e[dest] + valeur(e, src)) & MASQUE; break
    case 'SUB': e[dest] = (e[dest] - valeur(e, src)) & MASQUE; break
    case 'INC': e[dest] = (e[dest] + 1n) & MASQUE; break
    case 'DEC': e[dest] = (e[dest] - 1n) & MASQUE; break
    case 'MUL': {
      // Comme en x86 : RDX:RAX = RAX * opérande
      const produit = e.RAX * e[dest]
      e.RAX = produit & MASQUE
      e.RDX = (produit >> 64n) & MASQUE
      modifies = ['RAX', 'RDX']
      break
    }
  }
  e.RIP = etat.RIP + 1n
  return { etat: e, fini: Number(e.RIP) >= programme.length, modifies: [...modifies, 'RIP'] }
}

export function hex(n, chiffres = 4) {
  return '0x' + n.toString(16).toUpperCase().padStart(chiffres, '0')
}
