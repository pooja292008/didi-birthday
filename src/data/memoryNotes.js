const stories = [
  'The little moment that became funnier every time someone retold it.',
  'The day everyone looked around and knew we were exactly where we needed to be.',
  'A quiet memory, but somehow one of the warmest.',
  'The photo we love because it feels exactly like her.',
  'One of those ordinary days that became family history.',
];

export const memoryNotes = Array.from({ length: 30 }, (_, index) => ({
  id: `note-${index + 1}`,
  title: `Memory we never want to forget ${index + 1}`,
  story: stories[index % stories.length],
}));
