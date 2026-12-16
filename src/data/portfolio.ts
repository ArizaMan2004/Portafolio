// CUSTOMIZE: Edit identity, links, project details, screenshots and translations here.
// Only list verified facts: every number, language and tool below is something real and demonstrable.
export type Project = { id: string; title: string; category: string; type: string; status: string; subtitle: string; description: string; challenge: string; solution: string; tags: string[]; image: string; domain: string }
type Experience = { role: string; company: string; period: string; description: string }
export type RescuePlan = { id: string; name: string; price: string; timing: string; featured: boolean; items: string[]; cta: string }
export type ServiceIcon = 'system' | 'app' | 'bot' | 'wrench'
type PortfolioData = {
  name: string; fullName: string; initials: string; role: string; subtitle: string; location: string; email: string; github: string; brand: string; resumeUrl: string; inquiryUrl: string; rescueUrl: string;
  metadata: { title: string; description: string };
  nav: { work: string; services: string; rescue: string; experience: string; stack: string; contact: string; resume: string; open: string; close: string; home: string; mainLabel: string; mobileLabel: string; language: string };
  hero: { availability: string; eyebrow: string; heading: string; headingAccent: string; primary: string; secondary: string; sideNote: string; windowTitle: string; previewStatus: string; previewFooter: string; stats: { value: string; label: string }[] };
  work: { eyebrow: string; title: string; description: string; filterLabel: string; filters: { id: string; label: string }[]; view: string; close: string; challenge: string; solution: string; imageFallback: string };
  projects: Project[];
  services: { eyebrow: string; title: string; description: string; items: { icon: ServiceIcon; title: string; text: string; points: string[] }[]; processLabel: string; process: { title: string; text: string }[] };
  rescue: { eyebrow: string; title: string; accent: string; description: string; problemsLabel: string; problems: string[]; plans: RescuePlan[]; featuredLabel: string; terms: string; stackNote: string };
  experience: { eyebrow: string; title: string; description: string; items: Experience[] };
  stack: { eyebrow: string; title: string; description: string; groups: { title: string; items: string[] }[] };
  contact: { eyebrow: string; title: string; accent: string; description: string; capabilities: string[]; cta: string; copy: string; copied: string; copyError: string; github: string };
  resume: { back: string; print: string; summary: string; experience: string; projects: string; tools: string; education: string; profile: string };
  footer: { copyright: string; note: string; back: string };
}

// CUSTOMIZE: Keep these verified details current. Project screenshot paths are set below per language.
const identity = { name: 'Jesús Ariza', fullName: 'Jesús Alberto Ariza Loyo', initials: 'JA', location: 'Remote · Worldwide', email: 'jesussdk2004@gmail.com', github: 'https://github.com/ArizaMan2004', brand: 'ariza-man', resumeUrl: '/resume', inquiryUrl: "mailto:jesussdk2004@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Let's%20Build%20It",
  // The prefilled body asks for what the diagnosis needs, saving one round of emails.
  rescueUrl: 'mailto:jesussdk2004@gmail.com?subject=' + encodeURIComponent('App Rescue — Free diagnosis') + '&body=' + encodeURIComponent('Built with (Lovable / Bolt / v0 / Cursor / other):\nWhat is broken:\nRepo or live link:\nDeadline:\n') }

// Tool names are the same in both languages; only the group titles are translated.
const tools = {
  languages: ['TypeScript', 'JavaScript', 'Python', 'HTML5', 'CSS3'],
  frontend: ['Next.js (App Router)', 'React 19', 'Tailwind CSS', 'shadcn/ui · Radix', 'Framer Motion', 'Recharts'],
  backend: ['Node.js', 'Firebase (Auth · Firestore · Admin)', 'Convex', 'Clerk', 'REST APIs & webhooks', 'Cloudinary'],
  automation: ['n8n', 'Python bots (CDP · nodriver)', 'Telegram & WhatsApp bots', 'OCR (Tesseract.js)', 'LLM APIs · Claude Code'],
  security: ['Server-side RBAC', 'HMAC-SHA256 · Web Crypto', 'Docker & Compose', 'Vercel', 'GitHub Actions CI', 'Git & GitHub'],
  design: ['Adobe Photoshop', 'Adobe Illustrator', 'CorelDRAW', 'Blender', 'UI/UX & prototyping'],
}
const projectTags = {
  smr: ['Next.js', 'TypeScript', 'Firebase', 'REST APIs', 'Tailwind CSS'],
  andry: ['Next.js', 'React', 'TypeScript', 'Firebase', 'PWA', 'Tailwind CSS'],
  lendloop: ['Next.js', 'Convex', 'Clerk', 'HMAC-SHA256', 'n8n', 'Docker'],
}

