
import { Control, Field, Section } from './Field'

const M = [
  ['mt', 'Margin top', 'num'],
  ['mb', 'Margin bottom', 'num'],
  ['ml', 'Margin left', 'num'],
  ['mr', 'Margin right', 'num'],
]

const TEXT = [
  ['color', 'Text color', 'color'],
  ['font', 'Font family', 'font'],
  ['size', 'Font size', 'num'],
  ['weight', 'Font weight', 'weight'],
  ['bold', 'Bold', 'check'],
  ['italic', 'Italic', 'check'],
  ['underline', 'Underline', 'check'],
  ['align', 'Alignment', 'align'],
  ...M,
]

const BOX = [
  ['borderColor', 'Border color', 'color'],
  ['color', 'Text color', 'color'],
  ['bg', 'Background color', 'color'],
  ['borderWidth', 'Border width', 'num'],
  ['font', 'Font family', 'font'],
  ['size', 'Font size', 'num'],
  ['weight', 'Font weight', 'weight'],
  ['italic', 'Italic', 'check'],
  ['align', 'Alignment', 'align'],
]

const BTN = [
  ['full', 'Full width button', 'check'],
  ['border', 'Border color', 'color'],
  ['color', 'Text color', 'color'],
  ['bg', 'Background color', 'color'],
  ['font', 'Font family', 'font'],
  ['size', 'Font size', 'num'],
  ['bold', 'Bold', 'check'],
  ['italic', 'Italic', 'check'],
  ['height', 'Button height', 'num'],
  ['width', 'Button width', 'num'],
  ['borderWidth', 'Border width', 'num'],
  ['tl', 'Radius top left', 'num'],
  ['tr', 'Radius top right', 'num'],
  ['bl', 'Radius bottom left', 'num'],
  ['br', 'Radius bottom right', 'num'],
  ['align', 'Alignment', 'align'],
  ...M,
]

const SECTIONS = [
  [
    'Appearance',
    'appearance',
    [
      ['bg', 'Background color', 'color'],
      ['tl', 'Radius top left', 'num'],
      ['tr', 'Radius top right', 'num'],
      ['bl', 'Radius bottom left', 'num'],
      ['br', 'Radius bottom right', 'num'],
      ['delay', 'Animation delay (seconds)', 'num'],
      ['backdropColor', 'Backdrop color', 'color'],
      ['backdropOpacity', 'Backdrop opacity', 'range'],
    ],
  ],
  ['Question title', 'title', TEXT],
  ['Subtitle', 'subtitle', TEXT],
  [
    'Option list',
    'options',
    [
      [
        'layout',
        'Option layout',
        'select',
        [
          ['radio', 'Radio buttons'],
          ['checkbox', 'Checkboxes'],
          ['filled', 'Filled cards'],
          ['alt', 'Alternative layout'],
        ],
      ],
      ['height', 'Option height', 'num'],
      ['bulletSpacing', 'Bullet spacing', 'num'],
      ['optionSpacing', 'Option spacing', 'num'],
      ['radius', 'Corner radius', 'num'],
    ],
  ],
  ['Selected option', 'selected', BOX],
  ['Unselected option', 'unselected', BOX],
  ['Additional comment', 'comment', BOX],
  ['CTA button', 'cta', BTN],
  [
    'Cross button',
    'cross',
    [
      ['enabled', 'Enable close button', 'check'],
      [
        'style',
        'Cross style',
        'select',
        [
          ['classic', 'Classic'],
          ['circle', 'Circle'],
          ['square', 'Square'],
          ['thin', 'Thin'],
        ],
      ],
      ['customIcon', 'Custom icon', 'image'],
      ['color', 'Cross color', 'color'],
      ['fill', 'Fill color', 'color'],
      ['stroke', 'Stroke color', 'color'],
      ['size', 'Icon size', 'num'],
      ...M,
    ],
  ],
  ['Thank you title', 'tyTitle', TEXT],
  ['Thank you subtitle', 'tySubtitle', TEXT],
  [
    'Thank you image',
    'tyImage',
    [
      ['width', 'Image width', 'num'],
      ['height', 'Image height', 'num'],
      ...M,
    ],
  ],
  ['Thank you button', 'tyButton', BTN],
]

export default function StylingTab({ cfg, update }) {
  return (
    <div className="flex flex-col gap-3 pb-6">
      <div className="mb-1">
        <h2 className="text-lg font-bold tracking-tight text-slate-800">
          Customize appearance
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Personalize colors, typography, spacing and button styles.
          Changes are reflected instantly in the preview.
        </p>
      </div>

      {SECTIONS.map(([title, key, fields], i) => (
        <Section key={key} title={title} open={i === 0}>
          <div className="flex flex-col gap-3 py-1">
            {fields.map(([f, label, type, options]) => (
              <Field key={f} label={label}>
                <Control
                  type={type}
                  options={options}
                  value={cfg.styles[key][f]}
                  onChange={(v) =>
                    update(['styles', key, f], v)
                  }
                />
              </Field>
            ))}
          </div>
        </Section>
      ))}
    </div>
  )
}
