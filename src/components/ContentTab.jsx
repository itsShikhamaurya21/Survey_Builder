import { Control, Field, Section, inp, ghostBtn, addBtn, h4 } from './Field'
import { newQuestion } from '../defaults'
import { uid, readDataURL } from '../utils'

export default function ContentTab({ cfg, update }) {
  const c = cfg.content, ty = c.thankYou
  const setPages = (n) => {
    n = Math.max(1, Math.min(20, n || 1))
    update(['content', 'questions'], (qs) => n <= qs.length ? qs.slice(0, n) : [...qs, ...Array.from({ length: n - qs.length }, (_, i) => newQuestion(qs.length + i + 1))])
  }
  const upQ = (i, patch) => update(['content', 'questions', i], (q) => ({ ...q, ...(typeof patch === 'function' ? patch(q) : patch) }))
  const setTy = (k, v) => update(['content', 'thankYou', k], v)
  const onMedia = async (e) => {
    const f = e.target.files[0]; if (!f) return
    const ext = f.name.split('.').pop().toLowerCase()
    if (['json', 'lottie'].includes(ext)) {
      try { setTy('media', { kind: 'lottie', data: JSON.parse(await f.text()), name: f.name }) } catch { alert('That file is not valid Lottie JSON.') }
    } else if (['png', 'jpg', 'jpeg', 'gif'].includes(ext)) setTy('media', { kind: 'image', src: await readDataURL(f), name: f.name })
    else alert('Use PNG, JPG, JPEG, GIF or Lottie (.json).')
    e.target.value = ''
  }
  return (<>
 
<Section title="Introduction page" open>
  <Field label="Number of survey pages">
    <div className="flex items-center gap-3">
      <button
        type="button"
        disabled={c.questions.length <= 1}
        onClick={() => setPages(c.questions.length - 1)}
        className="grid size-9 place-items-center rounded-lg border border-indigo-200 bg-white text-lg font-bold text-indigo-600 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        −
      </button>

      <span className="min-w-8 text-center text-base font-bold text-slate-800">
        {c.questions.length}
      </span>

      <button
        type="button"
        disabled={c.questions.length >= 20}
        onClick={() => setPages(c.questions.length + 1)}
        className="grid size-9 place-items-center rounded-lg bg-indigo-600 text-lg font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        +
      </button>
    </div>
  </Field>
</Section>

    {c.questions.map((q, i) => (
      <Section key={q.id} title={`Question ${i + 1}`}>
        <Field label="Title"><Control value={q.title} onChange={(v) => upQ(i, { title: v })} /></Field>
        <Field label="Subtitle"><Control value={q.subtitle} onChange={(v) => upQ(i, { subtitle: v })} /></Field>
        <h4 className={h4}>Options</h4>
        {q.options.map((o, j) => (
          <div className="flex items-center gap-1.5" key={o.id}>
            <input className={`${inp} flex-1`} value={o.text} onChange={(e) => upQ(i, (x) => ({ options: x.options.map((y) => y.id === o.id ? { ...y, text: e.target.value } : y) }))} />
            <button className={ghostBtn} disabled={q.options.length <= 2} title={q.options.length <= 2 ? 'Minimum 2 options' : 'Delete option'}
              onClick={() => upQ(i, (x) => ({ options: x.options.filter((y) => y.id !== o.id), logic: x.logic.filter((l) => l.optionId !== o.id) }))}>✕</button>
          </div>
        ))}
        <button className={addBtn} onClick={() => upQ(i, (x) => ({ options: [...x.options, { id: uid(), text: `Option ${x.options.length + 1}` }] }))}>+ Add option</button>
        <Field label="Additional comments"><Control type="check" value={q.comments} onChange={(v) => upQ(i, { comments: v })} /></Field>
        <h4 className={h4}>Logic (mock)</h4>
        {q.logic.map((l) => (
          <div className="flex flex-wrap items-center gap-1.5" key={l.id}>
            <span>If</span>
            <Control type="select" value={l.optionId} options={q.options.map((o) => [o.id, o.text || '(empty)'])} onChange={(v) => upQ(i, (x) => ({ logic: x.logic.map((y) => y.id === l.id ? { ...y, optionId: v } : y) }))} />
            <span>go to</span>
            <Control type="select" value={l.goTo} options={[...c.questions.filter((x) => x.id !== q.id).map((x) => [x.id, `Question ${c.questions.indexOf(x) + 1}`]), ['end', 'Thank you / end']]} onChange={(v) => upQ(i, (x) => ({ logic: x.logic.map((y) => y.id === l.id ? { ...y, goTo: v } : y) }))} />
            <button className={ghostBtn} onClick={() => upQ(i, (x) => ({ logic: x.logic.filter((y) => y.id !== l.id) }))}>✕</button>
          </div>
        ))}
        <button className={addBtn} onClick={() => upQ(i, (x) => ({ logic: [...x.logic, { id: uid(), optionId: x.options[0].id, goTo: 'end' }] }))}>+ Add condition</button>
        <Field label="Submit button text"><Control value={q.submitText} onChange={(v) => upQ(i, { submitText: v })} /></Field>
      </Section>
    ))}
    <Section title="Thank you page">
      <Field label="Enable thank you page"><Control type="check" value={c.thankYouEnabled} onChange={(v) => update(['content', 'thankYouEnabled'], v)} /></Field>
      {c.thankYouEnabled && <>
        <Field label="Media (PNG, JPG, GIF, Lottie)">
          <span className="flex max-w-[220px] items-center gap-1.5"><input className="min-w-0 max-w-[170px] text-sm" type="file" accept=".png,.jpg,.jpeg,.gif,.json,.lottie" onChange={onMedia} />{ty.media && <button onClick={() => setTy('media', null)}>Clear</button>}</span>
        </Field>
        {ty.media && <small>{ty.media.name}</small>}
        <Field label="Title"><Control value={ty.title} onChange={(v) => setTy('title', v)} /></Field>
        <Field label="Subtitle"><Control value={ty.subtitle} onChange={(v) => setTy('subtitle', v)} /></Field>
        <Field label="CTA button text"><Control value={ty.ctaText} onChange={(v) => setTy('ctaText', v)} /></Field>
        <Field label="Redirect"><Control type="select" value={ty.redirect} options={[['url', 'Open URL'], ['close', 'Close survey'], ['restart', 'Restart survey']]} onChange={(v) => setTy('redirect', v)} /></Field>
        {ty.redirect === 'url' && <Field label="URL"><Control value={ty.url} onChange={(v) => setTy('url', v)} /></Field>}
      </>}
    </Section>
  </>)
}
