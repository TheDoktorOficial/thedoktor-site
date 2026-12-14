// Fontes da página de notícias. Para adicionar ou remover uma fonte,
// basta editar esta lista (qualquer feed RSS ou Atom funciona).

export interface Feed {
	name: string;
	url: string;
}

export const FEEDS: Feed[] = [
	{ name: 'Tecnoblog', url: 'https://tecnoblog.net/feed/' },
	{ name: 'Canaltech', url: 'https://canaltech.com.br/rss/' },
	{ name: 'Olhar Digital', url: 'https://olhardigital.com.br/feed/' },
	{ name: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/index' },
	{ name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml' },
	{ name: 'Phoronix', url: 'https://www.phoronix.com/rss.php' },
];
