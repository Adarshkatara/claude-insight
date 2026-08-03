export interface CreditUsageBreakdown {
  category: string;
  percentage: number;
  cost: number;
}

export interface CreditStatus {
  totalCredits: number;
  usedCredits: number;
  remainingCredits: number;
  percentageUsed: number;
  percentageRemaining: number;
  tier: "Developer" | "Team" | "Enterprise";
  expirationDate: string;
  tokenStatus: "Active" | "Warning" | "Expired";
  tokenStatusMessage: string;
  usageBreakdown: CreditUsageBreakdown[];
  billingAlert: boolean;
  billingAlertMessage: string;
}

export interface ICreditService {
  getCreditStatus(): Promise<CreditStatus>;
}

export class CreditService implements ICreditService {
  private totalAllocation = 500.00;
  private currentUsed = 382.50; // 76.5% used, 23.5% remaining

  /**
   * Fetches the current credit status.
   * Simulates a real API call to a billing/GC service with a short network latency delay.
   */
  async getCreditStatus(): Promise<CreditStatus> {
    // Simulating small network latency (e.g., 400ms)
    await new Promise((resolve) => setTimeout(resolve, 400));

    const total = this.totalAllocation;
    const used = this.currentUsed;
    const remaining = Math.max(0, total - used);
    const percentageUsed = parseFloat(((used / total) * 100).toFixed(1));
    const percentageRemaining = parseFloat(((remaining / total) * 100).toFixed(1));

    // A billing alert is triggered if remaining balance falls below 15%
    const isLowBalance = percentageRemaining < 15;
    const billingAlertMessage = isLowBalance
      ? `Warning: Your remaining credit balance is low (${percentageRemaining}% remaining). Please upgrade or add a credit card to avoid interruption.`
      : "";

    return {
      totalCredits: total,
      usedCredits: used,
      remainingCredits: remaining,
      percentageUsed,
      percentageRemaining,
      tier: "Developer",
      expirationDate: "2026-12-31T00:00:00Z",
      tokenStatus: percentageRemaining < 15 ? "Warning" : "Active",
      tokenStatusMessage: "Personal access token is active and valid.",
      billingAlert: isLowBalance,
      billingAlertMessage,
      usageBreakdown: [
        {
          category: "API Requests (LLM)",
          percentage: 45,
          cost: parseFloat((used * 0.45).toFixed(2)),
        },
        {
          category: "Agent Runtime",
          percentage: 35,
          cost: parseFloat((used * 0.35).toFixed(2)),
        },
        {
          category: "Static Code Analysis",
          percentage: 12,
          cost: parseFloat((used * 0.12).toFixed(2)),
        },
        {
          category: "Compute & Storage Hosting",
          percentage: 8,
          cost: parseFloat((used * 0.08).toFixed(2)),
        },
      ],
    };
  }

  /**
   * Helper function to simulate usage increments for local testing.
   */
  simulateUsageIncrement(amount: number): void {
    this.currentUsed = Math.min(this.totalAllocation, this.currentUsed + amount);
  }
}

// Export a singleton instance of the service
export const creditService = new CreditService();
