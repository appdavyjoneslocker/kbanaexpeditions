export const REGISTRATION_FORM_URL = 'https://forms.gle/pb69LnHe7iMqQnGXA';
export const INSTAGRAM_URL = 'https://instagram.com/kbanaexpeditions';
export const INSTAGRAM_HANDLE = '@kbanaexpeditions';

/**
 * Clean media registry ready for production export.
 * Replace any path below with `/videos/video1.mp4`, `/videos/video2.mp4`, etc.
 * if hosting external MP4 exports outside `/assets/aistudio/`.
 */
export const MEDIA_ASSETS = {
  // Hero background loop (starts at 3.5s to jump straight into Red Sea reef & wreck footage)
  heroVideo: {
    src: '/assets/aistudio/VID_20261205_181929_352_ef7f6dea.mp4', // placeholder alias: video1.mp4
    startTime: 3.6,
    endTime: 12.6,
    label: 'Ex-01 Mar Rojo · Arrecifes y Pecios',
  },
  // Featured expedition preview loop (underwater dolphins, divers, boat deck)
  expeditionVideo: {
    src: '/assets/aistudio/VID_20261205_182114_021_c0db9b5a.mp4', // placeholder alias: video2.mp4
    startTime: 3.6,
    endTime: 22.0,
    label: 'Ex-01 · Vida a bordo y delfines',
  },
  // Vertical 9:16 experience reels (ordered: 27/11 -> Vida a bordo -> Pecios)
  reels: [
    {
      id: 'reel-manifesto',
      shortLabel: '01 · 27/11',
      title: '27/11 · No sabemos quedarnos quietos',
      caption: 'El origen de KBANA Expeditions antes de zarpar hacia el Mar Rojo.',
      src: '/assets/aistudio/VID_20261205_181906_270_1d963642.mp4', // video3.mp4
      startTime: 0,
    },
    {
      id: 'reel-liveaboard',
      shortLabel: '02 · A BORDO',
      title: 'Vida a bordo · Mar Rojo',
      caption: 'Delfines en libertad, inmersiones nocturnas y noches de guitarra en cubierta.',
      src: '/assets/aistudio/VID_20261205_182114_021_c0db9b5a.mp4', // video2.mp4
      startTime: 0,
    },
    {
      id: 'reel-wrecks',
      shortLabel: '03 · PECIOS',
      title: 'Pecios & Arrecifes · Egipto',
      caption: 'Exploración del SS Thistlegorm y jardines de coral en el norte del Mar Rojo.',
      src: '/assets/aistudio/VID_20261205_181929_352_ef7f6dea.mp4', // video1.mp4
      startTime: 0,
    },
  ],
} as const;
