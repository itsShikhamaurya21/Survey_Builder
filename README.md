# Survey Campaign Builder

A React + Vite app to configure a survey campaign (Content and Styling tabs) with a live mobile preview that updates instantly, no save button.

## Setup
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Tech stack
React 18, JavaScript, Vite, Tailwind CSS v4 (utility classes, `@tailwindcss/vite`), lottie-web (Lottie thank-you media).

## Folder structure
```
src/
  index.css            # Tailwind import + pop animation
  App.jsx              # tabs + single config state (setIn/getIn immutable updates)
  defaults.js          # initial content + style config
  utils.js             # path helpers, style-object -> CSS mappers
  components/
    Field.jsx          # reusable Control / Field / Section
    ContentTab.jsx     # intro, per-question editor (options, logic, comments), thank you
    StylingTab.jsx     # config-driven styling sections
    Preview.jsx        # phone preview: questions, logic jumps, cross, thank you
```

## Notes
- Changing "Number of survey pages" adds/removes Question sections and keeps existing ones.
- Options: minimum 2, add/delete freely. Logic is a working mock: "If option X, go to Question N / end".
- Thank-you media accepts PNG, JPG, JPEG, GIF and Lottie (.json). Custom cross icon accepts any image.
- Use the pills above the phone to jump to any question or the thank-you page; "Replay" re-runs the display delay.

## Deployment
Live link: [https://surveybuilder-lac.vercel.app](https://surveybuilder-lac.vercel.app/)
github link: https://github.com/itsShikhamaurya21/Survey_Builder


