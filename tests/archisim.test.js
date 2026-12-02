import { describe, it, expect } from 'vitest'
import { lireNombre, analyserLigne, assembler, executer, etatInitial, hex } from '../src/lib/archisim.js'

describe('lireNombre', () => {
  it('lit le décimal, l’hexadécimal et le binaire', () => {
    expect(lireNombre('42')).toBe(42n)
    expect(lireNombre('0x2A')).toBe(42n)
    expect(lireNombre('2Ah')).toBe(42n)
    expect(lireNombre('0b101010')).toBe(42n)
    expect(lireNombre('101010b')).toBe(42n)
  })
  it('code les négatifs en complément à deux sur 64 bits', () => {
    expect(lireNombre('-1')).toBe(0xFFFFFFFFFFFFFFFFn)
  })
  it('refuse un nombre mal écrit', () => {
    expect(() => lireNombre('12z')).toThrow(/invalide/)
  })
})

describe('analyserLigne', () => {
  it('ignore les commentaires et les lignes vides', () => {
    expect(analyserLigne('   ; rien')).toBeNull()
    expect(analyserLigne('mov rax, 5 ; cinq')).toEqual({ op: 'MOV', operandes: ['RAX', '5'] })
  })
  it('signale les erreurs de syntaxe', () => {
    expect(() => analyserLigne('JMP RAX')).toThrow(/inconnue/)
    expect(() => analyserLigne('ADD RAX')).toThrow(/attend 2/)
    expect(() => analyserLigne('INC R9')).toThrow(/Registre/)
  })
})

describe('executer', () => {
  it('exécute le programme de démonstration pas à pas', () => {
    const prog = assembler('MOV RAX, 5\nMOV RBX, 7\nADD RAX, RBX\nINC RAX\nMUL RBX')
    let etat = etatInitial()
    let r
    do {
      r = executer(etat, prog)
      etat = r.etat
    } while (!r.fini)
    expect(etat.RAX).toBe(91n)
    expect(etat.RDX).toBe(0n)
    expect(etat.RIP).toBe(5n)
  })
  it('ne modifie pas l’état précédent', () => {
    const prog = assembler('MOV RAX, 1')
    const avant = etatInitial()
    executer(avant, prog)
    expect(avant.RAX).toBe(0n)
  })
  it('déborde comme un vrai registre 64 bits', () => {
    const prog = assembler('MOV RAX, 0xFFFFFFFFFFFFFFFF\nINC RAX')
    let { etat } = executer(etatInitial(), prog)
    ;({ etat } = executer(etat, prog))
    expect(etat.RAX).toBe(0n)
  })
  it('formate en hexadécimal', () => {
    expect(hex(91n)).toBe('0x005B')
  })
})
