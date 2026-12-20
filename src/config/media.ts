export const REGISTRATION_FORM_URL = 'https://forms.gle/pb69LnHe7iMqQnGXA';
export const INSTAGRAM_URL = 'https://instagram.com/kbanaexpeditions';
export const INSTAGRAM_HANDLE = '@kbanaexpeditions';

/**
 * URL de video en Cloudinary para el loop del Hero.
 * Se aplican optimizaciones automáticas (f_auto, q_auto, w_720 y recorte sin audio).
 */
export const CLOUDINARY_URLS = {
  // Video principal del Hero (en Cloudinary se recorta directo a 4.5s–12.6s sin audio)
  video1_pecios_y_hero:
    'https://res.cloudinary.com/radwtyeb/video/upload/VID_20261205_181929_352.mp4',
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
  '',
  'so_4.5,eo_12.6,ac_none,w_540,f_auto,q_auto:eco'
);

export const MEDIA_ASSETS = {
  // Hero background loop (trimmed server-side via Cloudinary 4.5s–12.6s)
  heroVideo: {
    src: heroSource.src,
    poster: '/images/posters/hero-poster.webp',
    isTrimmedStream: heroSource.isCloudinary,
    startTime: 4.5,
    endTime: 12.6,
    label: 'Ex-01 Mar Rojo · Arrecifes y Pecios',
  },
} as const;
