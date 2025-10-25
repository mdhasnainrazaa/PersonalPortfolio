# Portfolio (React)

- Install: `npm install`
- Dev: `npm start`
- Build: `npm run build`
- Preview build: `npm run preview`

## Customize
- Update profile and content in `src/data/content.js`.
- Replace images in `src/assets/`.
- Colors: edit CSS variables in `src/styles/variables.css`.
- Dark mode: toggled with the button in the header, stored in `localStorage`.
- Sections: edit files in `src/sections/`.
- Accessibility: semantic sections, labeled controls, focusable buttons, alt text.

## Notes
- Smooth scroll for internal links is handled in `src/App.jsx`.
- Images use `loading="lazy"` where appropriate.
- Fully responsive via CSS grid utilities in `src/styles/global.css`.
