import type { APIRoute } from 'astro';
import { businessInfo } from '../data/business';
import { stripBrandTitle } from '../data/seo';
import { pages, resourceNavigation, servicePageIds, getPageUrl } from '../data/site';

export const GET: APIRoute = () => {
	const content = [
		`# ${businessInfo.name}`,
		'',
		`> ${businessInfo.description.ka}`,
		'',
		'## Business Information',
		`- Name: ${businessInfo.name} (${businessInfo.alternateName})`,
		`- Phone: ${businessInfo.displayPhone} (${businessInfo.telephone})`,
		`- Location: ${businessInfo.address.display.en} (${businessInfo.address.display.ka})`,
		`- Service Area: ${businessInfo.serviceArea.en} (${businessInfo.serviceArea.ka})`,
		`- Hours: ${businessInfo.openingHoursText.en} (${businessInfo.openingHoursText.ka})`,
		`- Website: ${businessInfo.website}`,
		'',
		'## Main Pages (Georgian)',
		`- [Home](${getPageUrl('ka', 'home')}): ${pages.home.description.ka}`,
		`- [Services](${getPageUrl('ka', 'services')}): ${pages.services.description.ka}`,
		`- [About Us](${getPageUrl('ka', 'about')}): ${pages.about.description.ka}`,
		`- [Contact](${getPageUrl('ka', 'contact')}): ${pages.contact.description.ka}`,
		`- [FAQ](${getPageUrl('ka', 'faq')}): ${pages.faq.description.ka}`,
		`- [${stripBrandTitle(pages.works.title.ka)}](${getPageUrl('ka', 'works')}): ${pages.works.description.ka}`,
		'',
		'## Main Pages (English)',
		`- [Home](${getPageUrl('en', 'home')}): ${pages.home.description.en}`,
		`- [Services](${getPageUrl('en', 'services')}): ${pages.services.description.en}`,
		`- [About Us](${getPageUrl('en', 'about')}): ${pages.about.description.en}`,
		`- [Contact](${getPageUrl('en', 'contact')}): ${pages.contact.description.en}`,
		`- [FAQ](${getPageUrl('en', 'faq')}): ${pages.faq.description.en}`,
		`- [${stripBrandTitle(pages.works.title.en)}](${getPageUrl('en', 'works')}): ${pages.works.description.en}`,
		'',
		'## Services (Georgian)',
		...servicePageIds.map((id) => `- [${stripBrandTitle(pages[id].title.ka)}](${getPageUrl('ka', id)}): ${pages[id].description.ka}`),
		'',
		'## Services (English)',
		...servicePageIds.map((id) => `- [${stripBrandTitle(pages[id].title.en)}](${getPageUrl('en', id)}): ${pages[id].description.en}`),
		'',
		'## Guides, Calculators & Licensing Resources',
		...resourceNavigation.map((id) => `- [${stripBrandTitle(pages[id].title.ka)}](${getPageUrl('ka', id)}): ${pages[id].description.ka}`),
		'',
	].join('\n');

	return new Response(content, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
