# Digital Memory Book

This is a React + Vite memory-book website built as a birthday gift. It has no backend, no database, no login, and no admin panel.

## Where To Edit Content

- Photos: place gallery photos in `public/assets/photos`.
- Portraits: place hero and portrait images in `public/assets/portraits`.
- Family photos: place family images in `public/assets/family`.
- Scrapbook photos: place scrapbook images in `public/assets/scrapbook`.
- Videos: place video files and thumbnail images in `public/assets/videos`.
- Music: place one music file in `public/assets/music` and update `src/data/profile.js`.
- Gallery memories: edit `src/data/gallery.js`.
- Family stories: edit `src/data/family.js`.
- Dreams: edit `src/data/dreams.js`.
- Messages: edit `src/data/messages.js`.
- Videos: edit `src/data/videos.js`.
- Letter: edit `src/data/letter.js`.
- Scrapbook pages: edit `src/data/scrapbook.js`.
- The 30 memory notes: edit `src/data/memoryNotes.js`.

The current data uses replaceable filenames such as `memory-01.jpg`, `sister-portrait.jpg`, and `birthday-song.mp3`. Add files with those names or update the paths in the data files.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
