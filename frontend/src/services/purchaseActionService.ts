import type { ProductSelectionPayload, PurchaseActionOutcome, PurchaseTarget } from '../types/product'

/**
 * Development boundary for Stage 06 cart and wishlist integration.
 *
 * The page layer validates the selection and submits a typed payload here.
 * The Stage 06 implementation replaces this boundary with the real
 * CartService/WishlistService calls without touching presentation code.
 */
export async function submitPurchaseAction(
  payload: ProductSelectionPayload,
  target: PurchaseTarget,
): Promise<PurchaseActionOutcome> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  void payload
  void target
  return { accepted: false, reason: 'stage-06-pending' }
}
