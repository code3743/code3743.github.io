export const languages = {
    es: 'Español',
    en: 'English',
} as const;

export const defaultLang: Lang = 'es';

export const ui = {
    es: {
        'experience.title': 'Experiencia laboral',
        'experience.visit': 'Visitar',
        'tools.title': 'Herramientas',
        'packages.title': 'Open Source',
        'packages.license': 'Licencia',
        'packages.platforms': 'Plataformas',
        'projects.title': 'Proyectos',
        'footer.by': 'Por',
        'footer.inspired': 'Inspirado en el trabajo de',
        'lang.switch': 'Cambiar a inglés',
    },
    en: {
        'experience.title': 'Work Experience',
        'experience.visit': 'Visit',
        'tools.title': 'Tools',
        'packages.title': 'Open Source',
        'packages.license': 'License',
        'packages.platforms': 'Platforms',
        'projects.title': 'Projects',
        'footer.by': 'By',
        'footer.inspired': "Inspired by the work of",
        'lang.switch': 'Switch to Spanish',
    },
} as const;

export function useTranslations(lang: Lang) {
    return function t(key: keyof typeof ui.es): string {
        return ui[lang][key] ?? ui[defaultLang][key];
    }
}
