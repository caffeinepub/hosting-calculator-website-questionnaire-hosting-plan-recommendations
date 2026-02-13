import { CalculatorAnswers, HostingRecommendation, HostingPlan } from '../calculator/types';
import { hostingCatalog } from '../../data/hostingCatalog';

export function generateRecommendation(answers: CalculatorAnswers): HostingRecommendation {
  const category = determineHostingCategory(answers);
  const explanation = generateExplanation(answers, category);
  const plans = selectTopPlans(answers, category);
  const caveats = generateCaveats();

  return {
    category,
    explanation,
    plans,
    caveats
  };
}

function determineHostingCategory(answers: CalculatorAnswers): string {
  const { websiteType, monthlyVisitors, cmsPlatform } = answers;

  // E-commerce specific
  if (websiteType === 'ecommerce' || cmsPlatform === 'shopify' || cmsPlatform === 'magento' || cmsPlatform === 'woocommerce') {
    if (monthlyVisitors === 'under-1k' || monthlyVisitors === '1k-10k') {
      return 'ecommerce';
    }
    return 'cloud';
  }

  // WordPress specific
  if (cmsPlatform === 'wordpress') {
    if (monthlyVisitors === 'under-1k' || monthlyVisitors === '1k-10k') {
      return 'shared';
    }
    if (monthlyVisitors === '10k-50k' || monthlyVisitors === '50k-100k') {
      return 'managed-wordpress';
    }
    return 'cloud';
  }

  // Static sites
  if (cmsPlatform === 'static') {
    return 'cloud';
  }

  // High traffic sites
  if (monthlyVisitors === 'over-500k') {
    return 'dedicated';
  }

  if (monthlyVisitors === '100k-500k') {
    if (websiteType === 'enterprise' || websiteType === 'application') {
      return 'dedicated';
    }
    return 'cloud';
  }

  // Medium traffic
  if (monthlyVisitors === '50k-100k' || monthlyVisitors === '10k-50k') {
    if (websiteType === 'application' || websiteType === 'enterprise') {
      return 'vps';
    }
    return 'vps';
  }

  // Low traffic - shared hosting
  return 'shared';
}

function generateExplanation(answers: CalculatorAnswers, category: string): string {
  const { websiteType, monthlyVisitors, cmsPlatform, websiteSize } = answers;

  const visitorText = getVisitorText(monthlyVisitors);
  const typeText = getWebsiteTypeText(websiteType);
  const cmsText = getCMSText(cmsPlatform);
  const sizeText = getSizeText(websiteSize);

  let explanation = `Based on your ${typeText} with ${visitorText} monthly visitors`;
  
  if (cmsPlatform !== 'custom') {
    explanation += ` using ${cmsText}`;
  }
  
  explanation += ` and a ${sizeText} site size, `;

  switch (category) {
    case 'shared':
      explanation += 'shared hosting is the most cost-effective solution. It provides sufficient resources for your current needs while keeping costs low.';
      break;
    case 'vps':
      explanation += 'VPS hosting offers the right balance of performance, control, and cost. You\'ll have dedicated resources to handle your traffic reliably.';
      break;
    case 'managed-wordpress':
      explanation += 'managed WordPress hosting is ideal for your needs. You\'ll get WordPress-optimized performance, automatic updates, and expert support.';
      break;
    case 'cloud':
      explanation += 'cloud hosting provides the scalability and reliability you need. It can automatically handle traffic spikes and offers excellent uptime.';
      break;
    case 'dedicated':
      explanation += 'dedicated hosting is recommended for your high-traffic requirements. You\'ll have exclusive server resources ensuring maximum performance and security.';
      break;
    case 'ecommerce':
      explanation += 'specialized e-commerce hosting is your best choice. These platforms are optimized for online stores with built-in payment processing and security features.';
      break;
    default:
      explanation += 'we recommend exploring multiple hosting options to find the best fit for your specific requirements.';
  }

  return explanation;
}

function selectTopPlans(answers: CalculatorAnswers, category: string): HostingPlan[] {
  // Filter plans by category
  let filteredPlans = hostingCatalog.filter(plan => plan.category === category);

  // If we don't have enough plans in the category, add some alternatives
  if (filteredPlans.length < 3) {
    const alternativeCategory = getAlternativeCategory(category);
    const alternativePlans = hostingCatalog.filter(plan => plan.category === alternativeCategory);
    filteredPlans = [...filteredPlans, ...alternativePlans];
  }

  // Sort by rank and return top 3
  return filteredPlans
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 3);
}

function getAlternativeCategory(category: string): string {
  const alternatives: Record<string, string> = {
    'shared': 'vps',
    'vps': 'cloud',
    'managed-wordpress': 'shared',
    'cloud': 'vps',
    'dedicated': 'cloud',
    'ecommerce': 'cloud'
  };
  return alternatives[category] || 'shared';
}

function getVisitorText(visitors: string): string {
  const texts: Record<string, string> = {
    'under-1k': 'under 1,000',
    '1k-10k': '1,000-10,000',
    '10k-50k': '10,000-50,000',
    '50k-100k': '50,000-100,000',
    '100k-500k': '100,000-500,000',
    'over-500k': 'over 500,000'
  };
  return texts[visitors] || visitors;
}

function getWebsiteTypeText(type: string): string {
  const texts: Record<string, string> = {
    'blog': 'blog',
    'business': 'business website',
    'ecommerce': 'e-commerce store',
    'portfolio': 'portfolio site',
    'application': 'web application',
    'enterprise': 'enterprise website'
  };
  return texts[type] || type;
}

function getCMSText(cms: string): string {
  const texts: Record<string, string> = {
    'wordpress': 'WordPress',
    'drupal': 'Drupal',
    'joomla': 'Joomla',
    'static': 'static site generator',
    'custom': 'custom platform',
    'shopify': 'Shopify',
    'magento': 'Magento',
    'woocommerce': 'WooCommerce'
  };
  return texts[cms] || cms;
}

function getSizeText(size: string): string {
  const texts: Record<string, string> = {
    'small': 'small',
    'medium': 'medium',
    'large': 'large',
    'very-large': 'very large'
  };
  return texts[size] || size;
}

function generateCaveats(): string[] {
  return [
    'Prices shown are estimates and may vary based on promotional offers, contract length, and additional features.',
    'Actual performance depends on your specific website optimization, code quality, and content delivery strategy.',
    'Most providers offer money-back guarantees - test the service before committing long-term.',
    'Consider factors like customer support quality, backup policies, and migration assistance when making your final decision.',
    'Traffic estimates are approximate - monitor your actual usage and upgrade as needed.'
  ];
}
