export type InoxProductSlug = string;
export type InoxProductPath = `/san-pham/${string}`;
export type ProductListPath = '/san-pham' | `/san-pham/danh-muc/${string}`;
export type RoutePath = '/' | '/lien-he' | ProductListPath | InoxProductPath;
export type RouteHref = RoutePath;

export interface CompanyProfile {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  website: string;
  address: string;
  workshop: string;
}

export interface NavItem {
  label: string;
  href: RoutePath;
}

export type PillarIcon = 'vision' | 'mission' | 'values';

/** One of the three statements shown side by side under the business areas. */
export interface PillarCard {
  title: string;
  body: string;
  icon: PillarIcon;
}

export interface ServiceArea {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  bullets: string[];
  imageUrl: string;
  imageAlt: string;
}


export interface InoxProduct {
  slug: InoxProductSlug;
  path: InoxProductPath;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  highlights?: string[];
  useCases?: string[];
  imageUrl: string;
  imageAlt: string;
  imageCredit?: string;
  popular: boolean;
  showMaterialReferences?: boolean;
}

export interface MaterialReference {
  title: string;
  url: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}
