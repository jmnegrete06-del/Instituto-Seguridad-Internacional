export const WHATSAPP_MAIN = '573008949904';
export const WHATSAPP_MEDELLIN = '573154607799';

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const MARQUEE_ITEMS = [
  'Inscripciones abiertas',
  'Práctica en polígono',
  'Cursos de vigilante, escolta, supervisor y medios tecnológicos',
  'Escríbanos por WhatsApp y reserve su cupo',
];

export interface AnnouncementItem {
  title: string;
  description: string;
}

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    title: 'Inscripciones abiertas',
    description:
      'Reserve su cupo escribiendo por WhatsApp. Le indicamos requisitos y fechas de inicio.',
  },
  {
    title: 'Práctica en polígono',
    description:
      'La formación incluye entrenamiento práctico, no solo clases teóricas.',
  },
  {
    title: 'Sedes en Colombia',
    description:
      'ISI también tiene sedes fuera de Valledupar. Consulte la más cercana a usted.',
  },
];

export type CourseId =
  | 'vigilante'
  | 'escolta'
  | 'supervisor'
  | 'medios-tecnologicos';

export interface CourseItem {
  id: CourseId;
  title: string;
  number: string;
  summary: string;
  topics: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export const COURSES: CourseItem[] = [
  {
    id: 'vigilante',
    number: '01',
    title: 'Vigilante',
    summary: 'Para quien quiere proteger instalaciones y controlar accesos.',
    topics: [
      'Control de accesos y rondas',
      'Prevención de riesgos y reacción ante emergencias',
      'Normas y deberes del servicio de vigilancia',
    ],
    ctaLabel: 'Preguntar por Vigilante',
    whatsappMessage: 'Hola, quiero información del curso de Vigilante',
  },
  {
    id: 'escolta',
    number: '02',
    title: 'Escolta',
    summary: 'Para quien quiere proteger personas, vehículos y mercancías.',
    topics: [
      'Protección de personas y desplazamientos',
      'Seguridad de vehículos y carga',
      'Práctica en polígono',
    ],
    ctaLabel: 'Preguntar por Escolta',
    whatsappMessage: 'Hola, quiero información del curso de Escolta',
  },
  {
    id: 'supervisor',
    number: '03',
    title: 'Supervisor',
    summary: 'Para quien ya conoce el oficio y quiere liderar equipos.',
    topics: [
      'Coordinación del personal y de los puestos',
      'Control de calidad del servicio',
      'Liderazgo y manejo de novedades',
    ],
    ctaLabel: 'Preguntar por Supervisor',
    whatsappMessage: 'Hola, quiero información del curso de Supervisor',
  },
  {
    id: 'medios-tecnologicos',
    number: '04',
    title: 'Medios tecnológicos',
    summary: 'Para quien quiere trabajar con cámaras, alarmas y monitoreo.',
    topics: [
      'Operación de cámaras y circuitos cerrados',
      'Alarmas y centrales de monitoreo',
      'Protocolos de reporte y respuesta',
    ],
    ctaLabel: 'Preguntar por Medios tecnológicos',
    whatsappMessage: 'Hola, quiero información del curso de Medios tecnológicos',
  },
];

export interface CampusItem {
  city: string;
  label?: string;
  address: string;
  phones?: string;
  isCurrent?: boolean;
  primaryLinkLabel: string;
  primaryLinkUrl: string;
  secondaryLinkLabel: string;
  secondaryLinkUrl: string;
}

export const CAMPUSES: CampusItem[] = [
  {
    city: 'Valledupar, Cesar',
    label: 'Esta sede',
    address: 'Calle 17 # 15-79, barrio La Granja, al lado de Radio Guatapurí.',
    phones: 'Tel. 300 894 9904 · 313 695 1184',
    isCurrent: true,
    primaryLinkLabel: 'Cómo llegar',
    primaryLinkUrl:
      'https://www.google.com/maps/search/?api=1&query=Calle+17+%2315-79+Valledupar',
    secondaryLinkLabel: 'WhatsApp',
    secondaryLinkUrl: buildWhatsAppUrl(
      WHATSAPP_MAIN,
      'Hola, quiero información de la sede Valledupar'
    ),
  },
  {
    city: 'Medellín, Antioquia',
    label: 'Sede principal',
    address: 'Carrera 64C # 48-113, Suramericana.',
    phones: 'Tel. 315 460 7799',
    primaryLinkLabel: 'Cómo llegar',
    primaryLinkUrl:
      'https://www.google.com/maps/search/?api=1&query=Carrera+64C+%2348-113+Medell%C3%ADn',
    secondaryLinkLabel: 'WhatsApp',
    secondaryLinkUrl: buildWhatsAppUrl(
      WHATSAPP_MEDELLIN,
      'Hola, quiero información de la sede Medellín'
    ),
  },
  {
    city: 'Popayán, Cauca',
    address: 'Carrera 6 # 24N-40, barrio Los Hoyos.',
    primaryLinkLabel: 'Cómo llegar',
    primaryLinkUrl:
      'https://www.google.com/maps/search/?api=1&query=Carrera+6+%2324N-40+Popay%C3%A1n',
    secondaryLinkLabel: 'Consultar',
    secondaryLinkUrl: buildWhatsAppUrl(
      WHATSAPP_MAIN,
      'Hola, quiero información de la sede Popayán'
    ),
  },
  {
    city: 'Ibagué, Tolima',
    address: 'Carrera 8 # 18-11.',
    primaryLinkLabel: 'Cómo llegar',
    primaryLinkUrl:
      'https://www.google.com/maps/search/?api=1&query=Carrera+8+%2318-11+Ibagu%C3%A9',
    secondaryLinkLabel: 'Consultar',
    secondaryLinkUrl: buildWhatsAppUrl(
      WHATSAPP_MAIN,
      'Hola, quiero información de la sede Ibagué'
    ),
  },
  {
    city: 'Pitalito, Huila',
    address: 'Carrera 8 # 8A-54.',
    primaryLinkLabel: 'Cómo llegar',
    primaryLinkUrl:
      'https://www.google.com/maps/search/?api=1&query=Carrera+8+%238A-54+Pitalito',
    secondaryLinkLabel: 'Consultar',
    secondaryLinkUrl: buildWhatsAppUrl(
      WHATSAPP_MAIN,
      'Hola, quiero información de la sede Pitalito'
    ),
  },
  {
    city: 'Bello, Antioquia',
    address: 'Dirección por confirmar.',
    primaryLinkLabel: 'Ver Instagram',
    primaryLinkUrl: 'https://www.instagram.com/isisedebello/',
    secondaryLinkLabel: 'Consultar',
    secondaryLinkUrl: buildWhatsAppUrl(
      WHATSAPP_MAIN,
      'Hola, quiero información de la sede Bello'
    ),
  },
];
