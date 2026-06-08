import { supabase } from './supabase'

function isDuplicateLeadError(error) {
  if (!error) return false
  if (error.code === '23505') return true
  const msg = String(error.message ?? '').toLowerCase()
  return msg.includes('duplicate') || msg.includes('unique')
}

export async function saveLead({ email, testNombre, categoriaResultado, puntaje }) {
  const { error } = await supabase.from('leads').insert({
    email,
    test_nombre: testNombre,
    categoria_resultado: categoriaResultado,
    puntaje,
  })

  if (error) {
    if (isDuplicateLeadError(error)) return { ok: true, duplicate: true }
    console.error('[saveLead]', error)
    return { ok: false, error }
  }

  return { ok: true }
}
