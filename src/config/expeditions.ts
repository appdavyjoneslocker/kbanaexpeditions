import type { Destination2027 } from '../components/RegistrationSection';

export const EXPERIENCE_PILLARS = [
  {
    number: '01',
    title: 'Grupos con buena vibra',
    description:
      'Viajamos en grupos reducidos de buzos con ganas de compartir mar, charlas de cubierta y cero pose. Tanto si venís por tu cuenta como en pareja o con amigos, encajás desde el primer briefing.',
  },
  {
    number: '02',
    title: 'Inmersiones seleccionadas',
    description:
      'Diseñamos cada ruta buscando el mejor momento del día en cada punto: paredes de coral vivo, pecios históricos, nocturnas y zonas de paso de delfines y pelágicos.',
  },
  {
    number: '03',
    title: 'Todo organizado para que solo te preocupes de bucear',
    description:
      'Barco vida a bordo, pensión completa, traslados locales, tanques, plomos y logística del grupo coordinados de principio a fin. Vos te encargás de ajustar el chaleco.',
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
    title: 'Mar Rojo - Egipto',
    subtitle: 'Brothers, Daedalus & Elphinstone',
    description:
      'La ruta más salvaje del Mar Rojo. Tres arrecifes legendarios, paredes que se pierden en el azul, corrientes intensas y la posibilidad de encontrarnos cara a cara con grandes tiburones. Una expedición diseñada para buceadores experimentados que buscan emociones fuertes y encuentros submarinos difíciles de olvidar.',
    ctaLabel: 'Quiero saberlo primero',
    targetDestination: 'Mar Rojo',
    specs: [
      { label: 'Nivel recomendado', value: 'Advanced / Especialidad Profunda' },
      { label: 'Estilo de expedición', value: 'Vida a bordo' },
      { label: 'Fecha tentativa', value: '24 de abril al 1 de mayo' },
    ],
  },
  {
    code: 'Expedición · Ex-03',
    status: 'Próximamente · Lista prioritaria',
    title: 'Raja Ampat - Indonesia',
    subtitle: 'Ruta central, Dampier Strait & Fam Islands',
    description:
      'El corazón de la biodiversidad marina del planeta. Islas cubiertas de selva, jardines de coral infinitos, mantarrayas y enormes bancos de peces. Una expedición para quienes sueñan con explorar uno de los últimos grandes paraísos naturales, tanto por encima como por debajo del agua.',
    ctaLabel: 'Quiero saberlo primero',
    targetDestination: 'Raja Ampat',
    specs: [
      { label: 'Nivel recomendado', value: '30 buceos' },
      { label: 'Estilo de expedición', value: 'Island hopping' },
      { label: 'Fecha tentativa', value: 'Del 23 al 29 de mayo' },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    index: '01',
    question: '¿Qué certificación de buceo necesito para sumarme a una expedición?',
    answer:
      'Para la mayoría de nuestras expediciones pedimos al menos certificación Open Water Diver (de cualquier certificadora reconocida: SSI, PADI, NAUI, etc.) y seguro de buceo vigente. En rutas con inmersiones más profundas o con corriente recomendamos tener el Advanced (o sacarlo con nosotros durante el viaje). Si tenés dudas sobre tu nivel o hace tiempo que no buceás, escribinos y lo vemos juntos.',
  },
  {
    index: '02',
    question: '¿Puedo anotarme si viajo solo o sola?',
    answer:
      '¡Obvio! De hecho, más de la mitad de la gente que se suma a KBANA viene por su cuenta. El espíritu de estas expediciones es justamente armar grupo desde el primer día, compartir barco, inmersiones y cenas, y volver con amigos nuevos para el próximo viaje.',
  },
  {
    index: '03',
    question: '¿El viaje incluye el alquiler del equipo de buceo?',
    answer:
      'Cada expedición tiene su ficha detallada, pero por defecto el paquete base cubre el alojamiento/barco, traslados internos, tanques, plomos y todas las inmersiones guiadas. Si no tenés equipo propio o preferís viajar liviano, podés alquilar el equipo completo o piezas sueltas en destino a precio cerrado para el grupo.',
  },
  {
    index: '04',
    question: '¿Están incluidos los vuelos en el precio de la expedición?',
    answer:
      'Normalmente los vuelos internacionales no están incluidos para que cada viajero tenga libertad de salir desde su ciudad o sumar días por su cuenta. Eso sí, te pasamos los vuelos recomendados en los que viaja el grupo y coordinamos la llegada para coincidir en el traslado al barco o al alojamiento.',
  },
  {
    index: '05',
    question: '¿Cómo funciona la reserva a través del formulario?',
    answer:
      'Completar el formulario acá mismo en la página no te compromete a pagar nada en el momento. Sirve para reservar tu lugar en la lista de interesados, saber si apuntás a Mar Rojo o Raja Ampat en 2027 y escribirte por WhatsApp, Mail o Instagram con fechas, itinerario detallado y pasos para confirmar tu cupo.',
  },
  {
    index: '06',
    question: 'No soy buzo o mi pareja no bucea, ¿puede venir?',
    answer:
      'Dependiendo del destino y del barco, en varias expediciones tenemos lugares para acompañantes que quieran hacer snorkel y disfrutar de los fondeos, playas y la vida a bordo sin necesidad de bajar con tanque. Indicalo en el formulario y te confirmamos disponibilidad para la ruta elegida.',
  },
] as const;
