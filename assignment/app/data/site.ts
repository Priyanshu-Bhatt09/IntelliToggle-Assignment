export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Pricing', to: '/pricing' }
] as const

export const resourceLinks = [
  'Why IntelliToggle Is Different',
  'Customer Support',
  'Terms & Conditions',
  'Privacy Policy'
] as const

export const companyLinks = ['Pricing', 'Documentation', 'About Us'] as const

export const aiFeatures = [
  {
    icon: 'flag',
    title: 'AutoFlag AI (LLM-Assisted Flag Creation)',
    description:
      'Create new flags just by typing what you need. The AI names it, sets rules, and configures targeting for you.'
  },
  {
    icon: 'briefcase',
    title: 'SmartRamp AI (AI-Driven Rollout Optimization)',
    description:
      'Rollouts that adjust themselves. AI expands, pauses, or rolls back based on real-time metrics.'
  },
  {
    icon: 'spark',
    title: 'ExplainFlags AI (LLM Root-Cause + Insights)',
    description:
      'Understand issues instantly with AI-generated, plain-language insights tied to your flags.'
  },
  {
    icon: 'chart',
    title: 'AutoSegment AI (Behavioral Segmentation)',
    description:
      'Target the right users automatically. AI builds segments from live behavior, with no manual rules.'
  }
] as const

export const workflowCards = [
  {
    title: 'Connect',
    description: 'Install SDK in your Dart project in 2 mins.',
    layout: 'connect'
  },
  {
    title: 'Create Flags',
    description: 'Define features in IntelliToggle dashboard.',
    layout: 'create'
  },
  {
    title: 'Ship & Control',
    description: 'Flip switches anytime, see instant results.',
    layout: 'ship'
  }
] as const

export const pricingPlans = [
  {
    name: 'Standard',
    price: '$10',
    unit: '/month',
    badge: 'Billed annually',
    accent: 'light',
    cta: 'Subscribe',
    features: [
      'Core Feature Flags API',
      'Targeting Rules Engine',
      'Percentage Rollouts',
      'Client Side SDKs',
      'Kill Switch / Instant Rollback',
      'Dart Server SDK (OpenFeature)',
      'Multi-Tenant Architecture',
      'API Management Access',
      'SDK Caching and Offline Mode'
    ]
  },
  {
    name: 'Enhance',
    price: '$149',
    unit: '/month',
    badge: 'Billed annually',
    accent: 'featured',
    cta: 'Subscribe',
    spotlight: 'Popular',
    features: [
      'Multi-environment support (Dev / Staging / Prod)',
      'Unlimited feature flags and projects',
      'Advanced targeting rules with custom attributes',
      'Environment-specific flags',
      'Real-time streaming updates (WebSocket / gRPC)',
      'Analytics hooks (flag usage tracking)',
      'Built-in A/B testing / experimentation dashboard',
      'Audit logs (90-day retention + export in CSV/JSON)',
      'API access with multiple keys & custom roles'
    ]
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: '',
    badge: 'Billed annually',
    accent: 'light',
    cta: 'Contact Sales',
    features: [
      'Unlimited API calls',
      'Unlimited audit log retention (1 Years +)',
      'Full access to all SaaS modules',
      'Dedicated customer success manager',
      '24/7 support',
      'Custom SLA (e.g. 99.99% uptime, penalty clauses)',
      'Custom integrations (e.g VCS hooks, Terraform provider)',
      'White-labeled portal',
      'Optional on-premises deployment (air-gapped/secure hosting)'
    ]
  },
  {
    name: 'Enterprise Plus',
    price: 'Custom',
    unit: '',
    badge: 'Billed annually',
    accent: 'light',
    cta: 'Contact Sales',
    features: [
      'Standard Features',
      'Enhanced Features',
      'Enterprise Features',
      'DartCloud Functions',
      'DartStream',
      'DartCode AI'
    ]
  }
] as const

export const comparisonRows = [
  {
    feature: 'Core Feature Flags API',
    standard: 'check',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'Targeting Rules Engine',
    standard: 'check (basic)',
    enhanced: 'check (advanced + custom attributes)',
    enterprise: 'check'
  },
  {
    feature: 'Percentage Rollouts',
    standard: 'check (max 10 flags, 1 env)',
    enhanced: 'check (unlimited flags, multi-env, rule-based)',
    enterprise: 'check'
  },
  {
    feature: 'Kill Switch / Instant Rollback',
    standard: 'check',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'Multi-Environment Support',
    standard: 'cross',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'Unlimited Flags & Projects',
    standard: 'check (10 flags / 1 project)',
    enhanced: 'check (unlimited)',
    enterprise: 'check (unlimited)'
  },
  {
    feature: 'Environment-Specific Flags',
    standard: 'cross',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'Analytics Hooks (Flag Metrics)',
    standard: 'cross',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'A/B Testing / Experimentation Dashboard',
    standard: 'cross',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'Streaming Flag Updates (Real-Time)',
    standard: 'cross',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'SDK Caching & Offline Mode',
    standard: 'check',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'Client Side SDKs',
    standard: 'check',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'Dart Server SDK (OpenFeature)',
    standard: 'check',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'Multi-Tenant Architecture',
    standard: 'check',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'Audit Logs (Flag Changes)',
    standard: 'cross',
    enhanced: 'check (90 days + export)',
    enterprise: 'check (unlimited + export)'
  },
  {
    feature: 'API Management Access',
    standard: 'check',
    enhanced: 'check (multi-key + custom roles)',
    enterprise: 'check'
  },
  {
    feature: 'OpenFeature Compliance',
    standard: 'check',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'SSO (SAML)',
    standard: 'cross',
    enhanced: 'cross',
    enterprise: 'check'
  },
  {
    feature: 'IP Allowlisting',
    standard: 'cross',
    enhanced: 'check',
    enterprise: 'check'
  },
  {
    feature: 'Monthly API Calls',
    standard: '10k',
    enhanced: '100k (Overpricing available)',
    enterprise: 'Unlimited (Custom pricing)'
  },
  {
    feature: 'Log Retention',
    standard: '7 days',
    enhanced: '90 days',
    enterprise: 'Custom (1year+ if needed)'
  },
  {
    feature: 'Support SLA',
    standard: '72 hours',
    enhanced: '48 hours',
    enterprise: '24 hours'
  },
  {
    feature: 'Price',
    standard: '$10',
    enhanced: '$149',
    enterprise: 'Contact Sales',
    highlight: true
  }
] as const
