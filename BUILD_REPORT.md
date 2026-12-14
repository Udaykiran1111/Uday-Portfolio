# Build report

Updated after the fine-tuning round: new opening and scrolling.

Nothing has been committed, pushed or deployed. The resume PDF and your media files are unchanged.

## How to run it

```
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve that build
```

The last round used your own dev server at http://localhost:5173.

## Before you publish

1. **Your resume PDF disagrees with the site.** The site uses what you told me; the PDF was not touched.
   | Item | Site | Resume PDF |
   |---|---|---|
   | Email | vattikutiudaykiran11@gmail.com | vattikutuudaykiran@gmail.com |
   | B.Tech CGPA | 7.47 | 7.22 |
   | School | TSR School, Enkoor, May 2021, GPA 10/10 | Khammam, 2015-2021, 100% |
   | Internship and projects | removed / four new projects | old internship and projects |

   Please check the email in the PDF first: if it is mistyped, recruiters' mail will not reach you.
2. **Commit `public/media/`.** It is not in git yet. Without it the live site shows placeholders.

## What you must fill in

All of it is in `src/content.js`. Search for `TODO`.

- For each of Inertis, Veracity, Ephemeris, Qubit Telemetry: short text, problem, what I built, tech, results, links.
- A caption for every project screenshot.
- MongoDB certificate: verify link (the button appears when you add it).
- Dates for: Oracle Database@AWS certificate.
- Demo videos for Inertis and Qubit Telemetry (placeholders show now). Add as `video: { src, poster }`.

The SAP certificate expires on 23 April 2027 (from its Credly page).

## How scrolling works now

Measured from the reference and rebuilt in `src/lib/track.js`. On screens at least 1024 x 540,
all sections share one pinned screen and one pixel of scroll is one pixel of movement:

| Section | Arrives | What it does while there |
|---|---|---|
| Opening | logo on navy, slanted wipe, screen grows (about 2.3 s, once per load) | stays put |
| Profile | up, over the opening | text only; a short pause |
| Skills | up, pushing Profile out | columns arrive at different speeds |
| Big line | from the right | text travels over a still picture |
| Inertis, Ephemeris | up | pictures grow and fly past |
| Veracity, Qubit Telemetry | from the right | same |
| Project cards | up | cards arrive one after another |
| Certificates | from the right | fan opens |
| Training, Milestones | up, then sideways | |
| Education | up | red line draws |
| Contact | up, pushing Education out | scrolls to the footer |

Phones and small windows scroll vertically, with each section sliding up over the last.
Reduced motion gives an ordinary page with no opening, pinning or movement.

To change a section's direction or how long it stays, edit `enter`, `mode` or `hold` on its
`<Scene>` in `src/components/`.

Profile is text only. `public/media/me/udaypic.png` is not used (the file is still there).

## Checks run (last round)

Headless Chrome, one tab at a time: 1440x800, 1280x650, 390x780 phone emulation, reduced motion.

- Two full passes down and up in 60px steps, desktop and phone (about 3,500 steps): no uncovered
  screen area and no section moving further than the scroll did.
- Every chapter-drawer entry, four full-menu entries, all four project screens and Close.
- Resizing between desktop and phone, a direct project link, Esc, and keyboard Tab.
- No console errors, no broken images. Lint and build pass.
- The contact form was not submitted.

## Not tested

- A real phone, Safari or Firefox.
- Smoothness on your own graphics hardware (the headless browser renders without a GPU).
- The Vercel rewrite in `vercel.json` (needed for project links opened directly).
- Real delivery from the contact form.

## What still differs from the reference

- The opening is your photo and name, not a full-screen video, and it opens from navy, not red.
- Project chapters, the big line and the project screens use framed screenshots on flat navy
  where the reference uses full-bleed photos, so nothing is cropped.
- The leading-edge blocks are narrower and simpler than theirs, and do not show the next
  picture through them.
- The reference's story sections are loose photo collages that drift sideways. Yours has one
  sideways stretch (Training to Milestones), laid out as cards.
- Certificates use a Lando Norris style fan, which the Leclerc site does not have; the cards
  overlap less, so titles stay readable.
- Phones: the reference pins its big moments only. Yours also holds every section for the next to
  slide over it.
- Fonts are free ones (Antonio, Manrope).
- No language switcher, news cards, social icon row or corner button.

## Screenshots

In `_review/` (ignored by git). Start with `_review/side-by-side-v2/`. Frame walks are in
`_review/v2` (desktop), `v2l` (laptop), `v2p` (phone) and `reduced2`. The other folders are from the
earlier round and show the old design; you can delete them.
