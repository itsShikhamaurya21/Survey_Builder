import { uid } from './utils'
const F = 'Inter, system-ui, sans-serif'
const text = (o = {}) => ({ color: '#1c1917', font: F, size: 16, weight: 400, bold: false, italic: false, underline: false, align: 'left', mt: 0, mb: 0, ml: 0, mr: 0, ...o })
const box = (o = {}) => ({ borderColor: '#d6d3d1', color: '#1c1917', bg: '#ffffff', borderWidth: 1, font: F, size: 15, weight: 400, italic: false, align: 'left', ...o })
const btn = (o = {}) => ({ full: true, border: '#0f766e', color: '#ffffff', bg: '#0f766e', font: F, size: 16, bold: true, italic: false, height: 46, width: 200, borderWidth: 1, tl: 10, tr: 10, bl: 10, br: 10, align: 'center', mt: 14, mb: 0, ml: 0, mr: 0, ...o })
export const newQuestion = (n) => ({
  id: uid(), title: `Question ${n}`, subtitle: 'Pick the answer that fits best.',
  options: ['Option A', 'Option B', 'Option C'].map((t) => ({ id: uid(), text: t })),
  comments: false, logic: [], submitText: n === 1 ? 'Next' : 'Submit',
})
export const defaults = {
  content: {
    questions: [newQuestion(1)],
    thankYouEnabled: true,
    thankYou: { media: null, title: 'Thank you!', subtitle: 'Your feedback helps us improve.', ctaText: 'Visit our site', redirect: 'url', url: 'https://example.com' },
  },
  styles: {
    appearance: { bg: '#fffdf8', tl: 22, tr: 22, bl: 22, br: 22, delay: 0, backdropColor: '#0c0a09', backdropOpacity: 0.55 },
    title: text({ size: 20, weight: 700, mb: 4 }),
    subtitle: text({ size: 14, color: '#78716c', mb: 14 }),
    options: { layout: 'radio', height: 44, bulletSpacing: 10, optionSpacing: 8, radius: 10 },
    selected: box({ borderColor: '#0f766e', bg: '#ccfbf1', color: '#134e4a', borderWidth: 2, weight: 600 }),
    unselected: box(),
    comment: box({ size: 14 }),
    cta: btn(),
    cross: { enabled: true, style: 'circle', customIcon: null, color: '#44403c', fill: '#f5f5f4', stroke: '#d6d3d1', size: 28, mt: 0, mb: 0, ml: 0, mr: 0 },
    tyTitle: text({ size: 24, weight: 700, align: 'center', mb: 6 }),
    tySubtitle: text({ size: 14, color: '#78716c', align: 'center', mb: 8 }),
    tyImage: { width: 120, height: 120, mt: 0, mb: 12, ml: 0, mr: 0 },
    tyButton: btn(),
  },
}
