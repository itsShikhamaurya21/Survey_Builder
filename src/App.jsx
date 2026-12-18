
import { useState } from 'react'
import { defaults } from './defaults'
import { getIn, setIn } from './utils'
import ContentTab from './components/ContentTab'
import StylingTab from './components/StylingTab'
import Preview from './components/Preview'

const tabBtn = (on) =>
  `flex-1 cursor-pointer border-b-2 px-3.5 py-3 transition-colors lg:flex-none lg:py-3 ${
    on
      ? 'border-blue-600 font-semibold text-blue-700'
      : 'border-transparent text-slate-500 hover:text-blue-600'
  }`

const barBtn = (on) =>
  `flex-1 cursor-pointer py-3.5 font-semibold transition-colors ${
    on
      ? 'text-blue-700 shadow-[inset_0_3px_#2563eb]'
      : 'text-slate-500 hover:text-blue-600'
  }`

export default function App() {
  const [tab, setTab] = useState('content')
  const [view, setView] = useState('edit')
  const [cfg, setCfg] = useState(defaults)

  const update = (path, v) =>
    setCfg((c) =>
      setIn(c, path, typeof v === 'function' ? v(getIn(c, path)) : v)
    )

  return (
    <div className="flex h-dvh flex-col bg-[#000a43] lg:grid lg:grid-cols-[minmax(320px,440px)_1fr]">

      {/* Editor Sidebar */}
      <aside
        className={`${
          view === 'preview' ? 'hidden' : 'flex'
        } min-h-0 flex-1 flex-col border-r border-blue-100/20 bg-[#f4f6ff] lg:flex`}
      >
        {/* Header */}
        <header className="border-b border-blue-100 bg-white px-4 pt-4">
          <div className="mb-4 flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-[#081aa3] to-[#312e81] text-xl font-bold text-white shadow-lg shadow-blue-900/20">
              S
            </div>

            <div>
              <h1 className="text-base font-bold tracking-tight text-[#000a43]">
                Survey Builder
              </h1>
              <p className="text-xs text-slate-500">
                Create your survey campaign
              </p>
            </div>
          </div>

          <nav className="flex gap-2">
            {['content', 'styling'].map((t) => (
              <button
                key={t}
                className={tabBtn(tab === t)}
                onClick={() => setTab(t)}
              >
                {t === 'content' ? 'Content' : 'Styling'}
              </button>
            ))}
          </nav>
        </header>

        {/* Editor Content */}
        <div className="flex-1 overflow-auto bg-[#f0f3ff] px-4 pb-10 pt-4">
          {tab === 'content' ? (
            <ContentTab cfg={cfg} update={update} />
          ) : (
            <StylingTab cfg={cfg} update={update} />
          )}
        </div>
      </aside>

      {/* Preview Area */}
      <main
        className={`${
          view === 'edit' ? 'hidden' : 'flex'
        } min-h-0 flex-1 items-start justify-center overflow-auto bg-gradient-to-br from-[#081aa3] via-[#000a43] to-[#0a0228] py-4 lg:flex lg:items-center lg:p-6`}
      >
        <Preview cfg={cfg} />
      </main>

      {/* Mobile Navigation */}
      <div className="flex border-t border-blue-100/20 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
        <button
          className={barBtn(view === 'edit')}
          onClick={() => setView('edit')}
        >
          Edit
        </button>

        <button
          className={barBtn(view === 'preview')}
          onClick={() => setView('preview')}
        >
          Preview
        </button>
      </div>
    </div>
  )
}
