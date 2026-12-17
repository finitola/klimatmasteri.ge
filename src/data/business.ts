import { SITE_URL } from './site';

export const businessInfo = {
	name: 'KlimatMasteri',
	alternateName: 'კლიმატმასტერი',
	industry: 'HVAC/R and air-conditioning services',
	website: SITE_URL,
	logoUrl: `${SITE_URL}/android-chrome-512x512.png`,
	telephone: '+995514128821',
	displayPhone: '+995 514 12 88 21',
	whatsappHref: 'https://wa.me/995514128821',
	address: {
		countryCode: 'GE',
		locality: { ka: 'თბილისი', en: 'Tbilisi' },
		region: { ka: 'საბურთალო', en: 'Saburtalo' },
		postalCode: '0160',
		display: {
			ka: 'საქართველო, თბილისი, საბურთალო, 0160',
			en: 'Georgia, Tbilisi, Saburtalo, 0160',
		},
	},
	socialProfiles: [
		{ id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/klimatmasteri' },
		{ id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/klimatmasteri.ge/' },
		{ id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@klimatmasteri.ge' },
		{ id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/klimatmasteri/' },
		{ id: 'x', label: 'X', href: 'https://x.com/klimatmasteri' },
	],
	serviceArea: {
		ka: 'თბილისი და მისი შემოგარენი',
		en: 'Tbilisi and the surrounding area',
	},
	openingHoursText: {
		ka: 'ვმუშაობთ 24/7',
		en: 'Open 24/7',
	},
	languages: [
		{ code: 'ka', name: 'Georgian' },
		{ code: 'en', name: 'English' },
	],
	description: {
		ka: 'KlimatMasteri გთავაზობთ კონდიციონერის მონტაჟის, დიაგნოსტიკის, შეკეთებისა და ტექნიკური მომსახურების სერვისებს თბილისსა და მის შემოგარენში.',
		en: 'KlimatMasteri provides air-conditioner installation, diagnostics, repair, and maintenance services in Tbilisi and the surrounding area.',
	},
	missingPublicDetails: [
		'Confirmation that the Google Business Profile address is a customer-facing, staffed location with permanent business signage; otherwise the profile address should remain hidden for a service-area business',
		'Verified business email address',
		'Official Google Business Profile URL',
		'Confirmed accepted payment methods',
	],
} as const;
