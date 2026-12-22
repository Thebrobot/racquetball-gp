import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { FLORIDA_OPEN, FLORIDA_OPEN_HREF, FLORIDA_OPEN_R2, FLORIDA_OPEN_TID } from './florida-open';
import { getNextSeasonStop, SEASON_STOPS, SERIES_CHAMPIONSHIP } from './season-stops';

describe('series championship', () => {
	it('points to the IRT Florida Open page and open R2 registration', () => {
		assert.equal(SERIES_CHAMPIONSHIP.eventName, FLORIDA_OPEN.shortName);
		assert.equal(SERIES_CHAMPIONSHIP.cityLine, 'Sarasota, FL');
		assert.equal(SERIES_CHAMPIONSHIP.venue, 'Sarasota YMCA');
		assert.equal(SERIES_CHAMPIONSHIP.eventHref, FLORIDA_OPEN_HREF);
		assert.equal(SERIES_CHAMPIONSHIP.registerUrl, FLORIDA_OPEN_R2.register);
		assert.match(SERIES_CHAMPIONSHIP.registerUrl, new RegExp(`TID=${FLORIDA_OPEN_TID}`));
		assert.equal(SERIES_CHAMPIONSHIP.registerUrl, 'https://www.r2sports.com/website/event-website.asp?TID=54440');
		assert.equal(FLORIDA_OPEN_R2.register, FLORIDA_OPEN_R2.website);
		assert.equal(SERIES_CHAMPIONSHIP.image, FLORIDA_OPEN.heroImage);
	});

	it('is the next registration target after the 2026 tour stops', () => {
		assert.ok(SEASON_STOPS.every((s) => s.kind === 'done'));
		const next = getNextSeasonStop();
		assert.equal(next?.id, 'series-championship');
		assert.equal(next?.registerUrl, FLORIDA_OPEN_R2.register);
	});
});
