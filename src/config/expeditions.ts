import type { Destination2027 } from '../components/RegistrationSection';

export const EXPEDITION_SPECS = [
  { label: 'Destino', value: 'Mar Rojo, Egipto' },
  { label: 'Formato', value: 'Expedición & Vida a bordo' },
  { label: 'Nivel', value: 'Open Water / Advanced' },
  { label: 'Plazas', value: 'Grupo reducido' },
] as const;

export const ITINERARY_STAGES = [
  {
    index: '01',
    location: 'RAS MOHAMMED · TIRAN',
    title: 'Arrecifes verticales y coral blando',
    description:
      'Paredes verticales cubiertas de coral blando, jardines someros y aguas cristalinas con más de 30 metros de visibilidad en los puntos más vivos del Mar Rojo.',
  },
  {
    index: '02',
    location: 'VIDA A BORDO · 7 DÍAS',
    title: 'Inmersiones del amanecer a la noche',
    description:
      'Dejamos tierra firme para vivir una semana de buceo intenso, vida a bordo y grupo reducido, exprimiendo cada inmersión desde las primeras luces hasta las nocturnas.',
  },
  {
    index: '03',
    location: 'SS THISTLEGORM · SATAYA',
    title: 'Delfines en libertad y pecios históricos',
    description:
      'Encuentros cercanos con delfines en libertad, tortugas, vida pelágica e inmersiones míticas en pecios cargados de historia submarina.',
  },
] as const;

export const EXPERIENCE_PILLARS = [
  {
    number: '01',
    title: 'Grupos con buena vibra',
    description:
      'Viajamos en grupos reducidos de buceadores con ganas de compartir mar, charlas de cubierta y cero postureo. Tanto si vienes por tu cuenta como en pareja o con amigos, encajas desde el primer briefing.',
  },
  {
    number: '02',
    title: 'Inmersiones seleccionadas',
    description:
      'Diseñamos cada ruta buscando la mejor ventana del día en cada punto: paredes de coral vivo, pecios históricos, nocturnas y zonas de paso de delfines y pelágicos.',
  },
  {
    number: '03',
    title: 'Todo organizado para que solo te preocupes de bucear',
    description:
      'Barco vida a bordo, pensión completa, traslados locales, botellas, plomos y logística del grupo coordinados de principio a fin. Tú te encargas de ajustar el chaleco.',
  },
] as const;

export const UPCOMING_EXPEDITIONS: Array<{
  code: string;
  status: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  targetDestination: Destination2027;
  specs: Array<{ label: string; value: string }>;
}> = [
  {
    code: 'Expedición · Ex-02',
    status: 'Próximamente · Lista prioritaria',
    title: 'Ex-02: Nuevo destino en preparación',
    subtitle: 'No sabemos quedarnos quietos y ya estamos trazando la siguiente ruta.',
    description:
      'Estamos cerrando fechas, barco y los mejores puntos de inmersión para la segunda expedición KBANA. Si quieres enterarte antes de que abramos plazas públicas en Instagram —y asegurar tu sitio antes de que vuelen—, déjanos tus datos en el formulario.',
    ctaLabel: 'Unirme a la lista prioritaria',
    targetDestination: 'Raja Ampat',
    specs: [
      { label: 'Destino', value: 'Raja Ampat / Por confirmar' },
      { label: 'Fechas', value: 'Primera mitad 2027' },
      { label: 'Acceso', value: 'Prioridad inscritos en lista' },
    ],
  },
  {
    code: 'Expedición · Ex-03',
    status: 'En radar · Edición avanzada',
    title: 'Ex-03: Ruta Pelágica & Corrientes',
    subtitle: 'Para los que buscan azul profundo, corrientes y encuentros inolvidables.',
    description:
      'Una expedición pensada para buceadores con ganas de dar un paso más: inmersiones a la deriva, bajadas en el azul y puntos remotos lejos de las rutas masificadas. Muy pronto compartiremos el itinerario completo con la comunidad.',
    ctaLabel: 'Quiero que me avisen',
    targetDestination: 'Puedo ir a los dos',
    specs: [
      { label: 'Nivel', value: 'Advanced / Especialidad Profunda' },
      { label: 'Estilo', value: 'Aventura & Vida pelágica' },
      { label: 'Estado', value: 'Abriendo interés' },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    index: '01',
    question: '¿Qué titulación de buceo necesito para venir a una expedición?',
    answer:
      'Para la mayoría de nuestras expediciones pedimos al menos certificación Open Water Diver (de cualquier certificadora reconocida: SSI, PADI, FEDAS, etc.) y seguro de buceo en vigor. En rutas con inmersiones más profundas o con corriente recomendamos tener el Advanced (o sacártelo con nosotros durante el viaje). Si tienes dudas sobre tu nivel o llevas tiempo sin bucear, escríbenos y lo vemos juntos.',
  },
  {
    index: '02',
    question: '¿Puedo apuntarme si viajo solo o sola?',
    answer:
      '¡Totalmente! De hecho, más de la mitad de la gente que se suma a KBANA viene por su cuenta. El espíritu de estas expediciones es justamente crear grupo desde el primer día, compartir barco, inmersiones y cenas, y volver con amigos nuevos para el siguiente viaje.',
  },
  {
    index: '03',
    question: '¿El viaje incluye el alquiler del equipo de buceo?',
    answer:
      'Cada expedición tiene su ficha detallada, pero por defecto el paquete base cubre el alojamiento/barco, traslados internos, botellas, plomos y todas las inmersiones guiadas. Si no tienes equipo propio o prefieres viajar ligero, puedes alquilar el equipo completo o piezas sueltas en destino a precio cerrado para el grupo.',
  },
  {
    index: '04',
    question: '¿Están incluidos los vuelos en el precio de la expedición?',
    answer:
      'Normalmente los vuelos internacionales no están incluidos para que cada viajero tenga libertad de salir desde su ciudad o alargar días por su cuenta. Eso sí, te pasamos los vuelos recomendados en los que viaja el grupo y coordinamos la llegada para que todos coincidamos en el traslado al barco o al alojamiento.',
  },
  {
    index: '05',
    question: '¿Cómo funciona la reserva a través del formulario?',
    answer:
      'Rellenar el formulario aquí mismo en la página («En la valija van las aletas») no te compromete a pagar nada en el momento. Sirve para reservar tu lugar en la lista de interesados, saber si apuntás a Mar Rojo o Raja Ampat en 2027 y escribirte por WhatsApp, Mail o Instagram con fechas, itinerario detallado y pasos para confirmar tu plaza.',
  },
  {
    index: '06',
    question: 'No soy buceador/a o mi pareja no bucea, ¿puede venir?',
    answer:
      'Dependiendo del destino y del barco, en varias expediciones tenemos plazas para acompañantes que quieran hacer snorkel, disfrutar de los fondeos, playas y la vida a bordo sin necesidad de bajar con botella. Indícalo en el formulario y te confirmamos disponibilidad para la ruta elegida.',
  },
] as const;
