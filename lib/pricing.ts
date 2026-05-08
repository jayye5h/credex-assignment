// Pricing data for AI tools
export interface ToolPricing {
  name: string;
  tiers: {
    name: string;
    price: number; // monthly price in USD
    features: string[];
    limits?: {
      requests?: number;
      tokens?: number;
      images?: number;
    };
  }[];
  usagePricing?: {
    perRequest?: number;
    perToken?: number;
    perImage?: number;
  };
}

// Official pricing data as of May 2024
export const AI_TOOL_PRICING: ToolPricing[] = [
  {
    name: 'ChatGPT',
    tiers: [
      {
        name: 'Free',
        price: 0,
        features: ['Basic chat', 'Limited GPT-3.5 access'],
        limits: { requests: 50 }
      },
      {
        name: 'Plus',
        price: 20,
        features: ['Unlimited GPT-4 access', 'Priority support'],
      },
      {
        name: 'Team',
        price: 25, // per user
        features: ['Everything in Plus', 'Admin tools', 'Shared workspaces'],
      }
    ]
  },
  {
    name: 'Claude',
    tiers: [
      {
        name: 'Free',
        price: 0,
        features: ['Basic chat', 'Limited usage'],
        limits: { tokens: 100000 }
      },
      {
        name: 'Pro',
        price: 20,
        features: ['Higher limits', 'Priority access'],
      }
    ]
  },
  {
    name: 'Midjourney',
    tiers: [
      {
        name: 'Basic',
        price: 10,
        features: ['100 images/month', 'Standard quality'],
        limits: { images: 100 }
      },
      {
        name: 'Standard',
        price: 30,
        features: ['15 hours fast mode', 'Higher quality'],
      },
      {
        name: 'Pro',
        price: 60,
        features: ['30 hours fast mode', 'Commercial use'],
      }
    ]
  },
  {
    name: 'DALL-E',
    tiers: [
      {
        name: 'Free',
        price: 0,
        features: ['Limited images'],
        limits: { images: 50 }
      },
      {
        name: 'Plus',
        price: 20,
        features: ['Higher limits', 'HD images'],
      }
    ],
    usagePricing: {
      perImage: 0.02 // for additional
    }
  }
];

// Function to get pricing for a tool
export function getToolPricing(toolName: string): ToolPricing | undefined {
  return AI_TOOL_PRICING.find(tool => tool.name.toLowerCase() === toolName.toLowerCase());
}

// Function to calculate potential savings
export function calculateSavings(currentTier: string, recommendedTier: string, toolPricing: ToolPricing): number {
  const current = toolPricing.tiers.find(t => t.name === currentTier);
  const recommended = toolPricing.tiers.find(t => t.name === recommendedTier);
  if (!current || !recommended) return 0;
  return current.price - recommended.price;
}