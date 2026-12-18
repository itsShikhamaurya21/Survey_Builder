
import { useState, useEffect, useRef } from 'react'
import lottie from 'lottie-web'
import { textCss, boxCss, btnCss } from '../utils'

const pill = (on) =>
  `min-h-9 flex-none cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-200 ${
    on
      ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-200'
      : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700'
  }`

function Lottie({ data, style }) {
  const ref = useRef()

  useEffect(() => {
    const animation = lottie.loadAnimation({
      container: ref.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: data,
    })

    return () => animation.destroy()
  }, [data])

  return <div ref={ref} style={style} />
}

function Cross({ s, onClick }) {
  const { style, customIcon, size, color, fill, stroke } = s

  return (
    <button
      type="button"
      className="grid cursor-pointer place-items-center rounded-full p-1 transition hover:bg-slate-100"
      onClick={onClick}
      aria-label="Close survey"
    >
      {customIcon ? (
        <img src={customIcon} width={size} height={size} alt="" />
      ) : (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          {style === 'circle' && (
            <circle cx="12" cy="12" r="11" fill={fill} stroke={stroke} strokeWidth="1.5" />
          )}
          {style === 'square' && (
            <rect x="1" y="1" width="22" height="22" rx="5" fill={fill} stroke={stroke} strokeWidth="1.5" />
          )}
          <path
            d="M8 8l8 8M16 8l-8 8"
            stroke={color}
            strokeWidth={style === 'thin' ? 1 : 2.5}
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  )
}

function Option({ o, selected, layout, st, onClick }) {
  const base = boxCss(selected ? st.selected : st.unselected)
  const op = st.options

  if (layout === 'filled' && !selected) {
    base.borderWidth = 0
    if (base.background === '#ffffff') base.background = '#f1f5f9'
  }

  const bullet =
    layout !== 'filled' && (
      <span
        className="grid size-[18px] flex-none place-items-center border-2 border-current text-xs"
        style={{
          borderRadius: layout === 'checkbox' ? 4 : '50%',
        }}
      >
        {selected &&
          (layout === 'checkbox' ? '✓' : (
            <i className="block size-2 rounded-full bg-current" />
          ))}
      </span>
    )

  return (
    <button
      type="button"
      className="flex w-full cursor-pointer items-center px-3 py-2 text-left transition-all duration-200 hover:shadow-sm"
      onClick={onClick}
      style={{
        ...base,
        minHeight: op.height,
        borderRadius: op.radius,
        gap: op.bulletSpacing,
        flexDirection: layout === 'alt' ? 'row-reverse' : 'row',
      }}
    >
      {bullet}
      <span style={{ flex: 1, textAlign: base.textAlign }}>
        {o.text}
      </span>
    </button>
  )
}

export default function Preview({ cfg }) {
  const { content: c, styles: s } = cfg
  const a = s.appearance
  const ty = c.thankYou
  const total = c.questions.length
  const tyOn = c.thankYouEnabled

  const [page, setPage] = useState(0)
  const [answers, setAnswers] = useState({})
  const [comments, setComments] = useState({})
  const [closed, setClosed] = useState(false)
  const [replay, setReplay] = useState(0)

  const pg = page === 'ty' ? (tyOn ? 'ty' : 0) : Math.min(page, total - 1)
  const go = (p) => {
    setClosed(false)
    setPage(p)
  }

  const q = pg === 'ty' ? null : c.questions[pg]

  const pick = (id) =>
    setAnswers((x) => {
      const cur = x[q.id] || []

      return {
        ...x,
        [q.id]:
          s.options.layout === 'checkbox'
            ? cur.includes(id)
              ? cur.filter((y) => y !== id)
              : [...cur, id]
            : [id],
      }
    })

  const submit = () => {
    const sel = answers[q.id] || []
    const rule = q.logic.find((l) => sel.includes(l.optionId))

    let next = pg + 1

    if (rule) {
      if (rule.goTo === 'end') {
        next = total
      } else {
        const i = c.questions.findIndex((x) => x.id === rule.goTo)
        if (i >= 0) next = i
      }
    }

    if (next >= total) {
      tyOn ? setPage('ty') : setClosed(true)
    } else {
      setPage(next)
    }
  }

  const cta = () => {
    if (ty.redirect === 'url') {
      ty.url && window.open(ty.url, '_blank', 'noopener')
    } else if (ty.redirect === 'close') {
      setClosed(true)
    } else {
      setAnswers({})
      setComments({})
      setPage(0)
    }
  }

  const row = (st) => ({
    display: 'flex',
    justifyContent: {
      left: 'flex-start',
      center: 'center',
      right: 'flex-end',
    }[st.align],
  })

  const im = s.tyImage
  const imgStyle = {
    width: im.width,
    height: im.height,
    margin: `${im.mt}px ${im.mr}px ${im.mb}px ${im.ml}px`,
    objectFit: 'contain',
  }

  return (
    <div className="flex w-full flex-col items-center gap-4">

      {/* Preview navigation */}
      <div className="flex w-full flex-none flex-wrap items-center justify-center gap-2 px-2 lg:max-w-[390px]">
        {c.questions.map((x, i) => (
          <button
            key={x.id}
            className={pill(pg === i)}
            onClick={() => go(i)}
          >
            Q{i + 1}
          </button>
        ))}

        {tyOn && (
          <button
            className={pill(pg === 'ty')}
            onClick={() => go('ty')}
          >
            Thank you
          </button>
        )}

        <button
          className={pill(false)}
          onClick={() => {
            setClosed(false)
            setReplay((r) => r + 1)
          }}
        >
          ↻ Replay
        </button>
      </div>

      {/* Mobile phone preview */}
      <div className="relative h-[min(660px,calc(100dvh-170px))] min-h-[420px] w-[min(340px,92vw)] overflow-hidden rounded-[42px] border-[9px] border-slate-900 bg-white shadow-[0_25px_60px_-15px_rgba(15,23,42,0.35)] ring-1 ring-slate-300 lg:h-[min(660px,calc(100dvh-120px))]">

        {/* Phone background */}
        <div className="relative h-full bg-slate-100">

          <div className="grid gap-3.5 px-5 py-10">
            {[0, 1, 2].map((k) => (
              <i
                key={k}
                className="block h-14 rounded-xl bg-slate-200"
              />
            ))}
          </div>

          {/* Backdrop */}
          <div
            className="absolute inset-0"
            style={{
              background: a.backdropColor,
              opacity: a.backdropOpacity,
            }}
          />

          {closed ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl">
                <div className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-indigo-50 text-xl text-indigo-600">
                  ✓
                </div>

                <h3 className="font-bold text-slate-800">
                  Survey closed
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Your preview has ended.
                </p>

                <button
                  className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  onClick={() => {
                    setClosed(false)
                    setPage(0)
                    setReplay((r) => r + 1)
                  }}
                >
                  Reopen survey
                </button>
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center overflow-auto p-3.5">

              {/* Survey card */}
              <div
                key={replay}
                className="max-h-full w-full animate-pop overflow-auto px-[18px] pb-5 pt-4 shadow-xl motion-reduce:animate-none"
                style={{
                  background: a.bg,
                  borderRadius: `${a.tl}px ${a.tr}px ${a.br}px ${a.bl}px`,
                  animationDelay: `${a.delay}s`,
                }}
              >

                {s.cross.enabled && (
                  <div
                    className="flex justify-end"
                    style={{
                      margin: `${s.cross.mt}px ${s.cross.mr}px ${s.cross.mb}px ${s.cross.ml}px`,
                    }}
                  >
                    <Cross
                      s={s.cross}
                      onClick={() => setClosed(true)}
                    />
                  </div>
                )}

                {pg === 'ty' ? (
                  <>
                    {ty.media && (
                      <div className="flex justify-center">
                        {ty.media.kind === 'lottie' ? (
                          <Lottie data={ty.media.data} style={imgStyle} />
                        ) : (
                          <img
                            src={ty.media.src}
                            alt=""
                            style={imgStyle}
                          />
                        )}
                      </div>
                    )}

                    <h2
                      className="break-words"
                      style={textCss(s.tyTitle)}
                    >
                      {ty.title}
                    </h2>

                    <p
                      className="break-words"
                      style={textCss(s.tySubtitle)}
                    >
                      {ty.subtitle}
                    </p>

                    <div style={row(s.tyButton)}>
                      <button
                        style={btnCss(s.tyButton)}
                        onClick={cta}
                      >
                        {ty.ctaText}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h2
                      className="break-words"
                      style={textCss(s.title)}
                    >
                      {q.title}
                    </h2>

                    <p
                      className="break-words"
                      style={textCss(s.subtitle)}
                    >
                      {q.subtitle}
                    </p>

                    <div
                      className="flex flex-col"
                      style={{ gap: s.options.optionSpacing }}
                    >
                      {q.options.map((o) => (
                        <Option
                          key={o.id}
                          o={o}
                          st={s}
                          layout={s.options.layout}
                          selected={(answers[q.id] || []).includes(o.id)}
                          onClick={() => pick(o.id)}
                        />
                      ))}
                    </div>

                    {q.comments && (
                      <textarea
                        rows={3}
                        placeholder="Additional comments"
                        value={comments[q.id] || ''}
                        onChange={(e) =>
                          setComments({
                            ...comments,
                            [q.id]: e.target.value,
                          })
                        }
                        className="mt-3 w-full outline-none transition focus:ring-2 focus:ring-indigo-200"
                        style={{
                          ...boxCss(s.comment),
                          borderRadius: 12,
                          padding: 10,
                          resize: 'none',
                        }}
                      />
                    )}

                    <div className="mt-4" style={row(s.cta)}>
                      <button
                        style={btnCss(s.cta)}
                        onClick={submit}
                      >
                        {q.submitText}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-slate-400">
        Live mobile preview · Changes appear instantly
      </p>
    </div>
  )
}
