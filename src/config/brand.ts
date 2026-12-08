import redSeaReefImg from '../assets/images/kbana_red_sea_reef_1796732831407.jpg';
import deckCrewImg from '../assets/images/kbana_deck_crew_1796732831472.jpg';

export const BRAND_IMAGES = {
  // Real photographs extracted from KBANA brand manual PDF
  tigerShark: '/images/manual/tiger-shark.jpg',
  mantaRay: '/images/manual/manta-ray.jpg',
  seaTurtle: '/images/manual/sea-turtle.jpg',
  snowboardPeak: '/images/manual/snowboard-peak.jpg',
  desertDunes: '/images/manual/desert-dunes.jpg',
  mountainHike: '/images/manual/mountain-hike.jpg',
  diverSchool: '/images/manual/diver-school.jpg',
  alpineClouds: '/images/manual/alpine-clouds.jpg',
  jungleTrain: '/images/manual/jungle-train.jpg',
  // Supplemental high-res editorial scenes
  redSeaReef: redSeaReefImg,
  deckCrew: deckCrewImg,
} as const;

export const BRAND_COPY = {
  heroHeadline: 'No sabemos quedarnos quietos.',
  heroSubheadline:
    'Hay gente que viaja para descansar. Nosotros viajamos porque no sabemos quedarnos quietos.',
  manifestoIntro:
    'KBANA es un movimiento, una comunidad para los que sienten que siempre hay algo allá afuera esperando ser vivido.',
  manifestoActions:
    'Para los que necesitan moverse. Salir. Explorar. Competir. Bailar. Conocer gente. Perderse un poco y volver con una historia nueva.',
  manifestoMix:
    'Creamos viajes que mezclan aventura, deporte, naturaleza y vida social. Destinos increíbles, experiencias fuera de lo común y una comunidad de gente que comparte las mismas ganas de estar allá afuera.',
  manifestoClosing:
    'No seguimos rutas. Las creamos. No viajamos para desconectar. Viajamos para conectar. Con el lugar. Con el cuerpo. Con otros. Con nosotros mismos.',
  manifestoTagline: 'Diseñado para perderse, no para encajar.',
  actionWords: ['Salir.', 'Explorar.', 'Competir.', 'Bailar.'] as const,
  vowelLessTokens: ['MNTN', 'ADVNTR', 'XPLR', 'FRDM'] as const,
} as const;
