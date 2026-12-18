export type Lang = 'fr' | 'es';

export interface ProjectItem {
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
}

export interface ProjectMatrixRow {
  project: string;
  type: string;
  stackSummary: string;
  status: string;
}

export const portfolioContent: Record<
  Lang,
  {
    metaTitle: string;
    role: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaProjects: string;
    ctaContact: string;
    nav: { about: string; projects: string; skills: string; contact: string };
    sections: {
      projectsTitle: string;
      projectsSubtitle: string;
      matrixTitle: string;
      matrixHeaders: {
        project: string;
        type: string;
        stack: string;
        status: string;
      };
      skillsTitle: string;
      aboutTitle: string;
      aboutText: string;
      contactTitle: string;
      contactText: string;
    };
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      sentNotice: string;
    };
    labels: {
      liveDemo: string;
      sourceCode: string;
      keyPoints: string;
    };
    skills: {
      category: string;
      items: string[];
    }[];
    projects: ProjectItem[];
    projectMatrix: ProjectMatrixRow[];
  }
> = {
  fr: {
    metaTitle: 'Cyrille Nyami — Développeur Web Fullstack Junior',
    role: 'Développeur Web Fullstack Junior',
    heroTitle: 'Je conçois des applications web complètes, fiables et responsives.',
    heroSubtitle:
      '  De la création d’interfaces utilisateur à la mise en place de bases de données, d’API REST et de fonctionnalités de paiement, je conçois des solutions web structurées et fiables. J’utilise notamment JavaScript, TypeScript, React, Astro, Node.js, Express, PostgreSQL, MySQL et Supabase. J’utilise également des outils d’IA pour m’accompagner dans certaines étapes du développement pour gagner en efficacité.',
      

    ctaProjects: 'Voir mes projets',
    ctaContact: 'Me contacter',
    nav: {
      about: 'À propos',
      projects: 'Projets',
      skills: 'Compétences',
      contact: 'Contact',
    },
    sections: {
      projectsTitle: 'Projets sélectionnés',
      projectsSubtitle: 'Applications fullstack, architecture modulaire, déploiement continu et accompagnement par IA.',
      matrixTitle: 'Vue d’ensemble technique',
      matrixHeaders: {
        project: 'Projet',
        type: 'Périmètre',
        stack: 'Stack principale',
        status: 'État',
      },
      skillsTitle: 'Compétences techniques',
      aboutTitle: 'À propos',
      aboutText:
        'Développeur web fullstack junior orienté pratique et qualité de code. J’accorde une attention particulière à la séparation modulaire des responsabilités (DRY), à la sécurité des données, aux intégrations de paiement et au design responsive mobile-first. L’IA fait partie intégrante de ma méthode de travail comme levier clé pour concevoir, déboguer, documenter et accélérer la réalisation des projets.',
      contactTitle: 'Travaillons ensemble',
      contactText:
        'Disponible pour un poste de développeur web fullstack junior ou une opportunité technique. Envoyez un message ou utilisez mes liens directs.',
    },
    form: {
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom',
      emailLabel: 'E-mail',
      emailPlaceholder: 'vous@exemple.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Décrivez votre besoin ou opportunité...',
      submitButton: 'Envoyer le message',
      sentNotice:
        'Message prêt dans votre client e-mail. Vous pouvez aussi écrire directement à cyrillenyamitchamba67@gmail.com.',
    },
    labels: {
      liveDemo: 'Démo en ligne',
      sourceCode: 'Code GitHub',
      keyPoints: 'Points clés',
    },
    skills: [
      {
        category: 'Frontend & UI',
        items: ['HTML5', 'CSS3', 'Tailwind CSS 4', 'JavaScript (ES6+)', 'TypeScript', 'React 18', 'React Router', 'Astro', 'Vite', 'Lucide', 'jsPDF'],
      },
      {
        category: 'Backend & Bases de données',
        items: ['Node.js', 'Express 5', 'API REST', 'SSR', 'Zod', 'Helmet', 'express-rate-limit', 'SQL', 'PostgreSQL', 'MySQL / TiDB Cloud', 'JWT', 'Supabase (Auth, RLS)'],
      },
      {
        category: 'IA, Paiements, Intégrations & Déploiement',
        items: [
          'IA (Développement assisté par IA)',
          'Prompt Engineering',
          'Retell.ai',
          'Stripe Checkout',
          'Stripe Webhooks (express.raw)',
          'Brevo',
          'Git & GitHub',
          'pnpm',
          'Vercel',
          'Netlify',
        ],
      },
    ],
    projects: [
      {
        title: 'Tienda Coches — E-commerce & Showroom',
        badge: 'Fullstack • Production',
        description:
          'Plateforme e-commerce automobile complète avec catalogue filtrable, authentification utilisateur, panier, paiement sécurisé Stripe et génération automatique de factures par e-mail.',
        highlights: [
          'Architecture Node.js & Astro SSR avec base de données relationnelle PostgreSQL et requêtes paramétrées',
          'Authentification et gestion de profil via Supabase',
          'Paiement Stripe Checkout, facturation idempotente et e-mails automatisés Brevo',
        ],
        stack: ['Node.js', 'Astro SSR', 'Tailwind CSS', 'PostgreSQL', 'Supabase', 'Stripe Checkout', 'Brevo', 'IA', 'Vercel'],
        liveUrl: 'https://tienda-coches.vercel.app',
        repoUrl: 'https://github.com/cyrille514/tienda-coches',
      },
      {
        title: 'Gestion de Naissances — Application Interactive',
        badge: 'Fullstack • React, Express 5 & Supabase',
        description:
          'Application web responsive dédiée à la gestion et au suivi des enregistrements de naissances, avec recherche instantanée, filtrage, export PDF et API sécurisée.',
        highlights: [
          'Client React, Vite, Tailwind CSS 4, React Router, Lucide et génération de documents PDF avec jsPDF',
          'API Node.js / Express 5 sécurisée avec validation Zod, Helmet et express-rate-limit',
          'Données et accès gérés via Supabase (PostgreSQL, Auth, RLS) avec déploiement séparé client et API sur Vercel',
        ],
        stack: ['React', 'Vite', 'Tailwind CSS 4', 'React Router', 'Lucide', 'jsPDF', 'Node.js', 'Express 5', 'Zod', 'Helmet', 'express-rate-limit', 'Supabase (PostgreSQL, Auth, RLS)', 'IA', 'Vercel'],
        liveUrl: 'https://nacimientos-app-u8ha.vercel.app/',
        repoUrl: 'https://github.com/cyrille514/nacimientos-app',
      },
      {
        title: 'Venta de Billetes — Billetterie & Dashboard Opérateur',
        badge: 'Fullstack • React, Express & MySQL',
        description:
          'Application fullstack de réservation de billets (train et bus) avec recherche de trajets, parcours en plusieurs étapes, impression de billet, paiements Stripe, webhooks et tableau de bord opérateur avec remboursements.',
        highlights: [
          'Frontend React 18 + Vite + Tailwind CSS avec hook métier centralisé et API REST Node.js / Express structurée en couches sur MySQL / TiDB Cloud',
          'Authentification JWT, validation de schémas, CORS multi-environnements et Stripe Checkout + webhooks en express.raw',
          'KPIs opérateur, suivi des remboursements et déploiement séparé frontend et API sur Vercel',
        ],
        stack: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL / TiDB Cloud', 'JWT', 'Stripe', 'IA', 'Vercel'],
        liveUrl: 'https://venta-de-billetes-web.vercel.app/',
        repoUrl: 'https://github.com/cyrille514/venta-de-billetes',
      },
    ],
    projectMatrix: [
      {
        project: 'Tienda Coches',
        type: 'Fullstack E-commerce',
        stackSummary: 'Node.js, Astro SSR, PostgreSQL, Supabase, Stripe, Brevo, IA',
        status: 'En ligne',
      },
      {
        project: 'Gestion de Naissances',
        type: 'Fullstack Web App',
        stackSummary: 'React, Vite, Tailwind CSS 4, Express 5, Zod, Helmet, Supabase (RLS), IA',
        status: 'En ligne',
      },
      {
        project: 'Venta de Billetes',
        type: 'Fullstack Ticketing',
        stackSummary: 'React 18, Vite, Express, MySQL / TiDB Cloud, JWT, Stripe, IA',
        status: 'En ligne',
      },
    ],
  },

  es: {
    metaTitle: 'Cyrille Nyami — Desarrollador Web Fullstack Junior',
    role: 'Desarrollador Web Fullstack Junior',
    heroTitle: 'Desarrollo aplicaciones web completas, fiables y responsivas.',
    heroSubtitle:
      'Desde la interfaz de usuario responsiva hasta bases de datos relacionales, APIs REST, SSR y pasarelas de pago. Construyo soluciones estructuradas con JavaScript (ES6+), TypeScript, React, Astro, Vite, Node.js, Express, PostgreSQL, MySQL / TiDB Cloud, Supabase y flujos de trabajo asistidos por IA.',
    ctaProjects: 'Ver proyectos',
    ctaContact: 'Contactar',
    nav: {
      about: 'Sobre mí',
      projects: 'Proyectos',
      skills: 'Habilidades',
      contact: 'Contacto',
    },
    sections: {
      projectsTitle: 'Proyectos destacados',
      projectsSubtitle: 'Aplicaciones fullstack, arquitectura modular, despliegue continuo y acompañamiento con IA.',
      matrixTitle: 'Resumen técnico',
      matrixHeaders: {
        project: 'Proyecto',
        type: 'Alcance',
        stack: 'Stack principal',
        status: 'Estado',
      },
      skillsTitle: 'Habilidades técnicas',
      aboutTitle: 'Sobre mí',
      aboutText:
        'Desarrollador web fullstack junior enfocado en la práctica y la calidad del código. Priorizo la arquitectura modular (DRY), la seguridad de los datos, las integraciones de pago y el diseño responsivo mobile-first en móvil, tableta y escritorio. La IA forma parte clave de mi metodología para diseñar, depurar, documentar y acelerar el desarrollo de los proyectos.',
      contactTitle: 'Trabajemos juntos',
      contactText:
        'Disponible para posiciones de desarrollador web fullstack junior o proyectos técnicos. Envía un mensaje o utiliza los enlaces directos.',
    },
    form: {
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@ejemplo.com',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntame sobre el puesto o proyecto...',
      submitButton: 'Enviar mensaje',
      sentNotice:
        'Mensaje preparado en tu gestor de correo. También puedes escribir directamente a cyrillenyamitchamba67@gmail.com.',
    },
    labels: {
      liveDemo: 'Demo en vivo',
      sourceCode: 'Código GitHub',
      keyPoints: 'Puntos clave',
    },
    skills: [
      {
        category: 'Frontend y UI',
        items: ['HTML5', 'CSS3', 'Tailwind CSS 4', 'JavaScript (ES6+)', 'TypeScript', 'React 18', 'React Router', 'Astro', 'Vite', 'Lucide', 'jsPDF'],
      },
      {
        category: 'Backend y Bases de Datos',
        items: ['Node.js', 'Express 5', 'API REST', 'SSR', 'Zod', 'Helmet', 'express-rate-limit', 'SQL', 'PostgreSQL', 'MySQL / TiDB Cloud', 'JWT', 'Supabase (Auth, RLS)'],
      },
      {
        category: 'IA, Pagos, Integraciones y Despliegue',
        items: [
          'IA (Desarrollo asistido por IA)',
          'Prompt Engineering',
          'Retell.ai',
          'Stripe Checkout',
          'Stripe Webhooks (express.raw)',
          'Brevo',
          'Git y GitHub',
          'pnpm',
          'Vercel',
          'Netlify',
        ],
      },
    ],
    projects: [
      {
        title: 'Tienda Coches — E-commerce y Showroom',
        badge: 'Fullstack • Producción',
        description:
          'Plataforma e-commerce de vehículos con catálogo filtrable, autenticación de usuarios, carrito, pago seguro con Stripe y generación automática de facturas por correo.',
        highlights: [
          'Arquitectura Node.js y Astro SSR con base de datos relacional PostgreSQL y consultas parametrizadas',
          'Autenticación y gestión de perfil mediante Supabase',
          'Pago con Stripe Checkout, facturación idempotente y correos automáticos con Brevo',
        ],
        stack: ['Node.js', 'Astro SSR', 'Tailwind CSS', 'PostgreSQL', 'Supabase', 'Stripe Checkout', 'Brevo', 'IA', 'Vercel'],
        liveUrl: 'https://tienda-coches.vercel.app',
        repoUrl: 'https://github.com/cyrille514/tienda-coches',
      },
      {
        title: 'Gestión de Nacimientos — Aplicación Interactiva',
        badge: 'Fullstack • React, Express 5 & Supabase',
        description:
          'Aplicación web responsiva para la gestión y consulta de registros de nacimientos, con búsqueda rápida, filtros, exportación a PDF y API segura.',
        highlights: [
          'Cliente React, Vite, Tailwind CSS 4, React Router, Lucide y generación de PDF con jsPDF',
          'API Node.js / Express 5 asegurada con validación Zod, Helmet y express-rate-limit',
          'Datos y acceso mediante Supabase (PostgreSQL, Auth, RLS) con despliegue separado de cliente y API en Vercel',
        ],
        stack: ['React', 'Vite', 'Tailwind CSS 4', 'React Router', 'Lucide', 'jsPDF', 'Node.js', 'Express 5', 'Zod', 'Helmet', 'express-rate-limit', 'Supabase (PostgreSQL, Auth, RLS)', 'IA', 'Vercel'],
        liveUrl: 'https://nacimientos-app-u8ha.vercel.app/',
        repoUrl: 'https://github.com/cyrille514/nacimientos-app',
      },
      {
        title: 'Venta de Billetes — Billetterie y Panel de Operador',
        badge: 'Fullstack • React, Express & MySQL',
        description:
          'Aplicación fullstack de venta de billetes de tren y autobús con búsqueda de trayectos, flujo en varios pasos, impresión de billete, pagos con Stripe, webhooks y panel de operador con reembolsos.',
        highlights: [
          'Frontend React 18 + Vite + Tailwind CSS con hook de negocio y API REST Node.js / Express por capas sobre MySQL / TiDB Cloud',
          'Autenticación JWT, validación con esquemas, CORS multi-entorno y Stripe Checkout + webhooks con express.raw',
          'KPIs de operador, gestión de reembolsos y despliegues separados de frontend y API en Vercel',
        ],
        stack: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL / TiDB Cloud', 'JWT', 'Stripe', 'IA', 'Vercel'],
        liveUrl: 'https://venta-de-billetes-web.vercel.app/',
        repoUrl: 'https://github.com/cyrille514/venta-de-billetes',
      },
    ],
    projectMatrix: [
      {
        project: 'Tienda Coches',
        type: 'Fullstack E-commerce',
        stackSummary: 'Node.js, Astro SSR, PostgreSQL, Supabase, Stripe, Brevo, IA',
        status: 'En línea',
      },
      {
        project: 'Gestión de Nacimientos',
        type: 'Fullstack Web App',
        stackSummary: 'React, Vite, Tailwind CSS 4, Express 5, Zod, Helmet, Supabase (RLS), IA',
        status: 'En línea',
      },
      {
        project: 'Venta de Billetes',
        type: 'Fullstack Ticketing',
        stackSummary: 'React 18, Vite, Express, MySQL / TiDB Cloud, JWT, Stripe, IA',
        status: 'En línea',
      },
    ],
  },
};
