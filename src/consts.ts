import siteData from './data/site.json';

export const SITE_TITLE = siteData.siteTitle;
export const SITE_DESCRIPTION = siteData.siteDescription;
export const NAV = siteData.nav.filter((item) => item.visible !== false);
