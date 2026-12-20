# How to edit this portfolio (simple English)

All text lives in `src/content.js`. The design lives in `src/components`.

## Add or change project images

1. Open the folder of the project: `src/assets/projects/<id>/`
   The ids are: `inertis`, `veracity`, `ephemeris`, `qubit-telemetry`.
2. Drop your image in it (jpg, jpeg, png or webp). Keep it under about 1600 px wide.
3. Name it with a number first, for example `05-heatmap.jpg`. The numbers set the order.
   The words after the number become the caption ("Heatmap").
4. The file called `00-cover.jpg` is the cover of the project.
5. Refresh the page. The image is in the gallery. No code change.
6. To remove an image, delete the file.

Your original big images stay untouched in `public/media`.

## Add a demo video

Videos are not bundled in the site. Two ways (in `src/content.js`, inside the project):

    video: {
      local: '/media/<id>/demo.mp4',   // a file you put in public/media/<id>/
      drive: 'https://drive.google.com/file/d/FILEID/view?usp=sharing',
    },

- Put the mp4 in `public/media/<id>/demo.mp4` and set `local`.
- If the local file is missing, the site opens the Google Drive preview instead.
- Do not commit a file bigger than 50 MB. Use the `drive` link for big videos.
- Qubit Telemetry has `video: null` on purpose (no video).

## Add a live link (or change a link)

Each project has a `links` object:

    links: {
      github: 'https://github.com/Udaykiran1111/Veracity',
      demo: 'https://drive.google.com/file/d/.../view?usp=sharing',
      live: '',
    },

A button only shows when its link is not empty. To add a live site, fill `live`:

    live: 'https://veracity.example.com',

The buttons are "View code" (github), "Watch demo" (demo) and "Live site" (live).

## Change the font

The whole site uses one font: `--font-main` in `src/index.css`. It is Montserrat now.
If you own Sackers Gothic or Engravers Gothic, read `src/assets/fonts/README.md`.

## Run it, check it, push it

    npm install          # first time only
    npm run dev          # open the address it prints
    npm run build        # must finish with no errors
    git add -A
    git commit -m "Your message"
    git push origin main

If the push is rejected: `git pull --rebase origin main`, then push again. Vercel deploys by itself after a push.
