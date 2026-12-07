'use client';

import { useEffect } from 'react';
import { DEFAULT_SITE_URL } from '@/lib/site';

const DEFAULT_IMAGE_PATH = '/og/home.jpg';

type JsonLd = Record<string, unknown> | Array<Record<string, unknown>>;

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: string;
  robots?: string;
  schema?: JsonLd;
}

function getSiteUrl() {
  const envUrl =
    (import.meta.env?.VITE_SITE_URL as string | undefined)?.trim() ||
    (typeof process !== 'undefined' ? process.env?.NEXT_PUBLIC_SITE_URL?.trim() : undefined);
  return (envUrl || DEFAULT_SITE_URL).replace(/\/+$/, '');
}

function toAbsoluteUrl(value: string, siteUrl: string) {
  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  const normalizedPath = value.startsWith('/') ? value : `/${value}`;
  return `${siteUrl}${normalizedPath}`;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
}

function upsertSchema(schema: JsonLd | undefined) {
  const existing = document.head.querySelector<HTMLScriptElement>('script[data-seo-schema="true"]');

  if (!schema) {
    existing?.remove();
    return;
  }

  const element = existing ?? document.createElement('script');
  element.type = 'application/ld+json';
  element.dataset.seoSchema = 'true';
  element.text = JSON.stringify(schema);

  if (!existing) {
    document.head.appendChild(element);
  }
}

export function Seo({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE_PATH,
  type = 'website',
  robots = 'index, follow',
  schema,
}: SeoProps) {
  useEffect(() => {
    const siteUrl = getSiteUrl();
    const canonicalUrl = toAbsoluteUrl(path, siteUrl);
    const imageUrl = toAbsoluteUrl(image, siteUrl);

    // A direct load has baked route metadata; SPA navigation must not keep
    // another page's JSON-LD. On the initial route, replace only the duplicate
    // component schema and retain the corresponding WebPage and breadcrumb graph.
    const previousCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
    const sameCanonical = previousCanonical?.replace(/\/+$/, '') === canonicalUrl.replace(/\/+$/, '');
    document.head.querySelectorAll<HTMLScriptElement>('script[data-prerender-schema="true"]').forEach((entry) => {
      if (!sameCanonical || (schema && entry.dataset.prerenderKind === 'content')) entry.remove();
    });

    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:site_name', 'PlotArmour');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);
    upsertLink('canonical', canonicalUrl);
    upsertSchema(schema);
  }, [description, image, path, robots, schema, title, type]);

  return null;
}
