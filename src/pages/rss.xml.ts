import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { businessInfo } from '../data/business';
import { stripBrandTitle } from '../data/seo';
import { pages, servicePageIds, getPageUrl } from '../data/site';

export const GET: APIRoute = (context) => {
	const siteUrl = context.site?.href || businessInfo.website;

	const items = servicePageIds.map((id) => ({
		title: stripBrandTitle(pages[id].title.ka),
		description: pages[id].description.ka,
		link: getPageUrl('ka', id),
		pubDate: new Date('2026-10-10T00:00:00Z'),
	}));

	return rss({
		title: businessInfo.name,
		description: businessInfo.description.ka,
		site: siteUrl,
		items,
		customData: '<language>ka</language>',
	});
};
