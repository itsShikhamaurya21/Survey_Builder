
import { readDataURL } from '../utils'

// INPUT STYLING
export const inp =
  'w-full min-h-10 min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-indigo-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'

// BUTTON STYLING
export const ghostBtn =
  'min-h-10 cursor-pointer rounded-lg px-3 text-sm font-medium text-slate-500 transition-all hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-30'

export const addBtn =
  'min-h-10 cursor-pointer self-start rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 px-4 py-2 text-sm font-semibold text-indigo-600 transition-all hover:border-indigo-500 hover:bg-indigo-100'

export const h4 =
  'mt-3 text-sm font-bold tracking-tight text-slate-700'

// SMALL INPUT
const sm = `${inp} max-w-[55%] lg:max-w-[200px]`

// FONT OPTIONS
export const FONTS = [
  ['Inter, system-ui, sans-serif', 'Inter'],
  ['Arial, sans-serif', 'Arial'],
  ['Georgia, serif', 'Georgia'],
  ['"Courier New", monospace', 'Courier New'],
  ['"Trebuchet MS", sans-serif', 'Trebuchet MS'],
  ['Verdana, sans-serif', 'Verdana'],
]

// SELECT COMPONENT
const Select = ({ value, onChange, options, num }) => (
  <select
    className={`${sm} cursor-pointer`}
    value={value}
    onChange={(e) =>
      onChange(num ? Number(e.target.value) : e.target.value)
    }
  >
    {options.map((o) => {
      const [v, l] = Array.isArray(o) ? o : [o, o]

      return (
        <option key={v} value={v}>
          {l}
        </option>
      )
    })}
  </select>
)

// REUSABLE CONTROL COMPONENT
export function Control({ type, value, onChange, options }) {
  switch (type) {
    case 'color':
      return (
        <input
          className="h-10 w-14 cursor-pointer rounded-xl border border-slate-200 bg-white p-1 transition hover:border-indigo-400"
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )

    case 'num':
      return (
        <input
          className={`${inp} w-24`}
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      )

    case 'range':
      return (
        <div className="flex items-center gap-3">
          <input
            className="w-32 cursor-pointer accent-indigo-600"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
          />
          <span className="min-w-10 rounded-lg bg-indigo-50 px-2 py-1 text-center text-xs font-semibold text-indigo-700">
            {Math.round(value * 100)}%
          </span>
        </div>
      )

    case 'check':
      return (
        <button
          type="button"
          role="switch"
          aria-checked={!!value}
          aria-label="Toggle setting"
          onClick={() => onChange(!value)}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${
            value ? 'bg-indigo-600' : 'bg-slate-300'
          }`}
        >
          <span
            className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-300 ${
              value ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      )

    case 'font':
      return (
        <Select value={value} onChange={onChange} options={FONTS} />
      )

    case 'weight':
      return (
        <Select
          num
          value={value}
          onChange={onChange}
          options={[300, 400, 500, 600, 700, 800]}
        />
      )

    case 'select':
      return (
        <Select
          value={value}
          onChange={onChange}
          options={options}
        />
      )

    case 'align':
      return (
        <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-white">
          {['left', 'center', 'right'].map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={value === a}
              className={`min-h-10 flex-1 px-3 text-xs font-semibold capitalize transition-all ${
                value === a
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-500 hover:bg-indigo-50 hover:text-indigo-600'
              }`}
              onClick={() => onChange(a)}
            >
              {a}
            </button>
          ))}
        </div>
      )

    case 'image':
      return (
        <span className="flex max-w-[240px] flex-wrap items-center gap-2">
          <input
            className="min-w-0 max-w-[170px] text-xs text-slate-500 file:mr-2 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:font-semibold file:text-indigo-600 hover:file:bg-indigo-100"
            type="file"
            accept="image/*,.svg"
            onChange={async (e) => {
              if (e.target.files[0]) {
                onChange(await readDataURL(e.target.files[0]))
              }
            }}
          />

          {value && (
            <button
              type="button"
              className="text-xs font-semibold text-red-500 hover:text-red-700"
              onClick={() => onChange(null)}
            >
              Clear
            </button>
          )}
        </span>
      )

    default:
      return (
        <input
          className={sm}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )
  }
}

// FIELD COMPONENT
export const Field = ({ label, children }) => (
  <label className="flex flex-wrap items-center justify-between gap-3 py-1">
    <span className="text-[13px] font-semibold text-slate-600">
      {label}
    </span>

    {children}
  </label>
)

// COLLAPSIBLE SECTION
export const Section = ({ title, children, open }) => (
  <details
    className="group mb-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 open:border-indigo-200 open:shadow-md"
    open={open}
  >
    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 text-sm font-bold text-slate-800 transition-colors hover:bg-indigo-50/50 [&::-webkit-details-marker]:hidden">

      <span>{title}</span>

      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-all group-open:rotate-180 group-open:bg-indigo-100 group-open:text-indigo-600">
        ↓
      </span>

    </summary>

    <div className="flex flex-col gap-4 border-t border-slate-100 px-4 pb-4 pt-4">
      {children}
    </div>
  </details>
)
