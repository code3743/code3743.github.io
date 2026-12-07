const DEVICON = 'https://raw.githubusercontent.com/devicons/devicon/master/icons';
const GITHUB_ICON = `${DEVICON}/github/github-original.svg`;
const DART_ICON = `${DEVICON}/dart/dart-original.svg`;

const curriculum: Curriculum = {
    name: 'Jota E. López Ramírez',
    seo: {
        es: {
            title: 'Jota López | Mobile Developer',
            description: 'Soy Jota López, desarrollador mobile con más de 4 años de experiencia en Flutter y desarrollo nativo con Kotlin y Swift. En mi portafolio podrás ver mis proyectos, paquetes open source y experiencia laboral.',
            keywords: 'Desarrollador Mobile, Flutter, Aplicaciones Móviles, Kotlin, Swift, Open Source',
        },
        en: {
            title: 'Jota López | Mobile Developer',
            description: "I'm Jota López, a mobile developer with over 4 years of experience in Flutter and native development with Kotlin and Swift. In my portfolio you'll find my projects, open source packages and work experience.",
            keywords: 'Mobile Developer, Flutter, Mobile Applications, Kotlin, Swift, Open Source',
        },
    },
    description: {
        es: 'Desarrollador Mobile con más de *4 años de experiencia*, enfocado principalmente en *Flutter* para la creación de aplicaciones multiplataforma. Complemento mi experiencia con *Kotlin y Swift* cuando los proyectos requieren soluciones o integraciones nativas. Experiencia trabajando con *APIs REST, geolocalización, servicios en tiempo real* y arquitecturas como *Clean Architecture y MVVM*. Presté servicio militar, experiencia que reforzó mi disciplina y trabajo en equipo.',
        en: 'Mobile Developer with over *4 years of experience*, focused primarily on *Flutter* for building cross-platform applications. I complement this with *Kotlin and Swift* when projects require native solutions or integrations. Experience working with *REST APIs, geolocation, real-time services* and architectures such as *Clean Architecture and MVVM*. I completed military service, which strengthened my discipline and teamwork.',
    },
    socialMedia: [
        {
            name: 'LinkedIn',
            icon: '/brand-linkedin.svg',
            url: 'https://www.linkedin.com/in/jotalopezramirez/'
        },
        {
            name: 'GitHub',
            icon: '/brand-github.svg',
            url: 'https://github.com/code3743'
        },
        {
            name: 'Email',
            icon: '/mail.svg',
            url: 'mailto:jotalopez.dev@gmail.com'
        }
    ],

    photo: '/profile.webp',

    experiences: [
        {
            company: 'XM S.A. E.S.P.',
            role: { es: 'Desarrollador de Software', en: 'Software Developer' },
            date: { es: 'dic. 2026 - actualidad', en: 'Dec 2026 - Present' },
            description: {
                es: 'Desarrollo full stack de aplicaciones web y servicios backend con Node.js, TypeScript y React, con persistencia en MySQL. Participación en el diseño e implementación de APIs, interfaces de usuario y mejora continua de la calidad del software.',
                en: 'Full stack development of web applications and backend services with Node.js, TypeScript and React, backed by MySQL. Involved in API design and implementation, user interfaces and continuous software quality improvement.',
            },
            technologies: [
                { name: 'Node.js', icon: `${DEVICON}/nodejs/nodejs-original.svg` },
                { name: 'TypeScript', icon: `${DEVICON}/typescript/typescript-original.svg` },
                { name: 'React', icon: `${DEVICON}/react/react-original.svg` },
                { name: 'MySQL', icon: `${DEVICON}/mysql/mysql-original.svg` }
            ]
        },
        {
            company: 'inteia',
            role: { es: 'Mobile Developer', en: 'Mobile Developer' },
            date: { es: 'nov. 2024 - nov. 2026', en: 'Nov 2024 - Nov 2026' },
            description: {
                es: 'Desarrollo de aplicaciones móviles enfocadas en integración de servicios, geolocalización y arquitecturas escalables. Participación activa en refactorización de código, optimización de rendimiento y mejora continua de la calidad del software.',
                en: 'Development of mobile applications focused on service integration, geolocation and scalable architectures. Active participation in code refactoring, performance optimization and continuous software quality improvement.',
            },
            technologies: [
                { name: 'Dart', icon: `${DEVICON}/dart/dart-original.svg` },
                { name: 'Flutter', icon: `${DEVICON}/flutter/flutter-original.svg` },
                { name: 'TypeScript', icon: `${DEVICON}/typescript/typescript-original.svg` },
                { name: 'Express', icon: `${DEVICON}/express/express-original.svg` },
                { name: 'React', icon: `${DEVICON}/react/react-original.svg` },
                { name: 'MySQL', icon: `${DEVICON}/mysql/mysql-original.svg` }
            ]
        },
        {
            company: 'ThreeCode',
            role: { es: 'Software Developer', en: 'Software Developer' },
            date: { es: 'abr. 2024 - oct. 2024', en: 'Apr 2024 - Oct 2024' },
            description: {
                es: 'Desarrollo de aplicaciones móviles utilizando Flutter y tecnologías nativas (Kotlin y Swift), integrando servicios externos y arquitecturas backend. Implementación de APIs y procesos de automatización de datos mediante Node.js y Spring Boot.',
                en: 'Development of mobile applications using Flutter and native technologies (Kotlin and Swift), integrating external services and backend architectures. Implementation of APIs and data automation processes using Node.js and Spring Boot.',
            },
            technologies: [
                { name: 'Flutter', icon: `${DEVICON}/flutter/flutter-original.svg` },
                { name: 'Kotlin', icon: `${DEVICON}/kotlin/kotlin-original.svg` },
                { name: 'Swift', icon: `${DEVICON}/swift/swift-original.svg` },
                { name: 'React Native', icon: `${DEVICON}/react/react-original.svg` },
                { name: 'Node.js', icon: `${DEVICON}/nodejs/nodejs-original.svg` },
                { name: 'Spring Boot', icon: `${DEVICON}/spring/spring-original.svg` },
                { name: 'Firebase', icon: `${DEVICON}/firebase/firebase-original.svg` },
                { name: 'MongoDB', icon: `${DEVICON}/mongodb/mongodb-original.svg` },
                { name: 'PostgreSQL', icon: `${DEVICON}/postgresql/postgresql-original.svg` }
            ],
        },
        {
            company: 'SINERGY',
            role: { es: 'Software Developer', en: 'Software Developer' },
            date: { es: 'feb. 2024 - sept. 2024', en: 'Feb 2024 - Sep 2024' },
            description: {
                es: 'Desarrollador principal en aplicación móvil para gestión de proyectos, utilizando Flutter y desarrollo nativo en Kotlin y Swift. Integración con servicios backend desarrollados en Node.js y C#, asegurando rendimiento, estabilidad y escalabilidad.',
                en: 'Lead developer on a mobile project management app, using Flutter and native development in Kotlin and Swift. Integration with backend services built in Node.js and C#, ensuring performance, stability and scalability.',
            },
            technologies: [
                { name: 'Flutter', icon: `${DEVICON}/flutter/flutter-original.svg` },
                { name: 'Kotlin', icon: `${DEVICON}/kotlin/kotlin-original.svg` },
                { name: 'Swift', icon: `${DEVICON}/swift/swift-original.svg` },
                { name: 'Node.js', icon: `${DEVICON}/nodejs/nodejs-original.svg` },
                { name: 'C#', icon: `${DEVICON}/csharp/csharp-original.svg` },
                { name: 'Firebase', icon: `${DEVICON}/firebase/firebase-original.svg` }
            ],
        },
        {
            company: 'Integra Comunicaciones',
            role: { es: 'Software Developer', en: 'Software Developer' },
            date: { es: 'sept. 2023 - may. 2024', en: 'Sep 2023 - May 2024' },
            description: {
                es: 'Desarrollo de aplicación móvil para la veeduría del Río Dagua, implementando soluciones en Flutter y complementando con módulos nativos. Integración con backend en Node.js para gestión de reportes y visualización de datos.',
                en: 'Development of a mobile app for monitoring the Dagua River, implementing solutions in Flutter and complementing them with native modules. Integration with a Node.js backend for report management and data visualization.',
            },
            technologies: [
                { name: 'Flutter', icon: `${DEVICON}/flutter/flutter-original.svg` },
                { name: 'Kotlin', icon: `${DEVICON}/kotlin/kotlin-original.svg` },
                { name: 'Swift', icon: `${DEVICON}/swift/swift-original.svg` },
                { name: 'Node.js', icon: `${DEVICON}/nodejs/nodejs-original.svg` },
                { name: 'Google Cloud', icon: `${DEVICON}/googlecloud/googlecloud-original.svg` }
            ]
        },
        {
            company: 'VPRO Soluciones',
            role: { es: 'Mobile Developer', en: 'Mobile Developer' },
            date: { es: 'oct. 2022 - jun. 2023', en: 'Oct 2022 - Jun 2023' },
            description: {
                es: 'Desarrollo de aplicación móvil para el sistema de servicio de taxis municipales en Tuluá. Implementación de funcionalidades de geolocalización en tiempo real, gestión de usuarios y comunicación con backend.',
                en: 'Development of a mobile app for the municipal taxi service system in Tuluá. Implementation of real-time geolocation features, user management and backend communication.',
            },
            technologies: [
                { name: 'Flutter', icon: `${DEVICON}/flutter/flutter-original.svg` },
                { name: 'Kotlin', icon: `${DEVICON}/kotlin/kotlin-original.svg` },
                { name: 'Swift', icon: `${DEVICON}/swift/swift-original.svg` },
                { name: 'C#', icon: `${DEVICON}/csharp/csharp-original.svg` },
                { name: 'Node.js', icon: `${DEVICON}/nodejs/nodejs-original.svg` },
                { name: 'MongoDB', icon: `${DEVICON}/mongodb/mongodb-original.svg` }
            ],
        },
        {
            company: 'Integra Comunicaciones',
            role: { es: 'Mobile Developer', en: 'Mobile Developer' },
            date: { es: 'feb. 2022 - ago. 2022', en: 'Feb 2022 - Aug 2022' },
            description: {
                es: 'Desarrollo de aplicación móvil para Univalle Estéreo utilizando Flutter. Implementación de backend con Node.js para transmisión y gestión de contenido en tiempo real.',
                en: 'Development of a mobile app for Univalle Estéreo using Flutter. Implementation of a Node.js backend for real-time streaming and content management.',
            },
            technologies: [
                { name: 'Flutter', icon: `${DEVICON}/flutter/flutter-original.svg` },
                { name: 'Node.js', icon: `${DEVICON}/nodejs/nodejs-original.svg` },
                { name: 'Express', icon: `${DEVICON}/express/express-original.svg` }
            ]
        },
        {
            company: 'Team Dream',
            role: { es: 'Soporte técnico', en: 'Technical Support' },
            date: { es: 'abr. 2020 - dic. 2021', en: 'Apr 2020 - Dec 2021' },
            description: {
                es: 'Soporte técnico, desarrollo y mantenimiento de sitios web. Extensión de plugins en WordPress y desarrollo backend en PHP, incluyendo gestión de bases de datos y optimización de rendimiento.',
                en: 'Technical support, development and maintenance of websites. WordPress plugin extension and PHP backend development, including database management and performance optimization.',
            },
            technologies: [
                { name: 'WordPress', icon: `${DEVICON}/wordpress/wordpress-plain.svg` },
                { name: 'PHP', icon: `${DEVICON}/php/php-plain.svg` },
                { name: 'MySQL', icon: `${DEVICON}/mysql/mysql-original.svg` },
                { name: 'JavaScript', icon: `${DEVICON}/javascript/javascript-original.svg` }
            ],
        }
    ],

    tools: [
        { name: 'Git', icon: `${DEVICON}/git/git-original.svg` },
        { name: 'GitHub', icon: `${DEVICON}/github/github-original.svg` },
        { name: 'Docker', icon: `${DEVICON}/docker/docker-original.svg` },
        { name: 'Azure DevOps', icon: `${DEVICON}/azuredevops/azuredevops-original.svg` },
        { name: 'GitHub Actions', icon: `${DEVICON}/githubactions/githubactions-original.svg` },
        { name: 'Postman', icon: `${DEVICON}/postman/postman-original.svg` },
        { name: 'Claude Code', icon: 'https://cdn.simpleicons.org/claude/D97757' },
        { name: 'Android Studio', icon: `${DEVICON}/androidstudio/androidstudio-original.svg` },
        { name: 'Xcode', icon: `${DEVICON}/xcode/xcode-original.svg` },
    ],

    packages: [
        {
            name: 'layer_canvas',
            description: {
                es: 'Motor de composición 2D de alto rendimiento para Dart y Flutter. Renderiza capas tipadas (rectángulos, paths, texto, imágenes y grupos) a PNG, BMP o QOI a velocidad nativa usando Blend2D a través de FFI, compilado como Dart Native Asset. Núcleo 100% Dart puro, sin dependencia de dart:ui, por lo que también corre en scripts o servidores.',
                en: 'High-performance 2D compositing engine for Dart and Flutter. Renders typed layers (rectangles, paths, text, images and groups) to PNG, BMP or QOI at native speed using Blend2D via FFI, compiled as a Dart Native Asset. Pure Dart core with no dart:ui dependency, so it also runs in plain scripts or servers.',
            },
            platforms: ['Android', 'iOS', 'macOS', 'Linux', 'Windows'],
            license: 'MIT',
            technologies: [
                { name: 'Dart', icon: `${DEVICON}/dart/dart-original.svg` },
                { name: 'C', icon: `${DEVICON}/c/c-original.svg` },
            ],
            links: [
                { label: { es: 'pub.dev', en: 'pub.dev' }, url: 'https://pub.dev/packages/layer_canvas', icon: DART_ICON },
                { label: { es: 'Código', en: 'Code' }, url: 'https://github.com/code3743/layer_canvas', icon: GITHUB_ICON },
            ],
        },
        {
            name: 'layer_canvas_flutter',
            description: {
                es: 'Widgets y adaptadores de Flutter para layer_canvas: integra el motor de renderizado 2D directamente en el árbol de widgets, permitiendo previsualizar y exportar escenas compuestas por capas sin salir de Flutter.',
                en: 'Flutter widgets and adapters for layer_canvas: integrates the 2D rendering engine directly into the widget tree, enabling preview and export of layer-composed scenes without leaving Flutter.',
            },
            platforms: ['Android', 'iOS', 'macOS', 'Linux', 'Windows'],
            license: 'MIT',
            technologies: [
                { name: 'Dart', icon: `${DEVICON}/dart/dart-original.svg` },
                { name: 'Flutter', icon: `${DEVICON}/flutter/flutter-original.svg` },
            ],
            links: [
                { label: { es: 'pub.dev', en: 'pub.dev' }, url: 'https://pub.dev/packages/layer_canvas_flutter', icon: DART_ICON },
                { label: { es: 'Código', en: 'Code' }, url: 'https://github.com/code3743/layer_canvas_flutter', icon: GITHUB_ICON },
            ],
        },
    ],

    projects: [
        {
            name: 'Univalle App',
            description: {
                es: 'App móvil no oficial para estudiantes de la Universidad del Valle (Colombia) que reúne en una sola interfaz notas, horario, tabulado, currículo, carné digital, restaurante universitario y biblioteca. Se conecta a SIRA y a otros servicios de la universidad y los traduce a una experiencia móvil simple, con MVVM y Clean Architecture. Disponible en Google Play.',
                en: 'Unofficial mobile app for Universidad del Valle (Colombia) students that brings grades, schedule, tuition statement, curriculum, digital ID, university cafeteria and library together in a single interface. It connects to SIRA and other university services and turns them into a simple mobile experience, built with MVVM and Clean Architecture. Available on Google Play.',
            },
            image: '/univalle_app_project.webp',
            technologies: [
                { name: 'Dart', icon: `${DEVICON}/dart/dart-original.svg` },
                { name: 'Flutter', icon: `${DEVICON}/flutter/flutter-original.svg` }
            ],
            links: [
                { label: { es: 'Código', en: 'Code' }, url: 'https://github.com/code3743/univalle_app', icon: GITHUB_ICON },
            ],
        },
        {
            name: 'Univalle API',
            description: {
                es: 'Monorepo de la plataforma de Univalle App: API REST con Express, Prisma y PostgreSQL, panel de administración en React para gestionar módulos, configuración, versiones y anuncios, y landing pública en Astro con la política de privacidad.',
                en: 'Monorepo for the Univalle App platform: REST API built with Express, Prisma and PostgreSQL, a React admin panel to manage modules, configuration, versions and announcements, and a public Astro landing page with the privacy policy.',
            },
            image: '/univalle_api_project.webp',
            technologies: [
                { name: 'TypeScript', icon: `${DEVICON}/typescript/typescript-original.svg` },
                { name: 'Express', icon: `${DEVICON}/express/express-original.svg` },
                { name: 'Prisma', icon: `${DEVICON}/prisma/prisma-original.svg` },
                { name: 'PostgreSQL', icon: `${DEVICON}/postgresql/postgresql-original.svg` },
                { name: 'React', icon: `${DEVICON}/react/react-original.svg` },
                { name: 'Astro', icon: `${DEVICON}/astro/astro-original.svg` },
                { name: 'Docker', icon: `${DEVICON}/docker/docker-original.svg` }
            ],
            links: [
                { label: { es: 'Código', en: 'Code' }, url: 'https://github.com/code3743/univalle-api', icon: GITHUB_ICON },
            ],
        },
        {
            name: 'Social Scraper',
            description: {
                es: 'Aplicación de consola en Node.js que aprovecha Playwright para extraer datos de varias plataformas de redes sociales.',
                en: 'Node.js console application that leverages Playwright to scrape data from various social media platforms.',
            },
            image: '/social_scraper_project.webp',
            technologies: [
                { name: 'Node.js', icon: `${DEVICON}/nodejs/nodejs-original.svg` },
                { name: 'Playwright', icon: `${DEVICON}/playwright/playwright-original.svg` }
            ],
            links: [
                { label: { es: 'Código', en: 'Code' }, url: 'https://github.com/code3743/social-scraper', icon: GITHUB_ICON },
            ],
        }
    ]
}

export function getCurriculum(lang: Lang) {
    const localize = <T>(value: Localized<T>): T => value[lang];

    return {
        name: curriculum.name,
        seo: localize(curriculum.seo),
        description: localize(curriculum.description),
        socialMedia: curriculum.socialMedia,
        photo: curriculum.photo,
        experiences: curriculum.experiences.map((experience) => ({
            company: experience.company,
            role: localize(experience.role),
            date: localize(experience.date),
            description: localize(experience.description),
            technologies: experience.technologies,
            url: experience.url,
        })),
        tools: curriculum.tools,
        packages: curriculum.packages.map((pkg) => ({
            name: pkg.name,
            description: localize(pkg.description),
            platforms: pkg.platforms,
            license: pkg.license,
            technologies: pkg.technologies,
            links: pkg.links.map((link) => ({ label: localize(link.label), url: link.url, icon: link.icon })),
        })),
        projects: curriculum.projects.map((project) => ({
            name: project.name,
            description: localize(project.description),
            image: project.image,
            technologies: project.technologies,
            links: project.links.map((link) => ({ label: localize(link.label), url: link.url, icon: link.icon })),
        })),
    };
}

export default curriculum;
