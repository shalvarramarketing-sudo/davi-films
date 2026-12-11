import { site } from '../config/site.js'

export const brl = (n) =>
  n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

export const ratioOf = (format) => {
  if (!format) return null
  const [w, h] = String(format).split(':').map(Number)
  return w && h ? w / h : null
}

// Descobre o tipo de vídeo a partir do link
export function sourceOf(p) {
  const v = p.video || ''
  let m
  if ((m = v.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/)))
    return { kind: 'embed', src: `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0&playsinline=1` }
  if ((m = v.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
    return { kind: 'embed', src: `https://player.vimeo.com/video/${m[1]}?autoplay=1` }
  if (v) return { kind: 'file', src: v }
  const ig = instagramEmbed(p.instagram)
  if (ig) return { kind: 'instagram', src: ig }
  return { kind: 'none' }
}

export function instagramEmbed(url) {
  const m = (url || '').match(/instagram\.com\/(p|reel|reels|tv)\/([\w-]+)/)
  if (!m) return null
  const type = m[1] === 'reels' ? 'reel' : m[1]
  return `https://www.instagram.com/${type}/${m[2]}/embed/`
}

// Abre a conversa no Direct do Instagram (o Instagram não permite texto pronto no link)
export const directLink = () => `https://ig.me/m/${site.instagram}`

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true } catch {}
  try {
    const t = document.createElement('textarea')
    t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'
    document.body.appendChild(t); t.select()
    const ok = document.execCommand('copy'); t.remove(); return ok
  } catch { return false }
}

export const instagramLink = () => `https://instagram.com/${site.instagram}`

export const siteUrl = () => site.url || location.href.split('#')[0]

export const isTouch = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(hover: none), (pointer: coarse)').matches

export const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch { return d } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} },
}

export async function share(url, title, toast) {
  try {
    if (navigator.share) { await navigator.share({ title, url }); return }
  } catch (e) {
    if (e && e.name === 'AbortError') return
  }
  try { await navigator.clipboard.writeText(url); toast('Link copiado. É só colar e enviar.') }
  catch { toast(url) }
}

export const fmtTime = (s) => {
  if (!isFinite(s)) return '0:00'
  s = Math.max(0, Math.floor(s))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
