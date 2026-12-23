# Cairo Through Time | القاهرة عبر الزمن

A boat trip on the Nile while Cairo changes on the bank, in twelve painted scenes from 641 to tonight.

**Sail: https://rhazem13.github.io/cairo-through-time/**

رحلة بمركب على النيل، والقاهرة بتتغير على الضفة في ١٢ مشهد، من خيمة سنة ٦٤١ لحد الليلة.

This is my own project. It runs in the browser, on phones and desktops, in Arabic and English.

## How it is made

- Plain JavaScript modules and Vite. The river, its reflections and the change from one era to the next are drawn with WebGL, without a 3D library.
- The twelve scenes are painted by code when the page opens. They are not image files.
- Every era has its own tune, instruments, maqam and street sounds, all made in code with the Web Audio API.
- The history comes from the works listed on the page under "Sources". [RESEARCH.md](RESEARCH.md) records where they disagree and which one the story follows.
- The landmarks of each era are gathered on one bank for the story. These are not their real places, and the page says so.

`src/bank` holds the painting and the river, `src/data` the story, its sources and the pictures, `src/ui` the words and the line of years, and `src/sound.js` the music.

## Run it

```bash
npm ci
npm run dev
npm test
npm run build    # static files in dist/
```

## Credits

The "then and now" pictures in `public/images` are not mine. They come from Wikimedia Commons, and `src/data/images.js` and the page list the author, date, licence and source of each one. The old pictures are in the public domain or CC0. The new photographs, by Djehouty, R Prazeres and Marwa elchazly, are under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) and were cropped and resized.

Fonts: Fustat and Lalezar, under the SIL Open Font License 1.1.

Code, design and sound © 2026 Hazem Ragab.
