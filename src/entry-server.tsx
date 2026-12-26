import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { resolveRoute } from './App';
import { buildStructuredDataJsonLd, ROUTE_META, SITE_URL } from './data/seoMeta';

export function renderRoute(urlPath: string) {
  const routeKey = resolveRoute(urlPath);
  const meta = ROUTE_META[routeKey];
  const html = renderToString(
    <React.StrictMode>
      <App initialPath={urlPath} />
    </React.StrictMode>
  );

  const canonicalUrl = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
  const jsonLd = buildStructuredDataJsonLd();

  return {
    html,
    title: meta.title,
    description: meta.description,
    canonicalUrl,
    jsonLd,
  };
}
