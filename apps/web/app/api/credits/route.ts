import { NextResponse } from "next/server";
import { creditService } from "../../services/credit-service";

// Ensure this route is not cached by Next.js in production, making it dynamic
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Simulate some active consumption between refreshes for local demonstration
    // (adds between $0.10 and $1.50 of credit usage on each fetch)
    const randomUsageIncrement = parseFloat((Math.random() * 1.4 + 0.1).toFixed(2));
    creditService.simulateUsageIncrement(randomUsageIncrement);

    const status = await creditService.getCreditStatus();
    return NextResponse.json(status);
  } catch (error) {
    console.error("Error in credits API route:", error);
    return NextResponse.json(
      { error: "Failed to retrieve credit status information" },
      { status: 500 }
    );
  }
}
