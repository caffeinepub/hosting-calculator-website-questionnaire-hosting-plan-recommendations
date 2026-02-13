import { HostingPlan } from '../features/calculator/types';

export const hostingCatalog: HostingPlan[] = [
  // Shared Hosting Plans
  {
    provider: 'Bluehost',
    planName: 'Basic',
    category: 'shared',
    priceRange: '$2.95 - $9.99/mo',
    storage: '50 GB SSD',
    bandwidth: 'Unmetered',
    bestFor: 'Small blogs and personal websites',
    features: ['Free SSL', 'Free domain (1 year)', '24/7 support', 'WordPress optimized'],
    rank: 1
  },
  {
    provider: 'SiteGround',
    planName: 'StartUp',
    category: 'shared',
    priceRange: '$3.99 - $17.99/mo',
    storage: '10 GB',
    bandwidth: '~10k visits/mo',
    bestFor: 'Single website with moderate traffic',
    features: ['Free SSL', 'Daily backups', 'Free CDN', 'Email included'],
    rank: 2
  },
  {
    provider: 'HostGator',
    planName: 'Hatchling',
    category: 'shared',
    priceRange: '$2.75 - $10.95/mo',
    storage: 'Unmetered',
    bandwidth: 'Unmetered',
    bestFor: 'Budget-conscious beginners',
    features: ['Free SSL', 'Unmetered bandwidth', '1-click installs', '45-day money back'],
    rank: 3
  },
  
  // VPS Hosting Plans
  {
    provider: 'DigitalOcean',
    planName: 'Basic Droplet',
    category: 'vps',
    priceRange: '$6 - $48/mo',
    storage: '25 GB - 200 GB SSD',
    bandwidth: '1 TB - 5 TB',
    bestFor: 'Developers and growing applications',
    features: ['Full root access', 'Scalable resources', 'Global data centers', 'API access'],
    rank: 1
  },
  {
    provider: 'Linode',
    planName: 'Shared CPU',
    category: 'vps',
    priceRange: '$5 - $96/mo',
    storage: '25 GB - 320 GB SSD',
    bandwidth: '1 TB - 8 TB',
    bestFor: 'Medium traffic sites needing flexibility',
    features: ['99.9% uptime SLA', 'DDoS protection', 'Backups available', 'Load balancers'],
    rank: 2
  },
  {
    provider: 'Vultr',
    planName: 'Cloud Compute',
    category: 'vps',
    priceRange: '$6 - $96/mo',
    storage: '55 GB - 800 GB SSD',
    bandwidth: '2 TB - 12 TB',
    bestFor: 'High-performance applications',
    features: ['100% SSD', 'Instant deployment', 'Multiple OS options', 'Snapshots'],
    rank: 3
  },

  // Managed WordPress Hosting
  {
    provider: 'WP Engine',
    planName: 'Startup',
    category: 'managed-wordpress',
    priceRange: '$20 - $30/mo',
    storage: '10 GB',
    bandwidth: '50 GB (~25k visits/mo)',
    bestFor: 'Professional WordPress sites',
    features: ['Automated backups', 'Free SSL', 'CDN included', 'Staging environment'],
    rank: 1
  },
  {
    provider: 'Kinsta',
    planName: 'Starter',
    category: 'managed-wordpress',
    priceRange: '$35/mo',
    storage: '10 GB',
    bandwidth: '~25k visits/mo',
    bestFor: 'Performance-focused WordPress sites',
    features: ['Google Cloud Platform', 'Free CDN', 'Daily backups', 'Premium migrations'],
    rank: 2
  },
  {
    provider: 'Flywheel',
    planName: 'Tiny',
    category: 'managed-wordpress',
    priceRange: '$15/mo',
    storage: '5 GB',
    bandwidth: '~5k visits/mo',
    bestFor: 'Small WordPress projects',
    features: ['Free SSL', 'Nightly backups', 'Staging sites', 'Collaboration tools'],
    rank: 3
  },

  // Cloud Hosting Plans
  {
    provider: 'AWS',
    planName: 'Lightsail',
    category: 'cloud',
    priceRange: '$3.50 - $160/mo',
    storage: '20 GB - 640 GB SSD',
    bandwidth: '1 TB - 7 TB',
    bestFor: 'Scalable applications with variable traffic',
    features: ['Auto-scaling', 'Load balancing', 'Global infrastructure', 'Pay-as-you-go'],
    rank: 1
  },
  {
    provider: 'Google Cloud',
    planName: 'Compute Engine',
    category: 'cloud',
    priceRange: '$5 - $200+/mo',
    storage: 'Customizable',
    bandwidth: 'Pay per GB',
    bestFor: 'Enterprise applications',
    features: ['Live migration', 'Custom machine types', 'Preemptible VMs', 'Global network'],
    rank: 2
  },
  {
    provider: 'Cloudflare',
    planName: 'Pages',
    category: 'cloud',
    priceRange: 'Free - $20/mo',
    storage: 'Unlimited',
    bandwidth: 'Unlimited',
    bestFor: 'Static sites and JAMstack applications',
    features: ['Free SSL', 'Global CDN', 'Automatic deployments', 'DDoS protection'],
    rank: 3
  },

  // Dedicated Hosting Plans
  {
    provider: 'InMotion',
    planName: 'Essential',
    category: 'dedicated',
    priceRange: '$139.99/mo',
    storage: '1 TB HDD',
    bandwidth: '6 TB',
    bestFor: 'High-traffic sites needing dedicated resources',
    features: ['Full root access', 'Free SSL', 'DDoS protection', 'Server management'],
    rank: 1
  },
  {
    provider: 'Liquid Web',
    planName: 'Intel Xeon 1230',
    category: 'dedicated',
    priceRange: '$169/mo',
    storage: '500 GB SSD',
    bandwidth: '5 TB',
    bestFor: 'Mission-critical applications',
    features: ['100% uptime SLA', 'Fully managed', 'ServerSecure protection', 'Backups'],
    rank: 2
  },
  {
    provider: 'A2 Hosting',
    planName: 'Warp 1',
    category: 'dedicated',
    priceRange: '$155.99/mo',
    storage: '2 x 500 GB SSD',
    bandwidth: '10 TB',
    bestFor: 'Performance-critical workloads',
    features: ['Turbo servers', 'Free SSL', 'Anytime money back', 'Root access'],
    rank: 3
  },

  // E-commerce Hosting
  {
    provider: 'Shopify',
    planName: 'Basic',
    category: 'ecommerce',
    priceRange: '$39/mo',
    storage: 'Unlimited',
    bandwidth: 'Unlimited',
    bestFor: 'Small to medium online stores',
    features: ['PCI compliant', 'Free SSL', 'Abandoned cart recovery', 'Multiple payment gateways'],
    rank: 1
  },
  {
    provider: 'BigCommerce',
    planName: 'Standard',
    category: 'ecommerce',
    priceRange: '$39/mo',
    storage: 'Unlimited',
    bandwidth: 'Unlimited',
    bestFor: 'Growing e-commerce businesses',
    features: ['No transaction fees', 'Free SSL', 'Multi-channel selling', 'Advanced SEO'],
    rank: 2
  },
  {
    provider: 'WooCommerce Hosting',
    planName: 'SiteGround E-commerce',
    category: 'ecommerce',
    priceRange: '$3.99 - $14.99/mo',
    storage: '10 GB - 40 GB',
    bandwidth: '~10k - 100k visits/mo',
    bestFor: 'WordPress-based online stores',
    features: ['WooCommerce optimized', 'Free SSL', 'PCI compliance', 'Daily backups'],
    rank: 3
  }
];
