import { GRAND_PRIX_FACEBOOK_URL } from './social';
import { FLORIDA_OPEN, FLORIDA_OPEN_HREF, FLORIDA_OPEN_R2 } from './florida-open';

/** Grand Prix season stops: homepage bento + tournaments page (single source). */

export type StopKind = 'done' | 'next' | 'upcoming' | 'champ';

/** Named area in `.season-bento--creative` (see `grand-prix.css` grid-template-areas). */
export type SeasonBentoGridArea = 'marq' | 'c1' | 'c2' | 'wide' | 'champ';

export interface SeasonStopLink {
	href: string;
	label: string;
}

export interface SeasonStop {
	id: string;
	label: string;
	cityLine: string;
	dateHint: string;
	kind: StopKind;
	image: string;
	eventName: string;
	dateFull: string;
	teaser?: string;
	venue: string;
	/** R2 tournament home (registration) or mailto when not on R2 */
	registerUrl: string;
	bentoGridArea: SeasonBentoGridArea;
	/** Wikimedia / stock photo attribution (CC BY-SA), shown on cards */
	photoCredit?: string;
	/** On-site event page (promo hub or brackets). */
	eventHref?: string;
	/** On-site brackets hub (e.g. `/events/ocala-open#brackets`); omit when not published yet */
	bracketsHref?: string;
	/** On-site participants list (e.g. `/events/ocala-open/participants`); omit when not published yet */
	participantsHref?: string;
	/** Extra secondary links (R2 divisions, participants, hotel, …) */
	moreLinks?: SeasonStopLink[];
	/** Facebook “Watch live” on tournament cards when set */
	watchLiveUrl?: string;
	/** Show a disabled Watch live button (e.g. before the event weekend). */
	watchLiveDisabled?: boolean;
	/** ISO start date (YYYY-MM-DD) for countdowns */
	startDate?: string;
}

export const TOUR_STOP_COUNT = 3;

export const SEASON_STOPS: SeasonStop[] = [
	{
		id: 'stop-1',
		label: 'Lap 1 · Season opener',
		cityLine: 'Ocala, FL',
		dateHint: 'May 14–17',
		kind: 'done',
		image: '/images/stops/ocala-spotlight.webp',
		eventName: 'Ocala Open',
		dateFull: 'May 14–17, 2026 · Ocala, FL',
		teaser: 'The first Grand Prix stop in history. Be there when the clock starts.',
		venue: 'Frank DeLuca YMCA',
		registerUrl: 'https://www.r2sports.com/tourney/home.asp?TID=53697',
		bentoGridArea: 'marq',
		bracketsHref: '/events/ocala-open#brackets',
		participantsHref: '/events/ocala-open#participants',
		eventHref: '/events/ocala-open',
		watchLiveUrl: GRAND_PRIX_FACEBOOK_URL,
	},
	{
		id: 'stop-2',
		label: 'Lap 2',
		cityLine: 'Sarasota, FL',
		dateHint: 'Jul 10–12',
		kind: 'done',
		image: '/images/stops/stop-sarasota.webp',
		eventName: 'Sarasota Open',
		dateFull: 'July 10–12, 2026 · Sarasota, FL',
		teaser: 'Gulf Coast energy at the Sarasota YMCA, with full brackets and Grand Prix points on the line.',
		venue: 'Sarasota YMCA',
		registerUrl: 'https://www.r2sports.com/tourney/home.asp?TID=54249',
		bentoGridArea: 'c1',
		watchLiveUrl: GRAND_PRIX_FACEBOOK_URL,
		bracketsHref: '/events/sarasota-open#brackets',
		participantsHref: '/events/sarasota-open#participants',
		eventHref: '/events/sarasota-open',
	},
	{
		id: 'stop-3',
		label: 'Lap 3',
		cityLine: 'Port St. Lucie, FL',
		dateHint: 'Oct 23–25',
		kind: 'done',
		image: '/images/stops/stop-port-st-lucie.webp',
		eventName: 'Port St. Lucie Open',
		dateFull: 'October 23–25, 2026 · Port St. Lucie, FL',
		teaser: 'Treasure Coast racquetball at the civic center, with late-season points and playoff positioning.',
		venue: 'Civic Center',
		registerUrl: 'https://www.r2sports.com/tourney/home.asp?TID=54248',
		bentoGridArea: 'c2',
		watchLiveUrl: GRAND_PRIX_FACEBOOK_URL,
		bracketsHref: '/events/port-st-lucie-open#brackets',
		participantsHref: '/events/port-st-lucie-open#participants',
		eventHref: '/events/port-st-lucie-open',
		photoCredit:
			'Photo: Port St. Lucie City Hall, Birbie28 / Wikimedia Commons (CC BY-SA 4.0). Civic Center hosts the tournament.',
	},
];

/** Series championship after the three scored tour stops. */
export const SERIES_CHAMPIONSHIP: SeasonStop = {
	id: 'series-championship',
	label: 'Series championship',
	cityLine: FLORIDA_OPEN.cityLine,
	dateHint: FLORIDA_OPEN.dateHint,
	kind: 'champ',
	image: FLORIDA_OPEN.flyerImage,
	eventName: FLORIDA_OPEN.shortName,
	dateFull: FLORIDA_OPEN.dateFull,
	teaser: FLORIDA_OPEN.teaser,
	venue: FLORIDA_OPEN.venue,
	registerUrl: FLORIDA_OPEN_R2.register,
	bentoGridArea: 'champ',
	eventHref: FLORIDA_OPEN_HREF,
	startDate: FLORIDA_OPEN.startDate,
	moreLinks: [
		{ href: FLORIDA_OPEN_R2.divisions, label: 'Divisions & fees' },
		{ href: FLORIDA_OPEN_R2.participants, label: 'Who is in' },
	],
};

/** Homepage bento, tournaments grid, and hero strip: tour stops plus series championship. */
export const GRAND_PRIX_FULL_SCHEDULE: SeasonStop[] = [...SEASON_STOPS, SERIES_CHAMPIONSHIP];

/** Next scored stop, or the series championship once every 2026 tour stop is played. */
export function getNextSeasonStop(): SeasonStop | undefined {
	return (
		SEASON_STOPS.find((s) => s.kind === 'next') ??
		SEASON_STOPS.find((s) => s.kind === 'upcoming') ??
		(SERIES_CHAMPIONSHIP.registerUrl && SERIES_CHAMPIONSHIP.registerUrl !== '#'
			? SERIES_CHAMPIONSHIP
			: undefined)
	);
}
