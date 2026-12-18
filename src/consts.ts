import siteData from './data/site.json';

export const SITE_TITLE = siteData.siteTitle;
export const SITE_DESCRIPTION = siteData.siteDescription;
export const NAV = siteData.nav.filter((item) => item.visible !== false);

// ID do editor do Google AdSense (ex.: "ca-pub-0000000000000000").
// Pode ser definido em src/data/site.json ou via variável de ambiente PUBLIC_ADSENSE_CLIENT_ID.
export const ADSENSE_CLIENT_ID = 4528881983
import.meta.env.PUBLIC_ADSENSE_CLIENT_ID || siteData.adsenseClientId || '4528881983';
