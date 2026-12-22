/** 2027 IRT Florida Open Grand Prix Championship — R2 TID 54440. */

export const FLORIDA_OPEN_SLUG = 'florida-open';
export const FLORIDA_OPEN_HREF = `/events/${FLORIDA_OPEN_SLUG}`;
export const FLORIDA_OPEN_TID = '54440';

const r2Website = (page: string, extra = '') =>
	`https://www.r2sports.com/website/${page}.asp?TID=${FLORIDA_OPEN_TID}${extra}`;

const eventWebsite = r2Website('event-website');

export const FLORIDA_OPEN_R2 = {
	website: eventWebsite,
	home: `https://www.r2sports.com/tourney/home.asp?TID=${FLORIDA_OPEN_TID}`,
	register: eventWebsite,
	divisions: r2Website('divisions-fees'),
	participants: r2Website('participants', '&display=YES'),
	eventInfo: r2Website('event-info'),
	hotel: r2Website('event-hotel'),
	contactDirector: r2Website('contact-director'),
} as const;

export const FLORIDA_OPEN_R2_LINKS: { href: string; label: string; blurb: string }[] = [
	{ href: FLORIDA_OPEN_R2.register, label: 'Register now', blurb: 'Online entry on R2 Sports. First 140 players only.' },
	{ href: FLORIDA_OPEN_R2.divisions, label: 'Divisions & fees', blurb: 'See every division and the entry fee for each.' },
	{ href: FLORIDA_OPEN_R2.participants, label: 'Registered players', blurb: 'Who is already in, as posted on R2.' },
	{ href: FLORIDA_OPEN_R2.eventInfo, label: 'Event info', blurb: 'Format, schedule notes, and tournament details.' },
	{ href: FLORIDA_OPEN_R2.hotel, label: 'Host hotel', blurb: 'Official hotel block for the championship weekend.' },
	{ href: FLORIDA_OPEN_R2.contactDirector, label: 'Contact director', blurb: 'Reach the tournament director through R2.' },
];

export const FLORIDA_OPEN = {
	slug: FLORIDA_OPEN_SLUG,
	href: FLORIDA_OPEN_HREF,
	name: '2027 IRT Florida Open Grand Prix Championship',
	shortName: 'IRT Florida Open',
	presentedBy: 'Team Dovetail',
	cityLine: 'Sarasota, FL',
	dateRange: 'April 8–11, 2027',
	dateHint: 'Apr 8–11',
	dateFull: 'April 8–11, 2027 · Sarasota, FL',
	startDate: '2027-04-08',
	endDate: '2027-04-11',
	venue: 'Sarasota YMCA',
	venueAddress: '1075 South Euclid Ave',
	venuePostal: '34237',
	playerCap: 140,
	heroImage: '/images/stops/florida-open-hero.webp',
	heroWidth: 1200,
	heroHeight: 900,
	flyerImage: '/images/stops/florida-open-flyer.webp',
	ogImage: '/images/stops/florida-open-og.webp',
	flyerWidth: 1080,
	flyerHeight: 1350,
	sanction: 'International Racquetball Tour (IRT) and the Florida Racquetball Grand Prix Championship',
	teaser:
		'The IRT Florida Open Grand Prix Championship, presented by Team Dovetail. Play alongside IRT talent in professional and amateur divisions at the Sarasota YMCA. Registration is open — first 140 players only.',
	mapsUrl: 'https://maps.google.com/?q=1075+South+Euclid+Ave,+Sarasota,+FL+34237',
} as const;
