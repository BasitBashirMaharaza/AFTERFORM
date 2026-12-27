# Afterform

Studio website with a narrated launch film, muted hero preview, four portfolio films, a dynamic discipline grid and a digital contact card.

## Homepage and service views

The homepage scrolls directly from the hero to the 3 × 3 dynamic frame layout. Hovering a frame expands its row and column. On small screens the frames form a touch-friendly list.

Launch films, Web design and Development each open their own view after clicking a frame. Motion contains the original Afterimage scroll sequence; it is never mounted on the homepage. Art direction, Interaction and Studio have their own views. Tools opens the existing playground, and Contact leads to the homepage contact section. Browser Back/Forward and direct hash links are supported.

## Development

```sh
npm ci
npm run dev
```

The React/TypeScript component lives in `components/ui/dynamic-frame-layout.tsx`, following the supplied @oeneco reference. `components/ui` is the shared component directory used by shadcn, with aliases in `tsconfig.json`, Vite and `components.json`. Styles live in `src/services.css`, which imports Tailwind's theme and utilities without resetting the existing website styles.

`src/main.tsx` mounts the grid into the existing site and renders service views into a separate main element. Existing branding, contact, footer and film players remain in the original static files.

```sh
npm run build   # Type-check and regenerate the static JS/CSS bundles
npm test        # Chrome browser navigation, media, responsive and reduced-motion checks
npm run preview # Serve the repository at http://localhost:4173
```

## Deploy

Deploy the repository root as a static site. The generated production files in `generated/` are included, so an unchanged checkout can be served directly. After changing React components or styles, run `npm ci` and `npm run build` before deployment. No server-side framework or rewrite rules are needed.

## Media

Playback is enabled in media.js. All included videos are H.264 MP4 with the metadata at the beginning for streaming.

- Afterform-Launch.mp4 is the narrated full-screen film.
- teaser.mp4 is the muted hero hover preview.
- film0.mp4 through film3.mp4 are Fitbit Air, Nothing Headphone, AirTag and Pharos respectively.
- preview0.mp4 through preview3.mp4 are their small muted previews.

The films load on demand. The main page does not download the full film files on initial load. Hero previews stay muted. Clicking the circular play button starts the narrated film without player controls. Tap or press Escape to exit.

The current proposed contact address is hello@afterform.studio.

## Reference

Dynamic Frame Layout by @oeneco: https://21st.dev/@oeneco/components/dynamic-frame-layout. Adapted from the component supplied in the brief, using the repository's own images and videos. Grid videos are muted, load only on interaction, and stay still under reduced motion.