export const portfolio: Record<'en' | 'es', PortfolioData> = {
  en: {
    ...identity, role: 'Full-Stack Software Engineer', subtitle: 'I design, build and deploy custom web platforms, internal business systems and automations, from the database to the interface, for companies in any country.',
    metadata: { title: 'Jesús Ariza — Full-Stack Engineer · Custom Software', description: 'Custom business systems, web apps and automations, designed, built and deployed end to end. Remote, worldwide.' },
    nav: { work: 'Work', services: 'Services', rescue: 'App Rescue', experience: 'Experience', stack: 'Stack', contact: 'Let’s talk', resume: 'Résumé', open: 'Open menu', close: 'Close menu', home: 'Go to homepage', mainLabel: 'Main navigation', mobileLabel: 'Mobile navigation', language: 'Language' },
    hero: {
      availability: 'Available for new projects', eyebrow: 'CUSTOM SOFTWARE  /  FULL-STACK ENGINEERING', heading: 'Custom software,', headingAccent: 'built to run your business.', primary: 'View selected work', secondary: 'Start a project',
      sideNote: 'FROM FIRST IDEA.\nTO FINAL DEPLOY.', windowTitle: 'ariza-man / workspace', previewStatus: 'REMOTE · WORLDWIDE', previewFooter: 'FROM CONCEPT TO PRODUCTION',
      stats: [{ value: '2', label: 'B2B systems running in production' }, { value: '2022', label: 'Delivering work for clients since' }, { value: '48 h', label: 'Turnaround on critical fixes' }, { value: 'EN · ES', label: 'Bilingual communication' }],
    },
    work: { eyebrow: 'SELECTED WORK', title: 'Built for the real world.', description: 'Systems that run real operations every day, shaped by practical problems, clear design and careful engineering.', filterLabel: 'Filter projects', filters: [{ id: 'all', label: 'All work' }, { id: 'production', label: 'Production systems' }, { id: 'assessment', label: 'Technical assessment' }], view: 'Explore project', close: 'Close project details', challenge: 'The challenge', solution: 'The solution', imageFallback: 'PROJECT OVERVIEW' },
    projects: [
      { id: 'smr-laserprint', title: 'Sistema SMR LaserPrint', category: 'production', type: 'B2B SYSTEM / FULL-STACK', status: 'IN PRODUCTION', subtitle: 'Custom production, connected from quote to workshop.', description: 'Custom B2B system for a large-format printing, laser cutting and manufacturing business: quoting, inventory, workshop orders and payment reconciliation.', challenge: 'Quotes by square meter and material, inventory, workshop orders and payments lived in separate tools, which slowed every order and made errors easy.', solution: 'A dynamic quote engine, inventory and workshop order management, server-side role-based access, and automated payment reconciliation through the Binance Spot API.', tags: projectTags.smr, image: '', domain: 'Sistema SMR LaserPrint' },
      { id: 'andry-graphics', title: 'Andry Graphics', category: 'production', type: 'MANAGEMENT SYSTEM / FULL-STACK', status: 'IN PRODUCTION', subtitle: 'The whole business, from quote to payroll.', description: 'Management system for a graphic arts company: work orders, quotes, multi-currency payments, workshop, deliveries, payroll, expenses, inventory and analytics. Installable on mobile.', challenge: 'Run every area of a visual production company from one place, with payments in two currencies and a team working from the workshop floor on their phones.', solution: 'An installable web app (PWA) with role-based views, multi-currency billing with a live exchange rate, receipt OCR, Telegram alerts and an analytics dashboard, with every money calculation covered by automated tests.', tags: projectTags.andry, image: '', domain: 'Andry Graphics' },
      { id: 'lendloop', title: 'LendLoop', category: 'assessment', type: 'TECHNICAL ASSESSMENT / SECURITY', status: 'PROOF OF CONCEPT', subtitle: 'A security-focused engineering proof of concept.', description: 'A technical assessment built with Next.js, Convex and Clerk: serverless architecture, strict data minimization on public endpoints, server-side RBAC, signed HMAC-SHA256 webhooks and idempotent n8n + Docker workflows.', challenge: 'Implement the challenge with strict data minimization on public endpoints and authorization enforced on the server, never in the browser.', solution: 'A serverless Next.js, Convex and Clerk architecture with server-side RBAC, bidirectional HMAC-SHA256 signed webhooks, and idempotent workflows in n8n and Docker.', tags: projectTags.lendloop, image: '', domain: 'LendLoop' },
    ],
    services: {
      eyebrow: 'SERVICES', title: 'Software built around how you work.', description: 'No templates and no off-the-shelf compromises: each system is designed around your operations, your data and your team.',
      items: [
        { icon: 'system', title: 'Custom business systems', text: 'Internal platforms that replace spreadsheets and scattered tools: quoting, inventory, work orders, billing and payments in one place.', points: ['Role-based access', 'Multi-currency billing', 'Reports & dashboards'] },
        { icon: 'app', title: 'Web apps & SaaS products', text: 'From MVP to production: fast, secure web applications with authentication, payments and a clean, responsive interface.', points: ['Next.js & React', 'Auth & payments', 'Installable on mobile'] },
        { icon: 'bot', title: 'Automation & integrations', text: 'Bots, workflows and API integrations that remove repetitive work and connect the tools you already use.', points: ['n8n & Python', 'WhatsApp & Telegram bots', 'Webhooks & REST APIs'] },
        { icon: 'wrench', title: 'App rescue & hardening', text: 'Fix, secure and launch apps that got stuck, including apps built with AI tools like Lovable, Bolt or Cursor.', points: ['Deploy & auth fixes', 'Security rules', 'Delivered in 48 h'] },
      ],
      processLabel: 'HOW A PROJECT RUNS',
      process: [
        { title: 'Discovery', text: 'We map your workflow, data and goals, then agree on scope, timeline and a fixed price.' },
        { title: 'Design', text: 'Interface and data model are designed and approved before production code is written.' },
        { title: 'Build', text: 'Frequent demos on a live preview, so you see real progress instead of promises.' },
        { title: 'Launch & support', text: 'Deployment, handover documentation and support after launch.' },
      ],
    },
    rescue: {
      eyebrow: '48-HOUR APP RESCUE', title: 'Built your app with AI tools?', accent: 'I’ll get it working and launched.',
      description: 'Lovable, Bolt, v0 or Cursor got you 90% of the way. Now the deploy fails, login breaks, or payments never go through. I find what is actually broken, fix it, and hand it back working, at a fixed price.',
      problemsLabel: 'What I fix most often',
      problems: ['Deploy or build failing', 'Login and auth not working', 'Stripe payments and webhooks', 'Database open to anyone (Firebase / Supabase rules)', 'One AI fix breaks three other things', 'Env vars, domain and hosting setup'],
      featuredLabel: 'Most requested',
      plans: [
        { id: 'diagnosis', name: 'Free diagnosis', price: '$0', timing: '15 minutes', featured: false, items: ['I review your repo or a screen share', 'A clear list of what is broken and why', 'A fixed quote before any work starts'], cta: 'Book a free diagnosis' },
        { id: 'fix-sprint', name: 'Fix Sprint', price: '$150', timing: 'Delivered in 48 hours', featured: true, items: ['One blocking problem fixed', 'Deploy, auth, payments, database rules or a critical bug', 'Short write-up of what changed and why'], cta: 'Start a Fix Sprint' },
        { id: 'launch-pack', name: 'Launch Pack', price: '$300', timing: 'Delivered in 3–5 days', featured: false, items: ['Everything in Fix Sprint', 'Custom domain, auth and Stripe working end to end', 'Database rules and secrets locked down', 'Basic analytics to see your first users'], cta: 'Get launch-ready' },
      ],
      terms: '50% to start, 50% once you have seen it working. Remote and worldwide, with flexible hours for US, LATAM and EU clients.',
      stackNote: 'Next.js · React · TypeScript · Firebase · Supabase · Vercel · Stripe',
    },
    experience: { eyebrow: 'EXPERIENCE', title: 'Engineering and design, end to end.', description: 'Software engineering, automation and visual production, connected by one goal: systems that people rely on every day.', items: [
      { role: 'Full-Stack Developer & Systems Designer', company: 'Sistema SMR LaserPrint / Andry Graphics', period: 'Present', description: 'Designed, built and deployed both production systems. SMR LaserPrint: quoting, inventory, workshop orders, server-side roles and payment reconciliation. Andry Graphics: work orders, multi-currency payments, workshop, deliveries, payroll, expenses, inventory and analytics.' },
      { role: 'Full-Stack & Automation Engineer', company: 'Independent', period: '2023 – Present', description: 'Web applications, Python and Node.js bots and resilient workflows with n8n, Convex, Docker and LLM APIs, applying server-side RBAC, data minimization, HMAC-SHA256 signatures and idempotency.' },
      { role: 'Lead Brand & Production Designer', company: 'ariza-man', period: '2022 – 2026', description: 'Visual identities, vector work, UI/UX systems, pre-press and large-format production, turning client needs into production-ready work.' },
      { role: 'Systems Engineering · Final semester', company: 'UNEFA', period: 'In progress', description: 'Software architecture, systems modeling, teleprocessing, information security and systems auditing. Previously earned a Higher University Technician (TSU) degree.' },
    ] },
    stack: { eyebrow: 'THE TOOLKIT', title: 'From interface to infrastructure.', description: 'The languages, platforms and tools I use to take a product from concept to production, and keep it running.', groups: [
      { title: 'Programming languages', items: tools.languages }, { title: 'Frontend', items: tools.frontend }, { title: 'Backend, data & cloud', items: tools.backend },
      { title: 'Automation & AI', items: tools.automation }, { title: 'Security & DevOps', items: tools.security }, { title: 'Design, vector & 3D', items: tools.design },
    ] },
    contact: { eyebrow: 'START A PROJECT', title: 'Have an idea?', accent: 'Let’s make it real.', description: 'Tell me what your business needs. I’ll reply within one business day with questions, a proposed approach and a clear estimate. Architecture, design, code and deployment, handled end to end for clients in any country.', capabilities: ['Custom business systems', 'Web apps & SaaS', 'Automation & bots', 'App rescue'], cta: 'Let’s build it', copy: 'Copy email', copied: 'Email copied', copyError: 'Could not copy email', github: 'View GitHub' },
    resume: { back: 'Back to portfolio', print: 'Print / Save as PDF', summary: 'Profile', experience: 'Experience', projects: 'Selected projects', tools: 'Tools & technologies', education: 'Education', profile: 'Full-stack software engineer building custom business systems, web applications and automations. Two B2B systems in production covering quoting, inventory, orders, multi-currency payments and payroll. Works end to end, from data model and interface design to deployment and support, remotely with clients in any country.' },
    footer: { copyright: '© 2026 Jesús Ariza', note: 'Designed & built by ariza-man.', back: 'Back to top' },
  },
  es: {
    ...identity, location: 'Remoto · Global', role: 'Ingeniero de Software Full-Stack', subtitle: 'Diseño, desarrollo y despliego plataformas web a medida, sistemas internos de gestión y automatizaciones, desde la base de datos hasta la interfaz, para empresas de cualquier país.',
    metadata: { title: 'Jesús Ariza — Ingeniero Full-Stack · Software a medida', description: 'Sistemas de gestión a medida, aplicaciones web y automatizaciones, diseñados, desarrollados y desplegados de punta a punta. Remoto y global.' },
    nav: { work: 'Proyectos', services: 'Servicios', rescue: 'Rescate de apps', experience: 'Trayectoria', stack: 'Stack', contact: 'Hablemos', resume: 'Currículum', open: 'Abrir menú', close: 'Cerrar menú', home: 'Ir al inicio', mainLabel: 'Navegación principal', mobileLabel: 'Navegación móvil', language: 'Idioma' },
    hero: {
      availability: 'Disponible para nuevos proyectos', eyebrow: 'SOFTWARE A MEDIDA  /  INGENIERÍA FULL-STACK', heading: 'Software a medida,', headingAccent: 'hecho para operar tu negocio.', primary: 'Ver proyectos', secondary: 'Iniciar un proyecto',
      sideNote: 'DESDE LA PRIMERA IDEA.\nHASTA EL DESPLIEGUE.', windowTitle: 'ariza-man / espacio de trabajo', previewStatus: 'REMOTO · GLOBAL', previewFooter: 'DEL CONCEPTO A PRODUCCIÓN',
      stats: [{ value: '2', label: 'Sistemas B2B en producción' }, { value: '2022', label: 'Entregando trabajo a clientes desde' }, { value: '48 h', label: 'Para arreglos críticos' }, { value: 'EN · ES', label: 'Comunicación bilingüe' }],
    },
    work: { eyebrow: 'PROYECTOS DESTACADOS', title: 'Hechos para el mundo real.', description: 'Sistemas que operan negocios reales todos los días, creados a partir de problemas concretos, diseño claro e ingeniería cuidadosa.', filterLabel: 'Filtrar proyectos', filters: [{ id: 'all', label: 'Todos' }, { id: 'production', label: 'Sistemas en producción' }, { id: 'assessment', label: 'Prueba técnica' }], view: 'Explorar proyecto', close: 'Cerrar detalles del proyecto', challenge: 'El reto', solution: 'La solución', imageFallback: 'VISTA DEL PROYECTO' },
    projects: [
      { id: 'smr-laserprint', title: 'Sistema SMR LaserPrint', category: 'production', type: 'SISTEMA B2B / FULL-STACK', status: 'EN PRODUCCIÓN', subtitle: 'Producción a medida, conectada desde la cotización hasta el taller.', description: 'Sistema B2B a medida para una empresa de impresión de gran formato, corte láser y manufactura: cotizaciones, inventario, órdenes de taller y conciliación de pagos.', challenge: 'Las cotizaciones por metro cuadrado y material, el inventario, las órdenes de taller y los pagos vivían en herramientas separadas, lo que frenaba cada pedido y facilitaba los errores.', solution: 'Cotizador dinámico, gestión de inventario y órdenes de taller, control de acceso por roles en el servidor y conciliación automatizada de pagos mediante Binance Spot API.', tags: projectTags.smr, image: '', domain: 'Sistema SMR LaserPrint' },
      { id: 'andry-graphics', title: 'Andry Graphics', category: 'production', type: 'SISTEMA DE GESTIÓN / FULL-STACK', status: 'EN PRODUCCIÓN', subtitle: 'Todo el negocio, de la cotización a la nómina.', description: 'Sistema de gestión para una empresa de artes gráficas: órdenes de trabajo, presupuestos, cobros en varias monedas, taller, entregas, nómina, gastos, inventario y estadísticas. Instalable en el móvil.', challenge: 'Operar todas las áreas de una empresa de producción visual desde un solo lugar, con cobros en dos monedas y un equipo que trabaja desde el taller con el teléfono.', solution: 'Una aplicación web instalable (PWA) con vistas por rol, facturación en varias monedas con tasa de cambio en vivo, lectura de comprobantes por OCR, avisos por Telegram y panel de estadísticas, con todos los cálculos de dinero cubiertos por pruebas automáticas.', tags: projectTags.andry, image: '', domain: 'Andry Graphics' },
      { id: 'lendloop', title: 'LendLoop', category: 'assessment', type: 'PRUEBA TÉCNICA / SEGURIDAD', status: 'PRUEBA DE CONCEPTO', subtitle: 'Una prueba de concepto de ingeniería centrada en seguridad.', description: 'Prueba técnica desarrollada con Next.js, Convex y Clerk: arquitectura serverless, minimización estricta de datos en endpoints públicos, RBAC en el servidor, webhooks firmados con HMAC-SHA256 y flujos idempotentes en n8n + Docker.', challenge: 'Resolver el reto con minimización estricta de datos en endpoints públicos y autorización aplicada en el servidor, nunca en el navegador.', solution: 'Arquitectura serverless con Next.js, Convex y Clerk, RBAC en el servidor, webhooks bidireccionales firmados con HMAC-SHA256 y flujos idempotentes en n8n y Docker.', tags: projectTags.lendloop, image: '', domain: 'LendLoop' },
    ],
    services: {
      eyebrow: 'SERVICIOS', title: 'Software construido según tu forma de trabajar.', description: 'Sin plantillas ni soluciones genéricas: cada sistema se diseña alrededor de tu operación, tus datos y tu equipo.',
      items: [
        { icon: 'system', title: 'Sistemas de gestión a medida', text: 'Plataformas internas que sustituyen hojas de cálculo y herramientas dispersas: cotizaciones, inventario, órdenes, facturación y cobros en un solo lugar.', points: ['Acceso por roles', 'Facturación multimoneda', 'Reportes y paneles'] },
        { icon: 'app', title: 'Aplicaciones web y SaaS', text: 'Del MVP a producción: aplicaciones web rápidas y seguras, con inicio de sesión, pagos e interfaz clara y adaptable.', points: ['Next.js y React', 'Autenticación y pagos', 'Instalable en el móvil'] },
        { icon: 'bot', title: 'Automatización e integraciones', text: 'Bots, flujos e integraciones por API que eliminan el trabajo repetitivo y conectan las herramientas que ya usas.', points: ['n8n y Python', 'Bots de WhatsApp y Telegram', 'Webhooks y APIs REST'] },
        { icon: 'wrench', title: 'Rescate y blindaje de apps', text: 'Arreglo, aseguro y lanzo apps que se quedaron trabadas, incluidas las hechas con herramientas de IA como Lovable, Bolt o Cursor.', points: ['Despliegue e inicio de sesión', 'Reglas de seguridad', 'Entrega en 48 h'] },
      ],
      processLabel: 'CÓMO AVANZA UN PROYECTO',
      process: [
        { title: 'Descubrimiento', text: 'Mapeamos tu flujo de trabajo, tus datos y tus objetivos, y acordamos alcance, plazos y un precio fijo.' },
        { title: 'Diseño', text: 'La interfaz y el modelo de datos se diseñan y aprueban antes de escribir código de producción.' },
        { title: 'Desarrollo', text: 'Demos frecuentes en una vista previa en vivo: ves avances reales, no promesas.' },
        { title: 'Lanzamiento y soporte', text: 'Despliegue, documentación de entrega y soporte después del lanzamiento.' },
      ],
    },
    rescue: {
      eyebrow: 'RESCATE DE APPS EN 48 HORAS', title: '¿Hiciste tu app con herramientas de IA?', accent: 'La dejo funcionando y lista para lanzar.',
      description: 'Lovable, Bolt, v0 o Cursor te llevaron al 90 %. Ahora falla el despliegue, el inicio de sesión no funciona o los pagos nunca entran. Encuentro lo que de verdad está roto, lo arreglo y te la devuelvo funcionando, a precio fijo.',
      problemsLabel: 'Lo que más arreglo',
      problems: ['Despliegue o build que falla', 'Inicio de sesión que no funciona', 'Pagos y webhooks de Stripe', 'Base de datos abierta a cualquiera (reglas de Firebase / Supabase)', 'Un arreglo de la IA rompe otras tres cosas', 'Variables de entorno, dominio y hosting'],
      featuredLabel: 'El más pedido',
      plans: [
        { id: 'diagnosis', name: 'Diagnóstico gratis', price: '$0', timing: '15 minutos', featured: false, items: ['Reviso tu repo o lo vemos en pantalla compartida', 'Una lista clara de qué está roto y por qué', 'Presupuesto fijo antes de empezar'], cta: 'Pedir diagnóstico gratis' },
        { id: 'fix-sprint', name: 'Fix Sprint', price: '$150', timing: 'Entrega en 48 horas', featured: true, items: ['Un problema bloqueante resuelto', 'Despliegue, inicio de sesión, pagos, reglas de base de datos o un bug crítico', 'Resumen breve de qué cambió y por qué'], cta: 'Empezar un Fix Sprint' },
        { id: 'launch-pack', name: 'Launch Pack', price: '$300', timing: 'Entrega en 3 a 5 días', featured: false, items: ['Todo lo del Fix Sprint', 'Dominio, inicio de sesión y Stripe funcionando de punta a punta', 'Reglas de base de datos y claves protegidas', 'Analítica básica para ver a tus primeros usuarios'], cta: 'Dejarla lista para lanzar' },
      ],
      terms: '50 % para empezar y 50 % cuando la veas funcionando. Trabajo remoto y global, con horario flexible para clientes de EE. UU., Latinoamérica y Europa.',
      stackNote: 'Next.js · React · TypeScript · Firebase · Supabase · Vercel · Stripe',
    },
    experience: { eyebrow: 'TRAYECTORIA', title: 'Ingeniería y diseño, de punta a punta.', description: 'Ingeniería de software, automatización y producción visual, unidas por un objetivo: sistemas en los que la gente confía todos los días.', items: [
      { role: 'Desarrollador Full-Stack y Diseñador de Sistemas', company: 'Sistema SMR LaserPrint / Andry Graphics', period: 'Actualidad', description: 'Diseño, desarrollo y despliegue de ambos sistemas en producción. SMR LaserPrint: cotizaciones, inventario, órdenes de taller, roles en servidor y conciliación de pagos. Andry Graphics: órdenes de trabajo, cobros multimoneda, taller, entregas, nómina, gastos, inventario y estadísticas.' },
      { role: 'Ingeniero Full-Stack y de Automatización', company: 'Independiente', period: '2023 – Actualidad', description: 'Aplicaciones web, bots en Python y Node.js y flujos resilientes con n8n, Convex, Docker y APIs de LLM, con RBAC en servidor, minimización de datos, firmas HMAC-SHA256 e idempotencia.' },
      { role: 'Diseñador Líder de Marca y Producción', company: 'ariza-man', period: '2022 – 2026', description: 'Identidades visuales, vectorización, sistemas UI/UX, preimpresión y producción de gran formato, convirtiendo necesidades de clientes en trabajo listo para producir.' },
      { role: 'Ingeniería de Sistemas · Último semestre', company: 'UNEFA', period: 'En curso', description: 'Arquitectura de software, modelado de sistemas, teleprocesos, seguridad informática y auditoría de sistemas. Título previo de Técnico Superior Universitario (TSU).' },
    ] },
    stack: { eyebrow: 'HERRAMIENTAS', title: 'De la interfaz a la infraestructura.', description: 'Lenguajes, plataformas y herramientas con las que llevo un producto del concepto a producción, y lo mantengo funcionando.', groups: [
      { title: 'Lenguajes de programación', items: tools.languages }, { title: 'Frontend', items: tools.frontend }, { title: 'Backend, datos y nube', items: tools.backend },
      { title: 'Automatización e IA', items: tools.automation }, { title: 'Seguridad y DevOps', items: tools.security }, { title: 'Diseño, vectores y 3D', items: tools.design },
    ] },
    contact: { eyebrow: 'INICIA UN PROYECTO', title: '¿Tienes una idea?', accent: 'Hagámosla realidad.', description: 'Cuéntame qué necesita tu negocio. Te respondo en un día hábil con preguntas, una propuesta de enfoque y un presupuesto claro. Arquitectura, diseño, código y despliegue de punta a punta, para clientes de cualquier país.', capabilities: ['Sistemas de gestión a medida', 'Aplicaciones web y SaaS', 'Automatización y bots', 'Rescate de apps'], cta: 'Hablemos de tu proyecto', copy: 'Copiar correo', copied: 'Correo copiado', copyError: 'No se pudo copiar el correo', github: 'Ver GitHub' },
    resume: { back: 'Volver al portafolio', print: 'Imprimir / Guardar como PDF', summary: 'Perfil', experience: 'Experiencia', projects: 'Proyectos destacados', tools: 'Herramientas y tecnologías', education: 'Formación', profile: 'Ingeniero de software full-stack que desarrolla sistemas de gestión a medida, aplicaciones web y automatizaciones. Dos sistemas B2B en producción que cubren cotizaciones, inventario, órdenes, cobros multimoneda y nómina. Trabaja de punta a punta, del modelo de datos y el diseño de interfaz al despliegue y el soporte, en remoto con clientes de cualquier país.' },
    footer: { copyright: '© 2026 Jesús Ariza', note: 'Diseñado y construido por ariza-man.', back: 'Volver arriba' },
  },
}
