import { inoxProducts } from './siteData';
import type { InoxProduct } from '../types/site';
import { summarizeProductDetails } from '../utils/productDetails';

interface VisualizationCell {
  v?: unknown;
  f?: unknown;
}

interface VisualizationResponse {
  status?: string;
  errors?: Array<{ reason?: string; message?: string }>;
  table?: {
    cols?: Array<{ label?: string; id?: string }>;
    rows?: Array<{ c?: Array<VisualizationCell | null> }>;
  };
}

const requiredColumns = ['name', 'category', 'image', 'details'] as const;

/** `category 2` is optional: it adds a second level inside a category. */
const subcategoryColumns = ['category 2', 'category2', 'category 2 (tùy chọn)'] as const;

/** `mô tả` is optional: it is printed under the product photo on the detail page. */
const captionColumns = ['mô tả', 'mo ta', 'mota', 'mô tả sản phẩm', 'mô tả ngắn', 'description'] as const;

let activeRequest: { key: string; promise: Promise<InoxProduct[]> } | null = null;

const normalizeSearchText = (value: string) => value
  .trim()
  .toLocaleLowerCase('vi')
  .replace(/đ/g, 'd')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '');

const normalizeSlug = (value: string) => normalizeSearchText(value)
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

export function searchProducts(products: InoxProduct[], query: string): InoxProduct[] {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return [];

  return products.filter((product) => normalizeSearchText([
    product.title,
    product.category,
    product.subcategory ?? '',
    product.shortDescription,
    product.summary ?? '',
    product.description,
  ].join(' ')).includes(normalizedQuery));
}

const asText = (value: unknown) => typeof value === 'string' || typeof value === 'number'
  ? String(value).trim()
  : '';

/**
 * The `image` cell holds one or more links, separated by a space (a line break
 * works too). Only `https` links survive, so a stray note in the cell is
 * ignored. Commas only split when another link follows, because Cloudinary
 * transformations (`c_limit,w_1200`) contain one.
 */
