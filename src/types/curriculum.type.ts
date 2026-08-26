
type Lang = 'es' | 'en';

type Localized<T = string> = {
    es: T;
    en: T;
}

type SeoMeta = {
    title: string;
    description: string;
    keywords: string;
}

type Curriculum = {
    name: string;
    seo: Localized<SeoMeta>;
    description: Localized;
    socialMedia: SocialMedia[];
    photo: string;
    experiences: Experience[];
    tools: Technologies[];
    packages: Package[];
    projects: Project[];
}

type SocialMedia = {
    name: string;
    icon: string;
    url: string;
}

type Technologies = {
    name: string;
    icon: string;
}

type Experience = {
    company: string;
    role: Localized;
    date: Localized;
    description: Localized;
    technologies: Technologies[];
    url?: string;
}

type ProjectLink = {
    label: Localized;
    url: string;
    icon: string;
}

type Project = {
    name: string;
    description: Localized;
    image?: string;
    technologies: Technologies[];
    links: ProjectLink[];
}

type Package = {
    name: string;
    description: Localized;
    platforms: string[];
    license: string;
    technologies: Technologies[];
    links: ProjectLink[];
}

// Locale-resolved shapes, produced by getCurriculum() and consumed by components.
type ResolvedSeo = SeoMeta;

type ResolvedLink = {
    label: string;
    url: string;
    icon: string;
}

type ResolvedExperience = {
    company: string;
    role: string;
    date: string;
    description: string;
    technologies: Technologies[];
    url?: string;
}

type ResolvedProject = {
    name: string;
    description: string;
    image?: string;
    technologies: Technologies[];
    links: ResolvedLink[];
}

type ResolvedPackage = {
    name: string;
    description: string;
    platforms: string[];
    license: string;
    technologies: Technologies[];
    links: ResolvedLink[];
}
