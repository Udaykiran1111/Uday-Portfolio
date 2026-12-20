// Builds the media list of a project.
// Images are picked up automatically from src/assets/projects/<id>/ (sorted by
// file name; 00-cover.* is the cover). The demo video, if any, comes first.
const files = import.meta.glob('/src/assets/projects/*/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

// "02-plan-ground-track.jpg" -> "Plan ground track"
const captionOf = (path) => {
  const name = path.split('/').pop().replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '');
  if (name.toLowerCase() === 'cover') return 'Overview';
  const text = name.replace(/[-_]+/g, ' ').trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const cache = {};

function imagesOf(project) {
  const prefix = `/src/assets/projects/${project.slug}/`;
  return Object.keys(files)
    .filter((path) => path.startsWith(prefix))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path) => ({
      type: 'image',
      src: files[path],
      caption: captionOf(path),
      alt: `${project.title}: ${captionOf(path)}`,
      cover: /\/00-cover\./i.test(path),
    }));
}

// { images, cover, video, gallery, chapter }
//   gallery: every item (video first)   chapter: the four items on the main page
export default function projectMedia(project) {
  if (cache[project.slug]) return cache[project.slug];
  const images = imagesOf(project);
  const cover = images.find((item) => item.cover) ?? images[0] ?? null;
  const video = project.video && {
    type: 'video',
    poster: cover?.src,
    local: project.video.local,
    drive: project.video.drive,
    src: cover?.src,
    caption: 'Demo video',
    alt: `${project.title} demo video`,
  };
  const gallery = video ? [video, ...images] : images;
  const chapter = video
    ? [video, ...images.filter((item) => item !== cover).slice(0, 3)]
    : images.slice(0, 4);
  const result = { images, cover, video, gallery, chapter };
  cache[project.slug] = result;
  return result;
}
