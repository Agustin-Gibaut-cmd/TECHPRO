export interface HeroSlide {
  readonly title: string;
  readonly subtitle: string;
}

export interface Feature {
  readonly title: string;
  readonly description: string;
}

export interface Step {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    title: 'Gestion integral de ordenes de reparacion',
    subtitle: 'Controla ingreso, diagnostico, reparacion y entrega en un solo flujo.',
  },
  {
    title: 'Control de inventario y repuestos en tiempo real',
    subtitle: 'Stock minimo, alertas y consumo por orden de trabajo.',
  },
  {
    title: 'Trazabilidad completa para todo el equipo',
    subtitle: 'Administradores, tecnicos y clientes con informacion clara.',
  },
];

export const FEATURES: readonly Feature[] = [
  {
    title: 'Recepcion y ordenes de reparacion',
    description: 'Alta de equipos, diagnostico, estados en tiempo real e historial tecnico.',
  },
  {
    title: 'Inventario y repuestos',
    description: 'Stock minimo, alertas, movimientos y vinculacion a ordenes.',
  },
  {
    title: 'Clientes y equipos',
    description: 'Ficha centralizada y consulta transparente del estado.',
  },
  {
    title: 'Presupuestos y caja',
    description: 'Presupuestos detallados y control de ingresos.',
  },
  {
    title: 'Roles y permisos',
    description: 'Acceso diferenciado para administrador, tecnico y recepcion.',
  },
  {
    title: 'Reportes y metricas',
    description: 'Tiempos, productividad, repuestos y rentabilidad.',
  },
];

export const WORKFLOW_STEPS: readonly Step[] = [
  { number: '1', title: 'Ingreso y diagnostico', description: 'Registra el equipo y su falla.' },
  { number: '2', title: 'Presupuesto y asignacion', description: 'Define costos y tecnico responsable.' },
  { number: '3', title: 'Reparacion y stock', description: 'Descuenta repuestos automaticamente.' },
  { number: '4', title: 'Entrega y reporte', description: 'Control de calidad y cierre.' },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Es seguro para mis datos?',
    answer: 'Si, la informacion se protege con autenticacion y permisos por rol.',
  },
  {
    question: 'Puedo controlar el stock?',
    answer: 'Si, con alertas de reposicion y movimientos por orden.',
  },
  {
    question: 'Sirve para varios roles?',
    answer: 'Si, administrador, tecnico y recepcion tienen accesos diferenciados.',
  },
  {
    question: 'Es facil de implementar?',
    answer: 'Si, se puede levantar con Docker o entorno local.',
  },
];