const parseImageUrls = (value: string): string[] => {
  /* A comma only separates two links when another link follows it; Cloudinary
   * transformations (`c_limit,w_1200`) keep theirs. */
  const candidates = (value.match(/https?:\/\/[^\s;]+/gi) ?? [])
    .flatMap((match) => match.split(/,(?=https?:\/\/)/i))
    .map((candidate) => candidate.replace(/[",;)]+$/, '').trim())
    .filter(Boolean);

  const urls = candidates
    .map((candidate) => {
      try {
        const url = new URL(candidate);
        return url.protocol === 'https:' ? url.toString() : '';
      } catch {
        return '';
      }
    })
    .filter(Boolean);

  return urls.filter((url, index) => urls.indexOf(url) === index);
};

const shortText = (value: string, maxLength = 160) => {
  if (value.length <= maxLength) return value;
  const cutoff = value.lastIndexOf(' ', maxLength - 1);
  return `${value.slice(0, cutoff > 80 ? cutoff : maxLength - 1).trim()}…`;
};

const productSummary = (details: string) => {
  const summary = summarizeProductDetails(details);
  return summary || shortText(details.replace(/\s+/g, ' '));
};

export function parseProductCatalogResponse(response: VisualizationResponse): InoxProduct[] {
  if (response.status && response.status !== 'ok') {
    throw new Error(response.errors?.[0]?.message || 'Google Sheets returned an error.');
  }

  const columns = response.table?.cols ?? [];
  const columnIndexes = new Map(columns.map((column, index) => [
    (column.label || column.id || '').trim().toLocaleLowerCase('vi'),
    index,
  ]));

  if (requiredColumns.some((column) => !columnIndexes.has(column))) {
    throw new Error('The sheet must include name, category, image, and details columns.');
  }

  const subcategoryIndex = subcategoryColumns
    .map((column) => columnIndexes.get(column))
    .find((index): index is number => index !== undefined);

  const captionIndex = captionColumns
    .map((column) => columnIndexes.get(column))
    .find((index): index is number => index !== undefined);

  const usedSlugs = new Set<string>();
  const products: InoxProduct[] = [];

  for (const row of response.table?.rows ?? []) {
    const cellValue = (index: number | undefined) => {
      if (index === undefined) return '';
      const cell = row.c?.[index];
      return asText(cell?.v ?? cell?.f ?? '');
    };
    const valueAt = (column: (typeof requiredColumns)[number]) => cellValue(columnIndexes.get(column));

    const title = valueAt('name');
    const category = valueAt('category');
    const imageUrls = parseImageUrls(valueAt('image'));
    const details = valueAt('details');
    const subcategory = cellValue(subcategoryIndex);
    const summary = captionIndex === undefined ? '' : cellValue(captionIndex);

    if (!title || !category || !details || imageUrls.length === 0) continue;

    /* The first link is the product's photo everywhere; the rest feed the gallery. */
    const imageUrl = imageUrls[0];

    const baseSlug = normalizeSlug(title) || `product-${products.length + 1}`;
    let slug = baseSlug;
    let duplicateIndex = 2;
    while (usedSlugs.has(slug)) {
      slug = `${baseSlug}-${duplicateIndex}`;
      duplicateIndex += 1;
    }
    usedSlugs.add(slug);

    products.push({
      slug,
      path: `/san-pham/${slug}`,
      title,
      category,
      subcategory: subcategory || undefined,
      /* Search reads one flat line; the rendered cell keeps its own line breaks. */
      shortDescription: summary.replace(/\s+/g, ' ').trim() || productSummary(details),
      description: details,
      summary: summary || undefined,
      imageUrl,
      imageUrls,
      imageAlt: `Ảnh ${title}`,
    });
  }

  return products;
}

function requestProductCatalogFromSheet(sheetId: string, sheetGid: string): Promise<InoxProduct[]> {
  return new Promise((resolve, reject) => {
    const callbackName = `__tanHoangPhatProducts_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const globalWindow = window as unknown as Record<string, unknown>;
    const script = document.createElement('script');
    const requestUrl = new URL(`https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq`);

    requestUrl.searchParams.set('gid', sheetGid);
    requestUrl.searchParams.set('headers', '1');
    requestUrl.searchParams.set('tqx', `out:json;responseHandler:${callbackName}`);
    requestUrl.searchParams.set('_', String(Date.now()));

    const cleanup = () => {
      window.clearTimeout(timeoutId);
      script.removeEventListener('error', handleError);
      script.remove();
      delete globalWindow[callbackName];
    };

    const handleError = () => {
      cleanup();
      reject(new Error('Could not load the published Google Sheet.'));
    };

    const timeoutId = window.setTimeout(() => {
      cleanup();
      reject(new Error('The Google Sheet request timed out.'));
    }, 12_000);

    globalWindow[callbackName] = (response: VisualizationResponse) => {
      cleanup();
      try {
        const products = parseProductCatalogResponse(response);
        if (products.length === 0) throw new Error('No valid product rows were found in the sheet.');
        resolve(products);
      } catch (error) {
        reject(error instanceof Error ? error : new Error('The Google Sheet data could not be parsed.'));
      }
    };

    script.async = true;
    script.src = requestUrl.toString();
    script.addEventListener('error', handleError, { once: true });
    document.head.append(script);
  });
}

export function fetchProductCatalogFromSheet(sheetId: string, sheetGid = '0'): Promise<InoxProduct[]> {
  const key = `${sheetId}:${sheetGid}`;
  if (activeRequest?.key === key) return activeRequest.promise;

  const promise = requestProductCatalogFromSheet(sheetId, sheetGid);
  activeRequest = { key, promise };
  const clearRequest = () => {
    if (activeRequest?.promise === promise) activeRequest = null;
  };
  void promise.then(clearRequest, clearRequest);
  return promise;
}

export interface ProductSubcategory {
  /** Empty when the sheet leaves `category 2` blank for these rows. */
  subcategory: string;
  products: InoxProduct[];
}

export interface ProductCategory {
  category: string;
  products: InoxProduct[];
  /** Products of this category split by the optional `category 2` column. */
  subcategories: ProductSubcategory[];
}

/** URL-safe slug for a category name, used by `/san-pham/danh-muc/<slug>`. */
export const productCategorySlug = (category: string): string => normalizeSlug(category) || 'khac';

export const findCategoryBySlug = (categories: ProductCategory[], slug: string): ProductCategory | null =>
  categories.find((category) => productCategorySlug(category.category) === slug) ?? null;

/**
 * Finds the catalogue category that matches every keyword, ignoring case and
 * Vietnamese diacritics, so a homepage tile can follow a category the moment
 * the sheet gains one.
 */
export const findCategoryByKeywords = (
  categories: ProductCategory[],
  keywords: string[],
): ProductCategory | null => {
  const needles = keywords.map(normalizeSearchText).filter(Boolean);
  if (needles.length === 0) return null;

  return categories.find(({ category }) => {
    const haystack = normalizeSearchText(category);
    return needles.every((needle) => haystack.includes(needle));
  }) ?? null;
};

/** Sub-category URL slug, used by `/san-pham/danh-muc/<category>/<sub-category>`. */
export const productSubcategorySlug = (subcategory: string): string => normalizeSlug(subcategory) || 'khac';

export const findSubcategoryBySlug = (
  category: ProductCategory | null,
  slug: string,
): ProductSubcategory | null =>
  category?.subcategories.find(
    (group) => group.subcategory && productSubcategorySlug(group.subcategory) === slug,
  ) ?? null;

export type ProductSortDirection = 'asc' | 'desc';

/** Listing pages read A–Z (or Z–A) whatever order the sheet rows arrive in. */
export const sortProductsAlphabetically = (
  products: InoxProduct[],
  direction: ProductSortDirection = 'asc',
): InoxProduct[] => {
  const sorted = [...products].sort((first, second) => first.title.localeCompare(second.title, 'vi'));
  return direction === 'desc' ? sorted.reverse() : sorted;
};

export function groupProductsByCategory(products: InoxProduct[]): ProductCategory[] {
  const groupedProducts = new Map<string, Map<string, InoxProduct[]>>();

  for (const product of products) {
    const category = product.category.trim() || 'Khác';
    const subcategory = product.subcategory?.trim() ?? '';
    const categoryGroups = groupedProducts.get(category) ?? new Map<string, InoxProduct[]>();
    const subcategoryProducts = categoryGroups.get(subcategory) ?? [];
    subcategoryProducts.push(product);
    categoryGroups.set(subcategory, subcategoryProducts);
    groupedProducts.set(category, categoryGroups);
  }

  return Array.from(groupedProducts, ([category, categoryGroups]) => {
    const subcategories = Array.from(categoryGroups, ([subcategory, subcategoryProducts]) => ({
      subcategory,
      products: subcategoryProducts,
    })).sort((first, second) => {
      // Rows without `category 2` stay at the top instead of sorting as an empty label.
      if (!first.subcategory || !second.subcategory) return (first.subcategory ? 1 : 0) - (second.subcategory ? 1 : 0);
      return first.subcategory.localeCompare(second.subcategory, 'vi');
    });

    return {
      category,
      products: subcategories.flatMap((group) => group.products),
      subcategories,
    };
  }).sort((first, second) => first.category.localeCompare(second.category, 'vi'));
}

export const fallbackProducts = inoxProducts;
