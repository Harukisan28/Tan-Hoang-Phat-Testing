export type InoxProductSlug = string;
export type InoxProductPath = `/san-pham/${string}`;
export type ProductListPath = '/san-pham' | `/san-pham/danh-muc/${string}`;
export type RoutePath = '/' | '/gioi-thieu' | '/lien-he' | '/chinh-sach-bao-mat' | ProductListPath | InoxProductPath;
export type RouteHref = RoutePath;

/** A named person customers can call directly. */
export interface CompanyContact {
  name: string;
  phone: string;
}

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
  contacts: CompanyContact[];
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

/** One numbered step of the production flow (8 steps). */
export interface ProductionStep {
  title: string;
}

export type SalesStepIcon =
  | 'documents'
  | 'prospect'
  | 'approach'
  | 'presentation'
  | 'quote'
  | 'close'
  | 'care';

/** One numbered step of the sales flow (7 steps). */
export interface SalesStep {
  /** "Bước 1" … "Bước 7". */
  step: string;
  title: string;
  icon: SalesStepIcon;
}


export interface InoxProduct {
  slug: InoxProductSlug;
  path: InoxProductPath;
  title: string;
  category: string;
  /** Optional second level, from the sheet's `category 2` column. */
  subcategory?: string;
  shortDescription: string;
  description: string;
  /** Line printed right under the product photo, from the sheet's `mô tả` column. */
  summary?: string;
  highlights?: string[];
  useCases?: string[];
  imageUrl: string;
  /** Every photo in the sheet's `image` cell; `imageUrl` is always the first one. */
  imageUrls?: string[];
  imageAlt: string;
  imageCredit?: string;
  showMaterialReferences?: boolean;
}

export interface MaterialReference {
  title: string;
  url: string;
}

/** One block of the privacy policy page. */
export interface PolicySection {
  id: string;
  title: string;
  paragraphs: string[];
}

export type ContactAudienceId = 'new' | 'existing' | 'partner' | 'career' | 'other';

/** Everything the three-step contact form collects before it is sent. */
export interface ContactInquiry {
  audience: ContactAudienceId;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  industry: string;
  province: string;
  interests: string[];
  message: string;
}

export type ContactInquiryErrors = Partial<Record<'name' | 'email' | 'phone' | 'company' | 'message', string>>;
