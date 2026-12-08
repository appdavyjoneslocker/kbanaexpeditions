export const REGISTRATION_FORM_URL = 'https://forms.gle/pb69LnHe7iMqQnGXA';
export const INSTAGRAM_URL = 'https://instagram.com/kbanaexpeditions';
export const INSTAGRAM_HANDLE = '@kbanaexpeditions';

/**
 * Pegá acá las URLs de tus vídeos subidos a Cloudinary (ej:
 * 'https://res.cloudinary.com/TU_CLOUD/video/upload/v123456/hero.mp4').
 * Mientras estén vacías (''), la web usará automáticamente los vídeos locales.
 * Cuando pegues una URL de Cloudinary, se aplican optimizaciones automáticas
 * (f_auto, q_auto, resolución adaptada y recorte sin audio para el Hero).
 */
export const CLOUDINARY_URLS = {
  // Vídeo principal (Pecios & Delfines — en Cloudinary se recorta directo a 3.6s–12.6s sin audio)
  video1_pecios_y_hero:
    'https://res.cloudinary.com/radwtyeb/video/upload/VID_20261205_181929_352.mp4',
  // Vídeo 27/11 (Cápsula 01)
  video2_27_11:
    'https://res.cloudinary.com/radwtyeb/video/upload/VID_20261205_181906_270.mp4',
  // Vídeo Vida a bordo (Cápsula 02)
  video3_a_bordo:
    'https://res.cloudinary.com/radwtyeb/video/upload/VID_20261205_182114_021.mp4',
} as const;

function buildVideoSource(
  cloudinaryUrl: string,
  fallbackLocalSrc: string,
  cloudinaryTransforms: string
): { src: string; isCloudinary: boolean } {
  const trimmed = cloudinaryUrl.trim();
  if (!trimmed) {
    return { src: fallbackLocalSrc, isCloudinary: false };
  }

  const uploadMarker = '/video/upload/';
  if (trimmed.includes('res.cloudinary.com') && trimmed.includes(uploadMarker)) {
    const [prefix, rest] = trimmed.split(uploadMarker);
    // Avoid duplicating transforms if user already pasted a transformed Cloudinary URL
    const firstSegment = rest.split('/')[0] ?? '';
    const alreadyHasTransforms =
      firstSegment.includes(',') ||
      /^(f_|q_|w_|h_|so_|eo_|ac_|c_)/.test(firstSegment);

    const optimizedUrl = alreadyHasTransforms
      ? trimmed
      : `${prefix}${uploadMarker}${cloudinaryTransforms}/${rest}`;

    return { src: optimizedUrl, isCloudinary: true };
  }

  return { src: trimmed, isCloudinary: false };
}

const heroSource = buildVideoSource(
  CLOUDINARY_URLS.video1_pecios_y_hero,
  '/assets/aistudio/VID_20261205_181929_352_ef7f6dea.mp4',
  'so_3.6,eo_12.6,ac_none,w_1080,f_auto,q_auto'
);

const capsule1Source = buildVideoSource(
  CLOUDINARY_URLS.video2_27_11,
  '/assets/aistudio/VID_20261205_181906_270_1d963642.mp4',
  'w_720,f_auto,q_auto'
);

const capsule2Source = buildVideoSource(
  CLOUDINARY_URLS.video3_a_bordo,
  '/assets/aistudio/VID_20261205_182114_021_c0db9b5a.mp4',
  'w_720,f_auto,q_auto'
);

const capsule3Source = buildVideoSource(
  CLOUDINARY_URLS.video1_pecios_y_hero,
  '/assets/aistudio/VID_20261205_181929_352_ef7f6dea.mp4',
  'w_720,f_auto,q_auto'
);

export const MEDIA_ASSETS = {
  // Hero background loop (trimmed server-side when using Cloudinary, or seeked 3.6s–12.6s locally)
  heroVideo: {
    src: heroSource.src,
    poster: '/images/posters/hero-poster.webp',
    isTrimmedStream: heroSource.isCloudinary,
    startTime: 3.6,
    endTime: 12.6,
    label: 'Ex-01 Mar Rojo · Arrecifes y Pecios',
  },
  // Vertical 9:16 experience reels (ordered: 27/11 -> Vida a bordo -> Pecios)
  reels: [
    {
      id: 'reel-manifesto',
      shortLabel: '01 · 27/11',
      title: '27/11 · No sabemos quedarnos quietos',
      caption: 'El origen de KBANA Expeditions antes de zarpar hacia el Mar Rojo.',
      src: capsule1Source.src,
      poster: '/images/posters/capsule-2711-poster.webp',
      startTime: 0,
    },
    {
      id: 'reel-liveaboard',
      shortLabel: '02 · A BORDO',
      title: 'Vida a bordo · Mar Rojo',
      caption: 'Delfines en libertad, inmersiones nocturnas y noches de guitarra en cubierta.',
      src: capsule2Source.src,
      poster: '/images/posters/capsule-abordo-poster.webp',
      startTime: 0,
    },
    {
      id: 'reel-wrecks',
      shortLabel: '03 · PECIOS',
      title: 'Pecios & Arrecifes · Egipto',
      caption: 'Exploración del SS Thistlegorm y jardines de coral en el norte del Mar Rojo.',
      src: capsule3Source.src,
      poster: '/images/posters/capsule-pecios-poster.webp',
      startTime: 0,
    },
  ],
} as const;
