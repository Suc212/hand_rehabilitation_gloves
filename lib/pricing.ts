export const UNIT_PRICE = 1600

const OLD_UNIT_PRICE = 1500
const OLD_ORIGINAL_UNIT_PRICE = 2300

export const ORIGINAL_UNIT_PRICE = Math.round((UNIT_PRICE * OLD_ORIGINAL_UNIT_PRICE) / OLD_UNIT_PRICE)

const THREE_UNIT_DISCOUNT_PERCENT = 10
const REHAB_HELPER_UNIT_PRICE = 2000
const REHAB_HELPER_ORIGINAL_UNIT_PRICE = 2600

export const bundlePrices: Record<number, number> = {
  1: UNIT_PRICE,
  2: 3000,
  3: Math.round(UNIT_PRICE * 3 * (1 - THREE_UNIT_DISCOUNT_PERCENT / 100)),
}

export const priceTiers = [1, 2, 3].map((quantity) => {
  const originalTotalPrice = quantity * ORIGINAL_UNIT_PRICE
  const totalPrice = bundlePrices[quantity]

  return {
    quantity,
    unitPrice: UNIT_PRICE,
    totalPrice,
    originalTotalPrice,
    bundleDiscountPercent: Math.round(((quantity * UNIT_PRICE - totalPrice) / (quantity * UNIT_PRICE)) * 10000) / 100,
    discount: originalTotalPrice - totalPrice,
  }
})

const rehabHelperPriceTiers = priceTiers.map(({ quantity, bundleDiscountPercent }) => {
  const totalPrice = Math.round(quantity * REHAB_HELPER_UNIT_PRICE * (1 - bundleDiscountPercent / 100))
  const originalTotalPrice = quantity * REHAB_HELPER_ORIGINAL_UNIT_PRICE

  return {
    quantity,
    unitPrice: REHAB_HELPER_UNIT_PRICE,
    totalPrice,
    originalTotalPrice,
    bundleDiscountPercent,
    discount: originalTotalPrice - totalPrice,
  }
})

export function getPriceTiers(productId: string) {
  return productId === "rehab-helper-gloves" ? rehabHelperPriceTiers : priceTiers
}
