// The demo video (if any) comes first, followed by the screenshots.
export default function projectMedia(project) {
  const images = project.images.map((image, i) => ({
    ...image,
    type: 'image',
    alt: `${project.title} screenshot ${i + 1}`,
  }));
  const video = project.video && {
    ...project.video,
    type: 'video',
    caption: 'Demo video',
    alt: `${project.title} demo video`,
  };
  const media = video ? [video, ...images] : images;
  return media.length ? media : [{ type: 'image', src: null, caption: '' }];
}
