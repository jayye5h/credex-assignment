import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface AuditSummaryInput {
  totalCurrentSpend: number;
  totalRecommendedSpend: number;
  totalSavings: number;
  recommendations: Array<{
    toolName: string;
    currentTier: string;
    recommendedTier: string;
    reason: string;
    monthlySavings: number;
  }>;
  teamInfo?: {
    name: string;
    size: number;
  };
}

export async function generateAISummary(input: AuditSummaryInput): Promise<string> {
  const { totalCurrentSpend, totalRecommendedSpend, totalSavings, recommendations, teamInfo } = input;

  const prompt = `
You are an AI assistant helping users optimize their AI tool spending. Based on the following audit data, generate a personalized, concise summary (2-3 paragraphs) that:

1. Highlights the total current spend and potential savings
2. Summarizes key recommendations
3. Provides actionable insights for the user/team
4. Uses a professional, helpful tone

Audit Data:
- Current Monthly Spend: $${totalCurrentSpend}
- Recommended Monthly Spend: $${totalRecommendedSpend}
- Potential Monthly Savings: $${totalSavings}
- Team: ${teamInfo ? `${teamInfo.name} (${teamInfo.size} members)` : 'Individual'}
- Recommendations: ${recommendations.map(r => `${r.toolName}: ${r.currentTier} -> ${r.recommendedTier} (${r.reason})`).join('; ')}

Please generate the summary now.
`;

  try {
    const response = await anthropic.messages.create({
      model: 'claude-3-haiku-20240307', // or appropriate model
      max_tokens: 500,
      messages: [{ role: 'user', content: prompt }],
    });

    return response.content[0].type === 'text' ? response.content[0].text : 'Summary generation failed.';
  } catch (error) {
    console.error('Anthropic API error:', error);
    return generateFallbackSummary(input);
  }
}

function generateFallbackSummary(input: AuditSummaryInput): string {
  const { totalCurrentSpend, totalSavings, recommendations } = input;

  const savingsPercent = totalCurrentSpend > 0 ? ((totalSavings / totalCurrentSpend) * 100).toFixed(1) : '0';

  let summary = `Your current AI tool spending is $${totalCurrentSpend} per month. By following our recommendations, you could save $${totalSavings} monthly (${savingsPercent}% reduction).\n\n`;

  summary += 'Key recommendations:\n';
  recommendations.slice(0, 3).forEach(rec => {
    summary += `- ${rec.toolName}: Switch from ${rec.currentTier} to ${rec.recommendedTier} to save $${rec.monthlySavings}/month\n`;
  });

  if (recommendations.length > 3) {
    summary += `- And ${recommendations.length - 3} more recommendations...\n`;
  }

  summary += '\nConsider reviewing your usage patterns and team needs to maximize efficiency.';

  return summary;
}