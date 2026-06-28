const captions = [
  'A day that still feels golden when we think about it.',
  'The kind of smile that made the whole room softer.',
  'One tiny moment, saved forever.',
  'Proof that ordinary days can become family treasure.',
  'A frame full of laughter, light, and love.',
  'The memory we return to whenever we miss this season.',
];

export const galleryItems = Array.from({ length: 30 }, (_, index) => {
  const number = index + 1;

  return {
    id: `memory-${number}`,
    title: `Memory ${number}`,
    caption: captions[index % captions.length],
    src: `/assets/photos/photo-${number}.jpg`,
    size: ['tall', 'standard', 'wide', 'standard', 'tall'][index % 5],
  };
});
