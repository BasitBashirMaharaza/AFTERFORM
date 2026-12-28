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
npm run build   # Type-check, regenerate bundles and package the entire site into dist/
npm test        # Build dist/ and run Chrome browser checks against that deployment output
npm run preview # Serve the repository at http://localhost:4173
```

## Deploy

Vercel uses `vercel.json`: framework **Other**, build command **npm run build**, output directory **dist**. The build packages the homepage, service bundle, tools, contact card, images, fonts and films into that directory. No server-side framework or rewrite rules are needed. Failed deployments do not replace the last successful production deployment.

The generated component files in `generated/` are included, so a checkout can also be served directly with `npm run preview`. After changing React components or styles, run `npm ci` and `npm run build` before deployment.

## Media

Playback is enabled in media.js. All included videos are H.264 MP4 with the metadata at the beginning for streaming.

- Afterform-Launch.mp4 is the narrated full-screen film.
- teaser.mp4 is the muted hero hover preview.
- film0.mp4 through film3.mp4 are Fitbit Air, Nothing Headphone, AirTag and Pharos respectively.
- preview0.mp4 through preview3.mp4 are their small muted previews.

The films load on demand. The main page does not download the full film files on initial load. Hero previews stay muted. Clicking the circular play button starts the narrated film without player controls. Tap or press Escape to exit.

The current proposed contact address is studiosafterform@gmail.com.

## Reference

Dynamic Frame Layout by @oeneco: https://21st.dev/@oeneco/components/dynamic-frame-layout. Adapted from the component supplied in the brief, using the repository's own images and videos. Grid videos are muted, load only on interaction, and stay still under reduced motion.
