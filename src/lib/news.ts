import { XMLParser } from 'fast-xml-parser';
import { FEEDS, type Feed } from '../data/feeds';

export interface NewsItem {
	title: string;
	url: string;
	source: string;
	date: Date | null;
	summary: string;
}

export interface NewsResult {
	items: NewsItem[];
	failed: string[];
	fetchedAt: Date;
}

const PER_FEED = 10;
const TIMEOUT_MS = 8000;
const CACHE_MS = 15 * 60 * 1000;

const parser = new XMLParser({
	ignoreAttributes: false,
	attributeNamePrefix: '@_',
	processEntities: true,
	htmlEntities: true,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Node = Record<string, any>;

const asArray = <T>(value: T | T[] | undefined): T[] =>
	value === undefined ? [] : Array.isArray(value) ? value : [value];

function text(value: unknown): string {
	if (value == null) return '';
	if (typeof value === 'string') return value;
	if (typeof value === 'number' || typeof value === 'boolean') return String(value);
	if (typeof value === 'object') return text((value as Node)['#text']);
	return '';
}

const NAMED: Record<string, string> = {
	amp: '&',
	lt: '<',
	gt: '>',
	quot: '"',
	apos: "'",
	nbsp: ' ',
	hellip: '…',
};

function decode(input: string): string {
	return input.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity: string) => {
		if (entity[0] === '#') {
			const hex = entity[1].toLowerCase() === 'x';
			const code = parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
			return Number.isFinite(code) && code > 0 && code < 0x110000
				? String.fromCodePoint(code)
				: match;
		}
		return NAMED[entity.toLowerCase()] ?? match;
	});
}

function clean(input: string): string {
	return decode(input.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function truncate(input: string, max: number): string {
	if (input.length <= max) return input;
	const cut = input.slice(0, max);
	const space = cut.lastIndexOf(' ');
	return cut.slice(0, space > 80 ? space : max).trimEnd() + '…';
}

function safeUrl(value: string): string | null {
	try {
		const url = new URL(value);
		return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
	} catch {
		return null;
	}
}

function pickLink(entry: Node): string {
	const link = entry.link;
	if (typeof link === 'string') return link.trim();
	const links = asArray<Node>(link);
	const preferred = links.find((l) => !l['@_rel'] || l['@_rel'] === 'alternate') ?? links[0];
	return String(preferred?.['@_href'] ?? text(preferred) ?? '').trim();
}

function parseFeed(xml: string, feed: Feed): NewsItem[] {
	const doc = parser.parse(xml) as Node;
	const entries: Node[] = doc.rss?.channel
		? asArray<Node>(asArray<Node>(doc.rss.channel)[0]?.item)
		: doc.feed
			? asArray<Node>(doc.feed.entry)
			: doc['rdf:RDF']
				? asArray<Node>(doc['rdf:RDF'].item)
				: [];

	const items: NewsItem[] = [];
	for (const entry of entries) {
		const title = clean(text(entry.title));
		const url = safeUrl(pickLink(entry));
		if (!title || !url) continue;

		const rawDate =
			text(entry.pubDate) || text(entry.published) || text(entry.updated) || text(entry['dc:date']);
		const parsed = rawDate ? new Date(rawDate) : null;
		const date = parsed && !Number.isNaN(parsed.getTime()) ? parsed : null;

		const summary = truncate(
			clean(text(entry.description) || text(entry.summary) || text(entry.content)),
			200,
		);

		items.push({ title, url, source: feed.name, date, summary });
	}

	return items.sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
}

async function loadFeed(feed: Feed): Promise<NewsItem[]> {
	const response = await fetch(feed.url, {
		signal: AbortSignal.timeout(TIMEOUT_MS),
		headers: {
			'user-agent': 'thedoktor-site/1.0 (leitor pessoal de feeds)',
			accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
		},
	});
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	return parseFeed(await response.text(), feed).slice(0, PER_FEED);
}

let cache: { at: number; value: NewsResult } | undefined;

export async function getNews(): Promise<NewsResult> {
	if (cache && Date.now() - cache.at < CACHE_MS) return cache.value;

	const results = await Promise.allSettled(FEEDS.map(loadFeed));
	const seen = new Set<string>();
	const items: NewsItem[] = [];
	const failed: string[] = [];

	results.forEach((result, index) => {
		if (result.status === 'fulfilled' && result.value.length > 0) {
			for (const item of result.value) {
				if (!seen.has(item.url)) {
					seen.add(item.url);
					items.push(item);
				}
			}
		} else {
			failed.push(FEEDS[index].name);
		}
	});

	items.sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));

	const value: NewsResult = { items, failed, fetchedAt: new Date() };
	if (items.length > 0) cache = { at: Date.now(), value };
	return value;
}
