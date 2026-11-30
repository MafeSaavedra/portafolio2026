import aplicacionClinica from '../assets/AplicacionClinica.jpeg'
import bloomora from '../assets/bloomora.png'
import wakeupSeguimiento from '../assets/Seguimientoswakeup.png'
import serverlessEtl from '../assets/Serverless.png'
import demoMmbVideo from '../assets/DemoMMBcentral.mp4'
import demoWakeupVideo from '../assets/DemoWakeupSeguimiento.mp4'

/** Mensaje del toast al pulsar «Código» en proyectos con código privado. */
export const PROJECT_PRIVATE_CODE_TOAST =
  'Este proyecto forma parte de una aplicación empresarial privada, por lo que el código fuente no puede ser compartido públicamente debido a acuerdos de confidencialidad'

const projects = [
  {
    id: 1,
    title: 'Plataforma clínica MMB Barranquilla 2026',
    description:
      'Plataforma clínica para fisioterapia con más de 12 módulos especializados en valoración y seguimiento de pacientes.',
    descriptionBullets: [
      '✔ Gestión clínica y trazabilidad en tiempo real',
      '✔ QR conectado a base de datos',
      '✔ Flujos adaptados para profesionales de salud',
    ],
    bulletsCheck: true,
    stack: ['React', 'Supabase', 'Firebase', 'JavaScript'],
    image: aplicacionClinica,
    imageAlt: 'Captura del panel de la plataforma clínica MMB',
    demo: '#',
    demoVideo: demoMmbVideo,
    code: '#',
    codePrivate: true,
  },
  {
    id: 2,
    title: 'Bloomora – App de organización personal',
    description:
      'Aplicación de productividad enfocada en organización consciente, metas y seguimiento visual de tareas.',
    descriptionBullets: [
      '✔ Metas y tareas conectadas',
      '✔ Subtareas y progreso visual',
      '✔ Diseño minimalista y enfocado en productividad',
    ],
    bulletsCheck: true,
    stack: ['React.js', 'Supabase', 'CSS'],
    image: bloomora,
    imageAlt: 'Capturas de la app Bloomora en dispositivos móviles',
    demo: 'https://bloomora-m.netlify.app/',
    demoLabel: 'Sitio Web',
    code: '#',
  },
  {
    id: 3,
    title: 'ETL Serverless en AWS',
    description:
      'Pipeline ETL serverless en AWS para integración y procesamiento de datos desde múltiples fuentes.',
    descriptionBullets: [
      '✔ Integración CSV, JSON, API y MySQL',
      '✔ Procesamiento con Lambda y Glue',
      '✔ Arquitectura cloud serverless en AWS',
    ],
    bulletsCheck: true,
    stack: [
      'AWS Lambda',
      'Amazon S3',
      'AWS Glue',
      'PySpark',
      'MySQL',
      'CloudFormation',
      'Step Functions',
      'ETL',
      'Data Engineering',
      'Serverless Architecture',
    ],
    image: serverlessEtl,
    imageAlt:
      'Diagrama y vista del pipeline ETL serverless en AWS del proyecto Data Clouders',
    demo: '#',
    code: '#',
  },
  {
    id: 4,
    title: 'Wakeup Seguimiento clínico',
    description:
      'Plataforma web para gestión y análisis de encuestas clínicas con estadísticas y seguimiento en tiempo real.',
    descriptionBullets: [
      '✔ Encuestas por sede',
      '✔ Dashboard en tiempo real',
      '✔ Seguimiento de pacientes',
      '✔ Reportes PDF, CSV y Excel',
      '✔ Responsive desktop y móvil',
    ],
    bulletsCheck: true,
    stack: ['React', 'Vite', 'JavaScript', 'Supabase', 'Node.js'],
    image: wakeupSeguimiento,
    imageAlt:
      'Capturas del sistema Wakeup Seguimiento clínico: dashboard y seguimiento de encuestas',
    demo: '#',
    demoVideo: demoWakeupVideo,
    code: '#',
    codePrivate: true,
  },
]

export default projects
