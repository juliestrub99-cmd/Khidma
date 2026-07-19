export type PaymentMethod = "card" | "vodafone_cash" | "fawry";

export interface PaymentIntentInput {
  bookingId: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
}

export interface PaymentIntentResult {
  success: boolean;
  providerRef: string;
  status: "HELD_IN_ESCROW" | "FAILED";
}

const PAYMENT_MODE: "mock" | "paymob" = process.env.PAYMOB_API_KEY
  ? "paymob"
  : "mock";

export async function createPaymentIntent(
  input: PaymentIntentInput
): Promise<PaymentIntentResult> {
  if (PAYMENT_MODE === "mock") {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return {
      success: true,
      providerRef: `mock_${input.bookingId}_${Date.now()}`,
      status: "HELD_IN_ESCROW",
    };
  }

  throw new Error(
    "Intégration Paymob non encore implémentée. Voir la documentation Paymob."
  );
}

export async function releaseEscrow(bookingId: string): Promise<boolean> {
  if (PAYMENT_MODE === "mock") {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return true;
  }
  throw new Error("Libération de séquestre Paymob non encore implémentée.");
}

export function getPaymentMode() {
  return PAYMENT_MODE;
}
