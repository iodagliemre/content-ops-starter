/**
 * PAKET SEO-1 (Emre 02.12.2026). Site-wide JSON-LD nodes, rendered by SiteHead.tsx as ONE `@graph` together with the
 * page's own nodes (SoftwareApplication, Article, Service, FAQPage, BreadcrumbList). Nodes reference each other by @id.
 * No price anywhere: SoftwareApplication gets no `offers` until a price is given (RAPOR-DOVEIFY-IO "bekleyen karar").
 */
import { SITE_URL, DEFAULT_LOCALE, LOCALE_PATH, type Locale } from '../../content/locale';
import { organization } from '../../content/meta';

export const ORG_ID = `${SITE_URL}/#org`;
export const PERSON_ID = `${SITE_URL}/emre-dagli/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const orgRef = { '@id': ORG_ID };
export const personRef = { '@id': PERSON_ID };

/** Organization + ProfessionalService, Person, WebSite (brief SEO-1 values). No street address, no personal URL/sameAs. */
export function siteNodes(): object[] {
    return [
        {
            '@type': ['Organization', 'ProfessionalService'],
            '@id': ORG_ID,
            name: organization.name,
            legalName: organization.legalName,
            url: SITE_URL + '/',
            logo: SITE_URL + organization.logo,
            image: SITE_URL + organization.logo,
            email: organization.email,
            telephone: organization.telephone,
            areaServed: ['TR', 'AE', 'GB'],
            address: [
                { '@type': 'PostalAddress', addressLocality: 'İstanbul', addressCountry: 'TR' },
                { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' }
            ],
            knowsAbout: ['özel yazılım geliştirme', 'OSGB yazılımı', 'iş sağlığı ve güvenliği', 'klinik yönetim yazılımı', 'yapay zekâ entegrasyonu'],
            founder: personRef,
            sameAs: organization.sameAs
        },
        {
            '@type': 'Person',
            '@id': PERSON_ID,
            name: 'Emre Dağlı',
            jobTitle: 'Kurucu, AI Sistem Mimarı',
            worksFor: orgRef,
            hasCredential: { '@type': 'EducationalOccupationalCredential', name: 'A Sınıfı İş Güvenliği Uzmanlığı', credentialCategory: 'certificate' }
        },
        {
            '@type': 'WebSite',
            '@id': WEBSITE_ID,
            name: organization.name,
            url: SITE_URL + '/',
            inLanguage: ['tr-TR', 'en'],
            publisher: orgRef
        }
    ];
}

const HOME_LABEL: Record<Locale, string> = { tr: 'Ana sayfa', en: 'Home' };

/** BreadcrumbList: Home › …items (last item = the page itself). Paths are site-relative. */
export function breadcrumb(locale: Locale, items: Array<{ name: string; path: string }>): object {
    const all = [{ name: HOME_LABEL[locale], path: LOCALE_PATH[locale] ?? LOCALE_PATH[DEFAULT_LOCALE] }, ...items];
    return {
        '@type': 'BreadcrumbList',
        itemListElement: all.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: SITE_URL + item.path }))
    };
}

/** One JSON-LD document: { @context, @graph } — page nodes lose their own @context. */
export function graph(pageNodes: object[]): object {
    const strip = (node: object) => {
        const { ['@context']: _ctx, ...rest } = node as Record<string, unknown>;
        return rest;
    };
    return { '@context': 'https://schema.org', '@graph': [...siteNodes(), ...pageNodes.map(strip)] };
}
