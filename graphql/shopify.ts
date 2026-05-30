export const PRODUCT_CARD_FRAGMENT = /* GraphQL */ `
  fragment ProductCard on Product {
    id
    handle
    title
    vendor
    createdAt
    tags
    availableForSale
    featuredImage {
      url
      altText
      width
      height
    }
    cardImages: images(first: 2) {
      edges {
        node {
          url
          altText
          width
          height
        }
      }
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    options {
      id
      name
      values
    }
    variants(first: 50) {
      edges {
        node {
          id
          title
          availableForSale
          selectedOptions {
            name
            value
          }
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
          image {
            url
            altText
            width
            height
          }
        }
      }
    }
  }
`

export const COLLECTION_CARD_FRAGMENT = /* GraphQL */ `
  fragment CollectionCard on Collection {
    id
    handle
    title
    description
    image {
      url
      altText
      width
      height
    }
    products(first: 100) {
      pageInfo {
        hasNextPage
      }
      edges {
        node {
          featuredImage {
            url
            altText
            width
            height
          }
        }
      }
    }
  }
`

export const getCollectionsQuery = /* GraphQL */ `
  ${COLLECTION_CARD_FRAGMENT}
  query getCollections($first: Int = 20) {
    collections(first: $first, sortKey: TITLE) {
      edges {
        node {
          ...CollectionCard
        }
      }
    }
  }
`

export const getProductsQuery = /* GraphQL */ `
  ${PRODUCT_CARD_FRAGMENT}
  query getProducts($first: Int = 12, $after: String, $sortKey: ProductSortKeys = BEST_SELLING, $reverse: Boolean = false) {
    products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse) {
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        node {
          ...ProductCard
        }
      }
    }
  }
`

export const getCollectionProductsQuery = /* GraphQL */ `
  ${PRODUCT_CARD_FRAGMENT}
  query getCollectionProducts(
    $handle: String!
    $first: Int = 12
    $after: String
    $sortKey: ProductCollectionSortKeys = COLLECTION_DEFAULT
    $reverse: Boolean = false
    $filters: [ProductFilter!]
  ) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      image {
        url
        altText
        width
        height
      }
      products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse, filters: $filters) {
        filters {
          id
          label
          type
          values {
            id
            label
            count
            input
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
        edges {
          node {
            ...ProductCard
          }
        }
      }
    }
  }
`

export const getProductQuery = /* GraphQL */ `
  ${PRODUCT_CARD_FRAGMENT}
  query getProduct($handle: String!) {
    product(handle: $handle) {
      ...ProductCard
      description
      descriptionHtml
      seo {
        title
        description
      }
      collections(first: 5) {
        edges {
          node {
            id
            handle
            title
          }
        }
      }
      images(first: 12) {
        edges {
          node {
            url
            altText
            width
            height
          }
        }
      }
    }
  }
`

export const getProductRecommendationsQuery = /* GraphQL */ `
  ${PRODUCT_CARD_FRAGMENT}
  query getProductRecommendations($productId: ID!) {
    productRecommendations(productId: $productId) {
      ...ProductCard
    }
  }
`

export const searchProductsQuery = /* GraphQL */ `
  ${PRODUCT_CARD_FRAGMENT}
  query searchProducts($query: String!, $first: Int = 8) {
    search(query: $query, first: $first, types: PRODUCT) {
      edges {
        node {
          ... on Product {
            ...ProductCard
          }
        }
      }
    }
  }
`

export const CART_FRAGMENT = /* GraphQL */ `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount {
        amount
        currencyCode
      }
      totalAmount {
        amount
        currencyCode
      }
    }
    lines(first: 100) {
      edges {
        node {
          id
          quantity
          cost {
            totalAmount {
              amount
              currencyCode
            }
          }
          merchandise {
            ... on ProductVariant {
              id
              title
              selectedOptions {
                name
                value
              }
              price {
                amount
                currencyCode
              }
              compareAtPrice {
                amount
                currencyCode
              }
              image {
                url
                altText
                width
                height
              }
              product {
                id
                handle
                title
                featuredImage {
                  url
                  altText
                  width
                  height
                }
              }
            }
          }
        }
      }
    }
  }
`

export const createCartMutation = /* GraphQL */ `
  ${CART_FRAGMENT}
  mutation createCart($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`

export const getCartQuery = /* GraphQL */ `
  ${CART_FRAGMENT}
  query getCart($cartId: ID!) {
    cart(id: $cartId) {
      ...CartFields
    }
  }
`

export const addCartLinesMutation = /* GraphQL */ `
  ${CART_FRAGMENT}
  mutation addCartLines($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`

export const updateCartLinesMutation = /* GraphQL */ `
  ${CART_FRAGMENT}
  mutation updateCartLines($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`

export const removeCartLinesMutation = /* GraphQL */ `
  ${CART_FRAGMENT}
  mutation removeCartLines($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`
