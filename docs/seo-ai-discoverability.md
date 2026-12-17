# AI Search and Technical SEO Notes

## 1. Relevant files

- `src/pages/llms.txt.ts` generates `/llms.txt` from the central business and page data.
- `src/pages/llms-full.txt.ts` generates `/llms-full.txt` from the service and page data.
- `src/pages/robots.txt.ts` defines crawler access rules and points to `/sitemap-index.xml`.
- `src/pages/rss.xml.ts` generates the Georgian service RSS feed at `/rss.xml`.
- `astro.config.ts` configures the sitemap integration and localized URLs.
- `public/_redirects` defines permanent HTTP 301 redirect rules for Cloudflare Pages.
- `public/_headers` configures security headers, service-worker cache policy, and plain-text/XML content types.
- `src/data/seo.ts` generates page-level structured data, breadcrumbs, hreflang links, and validates search metadata.
- `src/data/seo-copy.ts` holds localized search-result titles and descriptions.
- `src/data/site.ts` holds page routes, labels, and summaries.
- `src/data/service-details.ts` holds the service descriptions used by the pages and `/llms-full.txt`.

## 2. Structured data

The site dynamically emits:
- **`HVACBusiness`**: Includes the business name, alternate name, phone, district/postal address (`Saburtalo, 0160`), service area, 24/7 opening hours, PNG logo, image, social profiles, and website URL.
- **`WebSite`**: Points back to the main domain and supported languages (`ka`, `en`).
- **`WebPage` / `CollectionPage`**: Ties every URL back to the website and business entity.
- **`BreadcrumbList`**: Automatically defines hierarchy for every internal page.
- **`Service`**: Each service page includes a localized description, `AdministrativeArea` service area, and a provider relation pointing to the main business.
- **`FAQPage`**: The FAQ page includes its localized questions and answers.
- **`ItemList`**: The works gallery page includes structured `ImageObject` entries for project photos.

## 3. Plain-text summaries

These routes summarize business and service information for tools that read them. The content is generated from project data and should be reviewed whenever that data changes.

- **`/llms.txt`**: Contains top-level business facts (location, hours, service area, phone) and markdown lists of main pages (KA/EN), services (KA/EN), and resource pages.
- **`/llms-full.txt`**: Contains full service descriptions, localized URLs, scope details from `service-details.ts`, and general pages.

## 4. robots.txt and sitemap

- `robots.txt` explicitly allows `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `GPTBot`, and `Google-Extended`.
- The sitemap is dynamically generated using `@astrojs/sitemap` for all 30 indexable pages across both `ka` and `en` locales, including `ka`, `en`, and `x-default` hreflang links.

## 5. Localization

- The primary language `lang="ka"` is enforced on root routes (`/`), with English routes under `/en/`.
- OpenGraph locales `ka_GE` and `en_US` are set with alternates.

## 6. Maintenance

- **Data edits**: To update search-result titles and descriptions, modify `src/data/seo-copy.ts`. Page headings, card summaries, and URLs live in `src/data/site.ts`; service details live in `src/data/service-details.ts`. The HTML and JSON-LD metadata update automatically.
- When updating public business profiles, confirm the business name, address, and phone number against `src/data/business.ts`.
- The generated sitemap index is available at `https://klimatmasteri.ge/sitemap-index.xml` for submission to Google Search Console.
