let n = 0
export const uid = () => 'id' + ++n + Math.random().toString(36).slice(2, 6)
export const getIn = (o, p) => p.reduce((a, k) => a?.[k], o)
export const setIn = (o, [k, ...rest], v) => {
  const c = Array.isArray(o) ? [...o] : { ...o }
  c[k] = rest.length ? setIn(o[k], rest, v) : v
  return c
}
export const readDataURL = (f) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f) })
const m = (s) => `${s.mt}px ${s.mr}px ${s.mb}px ${s.ml}px`
export const textCss = (s) => ({ color: s.color, fontFamily: s.font, fontSize: s.size, fontWeight: s.bold ? 700 : s.weight, fontStyle: s.italic ? 'italic' : 'normal', textDecoration: s.underline ? 'underline' : 'none', textAlign: s.align, margin: m(s) })
export const boxCss = (s) => ({ borderColor: s.borderColor, color: s.color, background: s.bg, borderWidth: s.borderWidth, borderStyle: 'solid', fontFamily: s.font, fontSize: s.size, fontWeight: s.weight, fontStyle: s.italic ? 'italic' : 'normal', textAlign: s.align })
export const btnCss = (s) => ({ width: s.full ? `calc(100% - ${s.ml + s.mr}px)` : s.width, height: s.height, color: s.color, background: s.bg, borderColor: s.border, borderWidth: s.borderWidth, borderStyle: 'solid', fontFamily: s.font, fontSize: s.size, fontWeight: s.bold ? 700 : 400, fontStyle: s.italic ? 'italic' : 'normal', borderRadius: `${s.tl}px ${s.tr}px ${s.br}px ${s.bl}px`, margin: m(s), cursor: 'pointer' })
