import type { ProductListPath, RouteHref, RoutePath } from '../types/site';

const categoryPathPrefix = '/san-pham/danh-muc/';

export const isRoutePath = (value: string): value is RoutePath =>
  value === '/' ||
  value === '/lien-he' ||
  value === '/san-pham' ||
  /^\/san-pham\/danh-muc\/[a-z0-9-]+$/.test(value) ||
  (/^\/san-pham\/[a-z0-9-]+$/.test(value) && value !== '/san-pham/danh-muc');

const baseUrl = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
const basePath = baseUrl === '/' ? '' : baseUrl.replace(/\/$/, '');

export const siteHref = (href: RouteHref): string => `${baseUrl}${href.replace(/^\/+/, '')}`;

export const siteAsset = (path: string): string => `${baseUrl}${path.replace(/^\/+/, '')}`;

/** Category listing path, e.g. `/san-pham/danh-muc/do-nhom`. */
export const productCategoryPath = (categorySlug: string): ProductListPath => `${categoryPathPrefix}${categorySlug}`;

export const isCategoryPath = (path: string): boolean => path.startsWith(categoryPathPrefix);

export const getCategorySlugFromPath = (path: string): string => path.slice(categoryPathPrefix.length);

export const getCurrentPath = (): RoutePath | null => {
  const pathname = basePath && (window.location.pathname === basePath || window.location.pathname.startsWith(`${basePath}/`))
    ? window.location.pathname.slice(basePath.length)
    : window.location.pathname;
  const path = pathname.replace(/\/$/, '') || '/';
  return isRoutePath(path) ? path : null;
};

export const navigateTo = (href: RouteHref) => {
  window.history.pushState({}, '', siteHref(href));
  window.dispatchEvent(new PopStateEvent('popstate'));
};
