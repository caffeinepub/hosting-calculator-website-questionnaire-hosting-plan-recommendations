export type WebsiteType = 
  | 'blog'
  | 'business'
  | 'ecommerce'
  | 'portfolio'
  | 'application'
  | 'enterprise';

export type MonthlyVisitors = 
  | 'under-1k'
  | '1k-10k'
  | '10k-50k'
  | '50k-100k'
  | '100k-500k'
  | 'over-500k';

export type CMSPlatform = 
  | 'wordpress'
  | 'drupal'
  | 'joomla'
  | 'static'
  | 'custom'
  | 'shopify'
  | 'magento'
  | 'woocommerce';

export type WebsiteSize = 
  | 'small'
  | 'medium'
  | 'large'
  | 'very-large';

export interface CalculatorAnswers {
  websiteType: WebsiteType;
  monthlyVisitors: MonthlyVisitors;
  cmsPlatform: CMSPlatform;
  websiteSize: WebsiteSize;
}

export interface HostingRecommendation {
  category: string;
  explanation: string;
  plans: HostingPlan[];
  caveats: string[];
}

export interface HostingPlan {
  provider: string;
  planName: string;
  category: string;
  priceRange: string;
  storage: string;
  bandwidth: string;
  bestFor: string;
  features: string[];
  rank: number;
}
