import type { ProductListPath, RouteHref, RoutePath } from '../types/site';

const categoryPathPrefix = '/san-pham/danh-muc/';

export const isRoutePath = (value: string): value is RoutePath =>
  value === '/' ||
  value === '/gioi-thieu' ||
  value === '/lien-he' ||
  value === '/chinh-sach-bao-mat' ||
  value === '/san-pham' ||
  /^\/san-pham\/danh-muc\/[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(value) ||
  (/^\/san-pham\/[a-z0-9-]+$/.test(value) && value !== '/san-pham/danh-muc');

const baseUrl = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
const basePath = baseUrl === '/' ? '' : baseUrl.replace(/\/$/, '');

export const siteHref = (href: RouteHref): string => `${baseUrl}${href.replace(/^\/+/, '')}`;

export const siteAsset = (path: string): string => `${baseUrl}${path.replace(/^\/+/, '')}`;

/**
 * Listing path for a category, e.g. `/san-pham/danh-muc/do-nhom`, or for one of
 * its sub-categories, e.g. `/san-pham/danh-muc/do-nhom/ong-nhom`.
 */
export const productCategoryPath = (categorySlug: string, subcategorySlug?: string): ProductListPath =>
  subcategorySlug ? `${categoryPathPrefix}${categorySlug}/${subcategorySlug}` : `${categoryPathPrefix}${categorySlug}`;

export const isCategoryPath = (path: string): boolean => path.startsWith(categoryPathPrefix);

const categorySegments = (path: string): string[] => path.slice(categoryPathPrefix.length).split('/');

export const getCategorySlugFromPath = (path: string): string => categorySegments(path)[0];

export const getSubcategorySlugFromPath = (path: string): string | undefined => categorySegments(path)[1] || undefined;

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
