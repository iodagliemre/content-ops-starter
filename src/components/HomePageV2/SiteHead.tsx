import Head from 'next/head';
import { HREFLANG, LOCALES, OG_LOCALE, SITE_URL, DEFAULT_LOCALE } from '../../../content/locale';
import { THEME_COLOR } from '../../../content/meta';
import { graph } from '../../utils/jsonld';
import { useDict, useLocale, usePaths } from './locale';

/**
 * PAKET-P5-SEO-META-DIL G3. Everything in <head> for a V2 page: title, description, canonical,
 * hreflang alternates, Open Graph, Twitter card, theme-color, icons, manifest and JSON-LD.
 * `indexable={false}` (404) drops canonical/alternates/JSON-LD and adds noindex. Keys are prefixed:
 * next/head de-duplicates by `key`, and a bare `en`/`tr` key on both the hreflang link and the
 * og:locale:alternate meta made it drop one of them.
 *
 * PAKET-P6: locale, meta copy and the page's URL in each language come from LocaleProvider (`paths`).
 * Case pages override title/description/OG image and add their own JSON-LD (`extraJsonLd`).
 * SEO-1: hreflang tr-TR / en / x-default (TR); JSON-LD is a single `@graph` (src/utils/jsonld.ts).
 */
export default function SiteHead({
    title,
    description,
    ogImage: ogImagePath,
    extraJsonLd = [],
    indexable = true
}: {
    title?: string;
    description?: string;
    ogImage?: string;
    extraJsonLd?: object[];
    indexable?: boolean;
}) {
    const locale = useLocale();
    const { meta } = useDict();
    const paths = usePaths();
    const pageTitle = title ?? meta.title;
    const pageDescription = description ?? meta.description;
    const url = SITE_URL + paths[locale];
    const ogImage = SITE_URL + (ogImagePath ?? meta.ogImage);
    // SEO-1: one JSON-LD document, `@graph` = Organization+ProfessionalService, Person, WebSite + the page's own nodes.
    const jsonLd = graph(extraJsonLd);

    return (
        <Head>
            <title>{pageTitle}</title>
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="description" content={pageDescription} />
            <meta name="theme-color" content={THEME_COLOR} />
            <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
            <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
            <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
            <link rel="manifest" href="/site.webmanifest" />
            {/* PAKET-P1-HERO-NAV G1: headline is weight 300 and is LCP-adjacent content;
                preload both subset files it actually needs (TR chars İ/Â live in latin-ext). */}
            <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-latin-300.woff2" crossOrigin="anonymous" />
            <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-latin-ext-300.woff2" crossOrigin="anonymous" />
            {indexable ? (
                <>
                    <link rel="canonical" href={url} />
                    {LOCALES.map((l) => (
                        <link key={`alternate-${l}`} rel="alternate" hrefLang={HREFLANG[l]} href={SITE_URL + paths[l]} />
                    ))}
                    <link rel="alternate" hrefLang="x-default" href={SITE_URL + paths[DEFAULT_LOCALE]} />
                </>
            ) : (
                <meta name="robots" content="noindex" />
            )}
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="Doveify" />
            <meta property="og:title" content={pageTitle} />
            <meta property="og:description" content={pageDescription} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:locale" content={OG_LOCALE[locale]} />
            {LOCALES.filter((l) => l !== locale).map((l) => (
                <meta key={`og-locale-${l}`} property="og:locale:alternate" content={OG_LOCALE[l]} />
            ))}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={pageTitle} />
            <meta name="twitter:description" content={pageDescription} />
            <meta name="twitter:image" content={ogImage} />
            {indexable && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
        </Head>
    );
}
