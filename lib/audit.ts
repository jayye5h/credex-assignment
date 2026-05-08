import { getToolPricing, calculateSavings, AI_TOOL_PRICING } from './pricing';

export interface UserSubscription {
  toolName: string;
  currentTier: string;
  monthlyUsage?: {
    requests?: number;
    tokens?: number;
    images?: number;
  };
  teamSize?: number; // for team plans
}

export interface AuditRecommendation {
  toolName: string;
  currentTier: string;
  recommendedTier: string;
  reason: string;
  monthlySavings: number;
  action: 'upgrade' | 'downgrade' | 'cancel' | 'switch';
}

export interface AuditResult {
  totalCurrentSpend: number;
  totalRecommendedSpend: number;
  totalSavings: number;
  recommendations: AuditRecommendation[];
}

// Audit logic: deterministic recommendations
export function auditSubscriptions(subscriptions: UserSubscription[]): AuditResult {
  let totalCurrentSpend = 0;
  let totalRecommendedSpend = 0;
  const recommendations: AuditRecommendation[] = [];

  for (const sub of subscriptions) {
    const pricing = getToolPricing(sub.toolName);
    if (!pricing) continue; // unknown tool

    const currentTier = pricing.tiers.find(t => t.name === sub.currentTier);
    if (!currentTier) continue;

    totalCurrentSpend += currentTier.price * (sub.teamSize || 1);

    let recommendedTier = currentTier.name;
    let reason = 'No changes recommended';
    let action: 'upgrade' | 'downgrade' | 'cancel' | 'switch' = 'switch'; // default

    // Check usage against limits
    if (sub.monthlyUsage) {
      const usage = sub.monthlyUsage;
      const limits = currentTier.limits || {};

      // If underutilizing, recommend downgrade
      if ((usage.requests && limits.requests && usage.requests < limits.requests * 0.5) ||
          (usage.tokens && limits.tokens && usage.tokens < limits.tokens * 0.5) ||
          (usage.images && limits.images && usage.images < limits.images * 0.5)) {
        // Find lower tier
        const lowerTiers = pricing.tiers.filter(t => t.price < currentTier.price);
        if (lowerTiers.length > 0) {
          const bestLower = lowerTiers[lowerTiers.length - 1]; // cheapest
          recommendedTier = bestLower.name;
          reason = 'Underutilizing current tier, downgrade to save costs';
          action = 'downgrade';
        }
      }

      // If over limits, recommend upgrade
      if ((usage.requests && limits.requests && usage.requests > limits.requests) ||
          (usage.tokens && limits.tokens && usage.tokens > limits.tokens) ||
          (usage.images && limits.images && usage.images > limits.images)) {
        // Find higher tier
        const higherTiers = pricing.tiers.filter(t => t.price > currentTier.price);
        if (higherTiers.length > 0) {
          const bestHigher = higherTiers[0]; // next higher
          recommendedTier = bestHigher.name;
          reason = 'Exceeding current tier limits, upgrade recommended';
          action = 'upgrade';
        }
      }
    }

    // If no usage data, assume free tier if possible
    if (!sub.monthlyUsage && currentTier.price > 0) {
      const freeTier = pricing.tiers.find(t => t.price === 0);
      if (freeTier) {
        recommendedTier = freeTier.name;
        reason = 'No usage data provided, consider free tier';
        action = 'downgrade';
      }
    }

    const recTier = pricing.tiers.find(t => t.name === recommendedTier);
    if (recTier) {
      totalRecommendedSpend += recTier.price * (sub.teamSize || 1);
      const savings = calculateSavings(currentTier.name, recommendedTier, pricing);
      recommendations.push({
        toolName: sub.toolName,
        currentTier: currentTier.name,
        recommendedTier,
        reason,
        monthlySavings: savings * (sub.teamSize || 1),
        action
      });
    }
  }

  const totalSavings = totalCurrentSpend - totalRecommendedSpend;

  return {
    totalCurrentSpend,
    totalRecommendedSpend,
    totalSavings,
    recommendations
  };
}