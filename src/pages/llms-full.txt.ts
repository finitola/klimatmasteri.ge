import type { APIRoute } from 'astro';
import { businessInfo } from '../data/business';
import { stripBrandTitle } from '../data/seo';
import { serviceDetails, type ServicePageId } from '../data/service-details';
import {
	pages,
	servicePageIds,
	getPageUrl,
	indexablePageIdsByLocale,
} from '../data/site';

export const GET: APIRoute = () => {
	const lines = [
		`# ${businessInfo.name} - Full Documentation`,
		'',
		`> ${businessInfo.description.ka}`,
		'',
		'## Business Identity',
		`- Official Name: ${businessInfo.name}`,
		`- Alternate Name: ${businessInfo.alternateName}`,
		`- Phone: ${businessInfo.displayPhone} (${businessInfo.telephone})`,
		`- Location: ${businessInfo.address.display.en} (${businessInfo.address.display.ka})`,
		`- Operating Area: ${businessInfo.serviceArea.en} (${businessInfo.serviceArea.ka})`,
		`- Support: ${businessInfo.openingHoursText.en} (${businessInfo.openingHoursText.ka})`,
		`- Primary Language: Georgian (ka)`,
		`- Secondary Language: English (en)`,
		'',
		'## All Services Details',
	];

	for (const id of servicePageIds) {
		const service = serviceDetails[id as ServicePageId];
		lines.push(`### ${stripBrandTitle(pages[id].title.ka)}`);
		lines.push(`URL (KA): ${getPageUrl('ka', id)}`);
		lines.push(`URL (EN): ${getPageUrl('en', id)}`);
		lines.push(`Description (KA): ${service.description.ka}`);
		lines.push(`Description (EN): ${service.description.en}`);
		lines.push('Key Features (KA):');
		service.scope.forEach((item) => lines.push(`- ${item.ka}`));
		lines.push('');
	}

	lines.push('## General Pages');
	for (const id of indexablePageIdsByLocale.ka) {
		if (servicePageIds.includes(id)) continue;
		lines.push(
			`- [${stripBrandTitle(pages[id].title.ka)}](${getPageUrl('ka', id)}): ${pages[id].description.ka}`,
		);
	}

	lines.push('');

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
