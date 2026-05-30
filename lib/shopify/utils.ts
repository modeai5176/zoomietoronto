import type { ShopifyMoney, ShopifyProduct, ShopifyVariant } from './types'

export function formatMoney(money?: ShopifyMoney | null) {
  if (!money) return ''

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: money.currencyCode,
    maximumFractionDigits: Number(money.amount) % 1 === 0 ? 0 : 2,
  }).format(Number(money.amount))
}

export function getProductPrice(product: ShopifyProduct) {
  return formatMoney(product.priceRange.minVariantPrice)
}

export function getProductCompareAtPrice(product: ShopifyProduct) {
  const compareAt = product.compareAtPriceRange.minVariantPrice
  const price = product.priceRange.minVariantPrice

  if (!compareAt || Number(compareAt.amount) <= Number(price.amount)) return ''
  return formatMoney(compareAt)
}

export function getOptionValues(product: ShopifyProduct, optionName: string) {
  return product.options.find((option) => option.name.toLowerCase() === optionName.toLowerCase())?.values ?? []
}

export function getColorHex(color: string) {
  const value = color.toLowerCase()
  const palette: Record<string, string> = {
    black: '#000000',
    ivory: '#fffff0',
    cream: '#f5f5dc',
    camel: '#b08d57',
    champagne: '#f1e5b2',
    burgundy: '#6d1f2d',
    emerald: '#046307',
    sage: '#9caf88',
    white: '#ffffff',
    brown: '#5c4033',
    grey: '#808080',
    gray: '#808080',
    navy: '#001f3f',
    red: '#8b0000',
    pink: '#e8a0bf',
    blue: '#315f9d',
    green: '#3f704d',
  }

  return palette[value] ?? value
}

export function findVariantByOptions(
  variants: ShopifyVariant[],
  selectedOptions: Record<string, string>,
) {
  return variants.find((variant) =>
    variant.selectedOptions.every((option) => selectedOptions[option.name] === option.value),
  )
}

export function firstAvailableVariant(product: ShopifyProduct) {
  return product.variants.find((variant) => variant.availableForSale) ?? product.variants[0]
}
