export const rating = (p) =>
  p.reviews.reduce((n, x) => n + x.stars, 0) / (p.reviews.length || 1);

export function highlightedProducts(products, badge) {
  // Keep the original catalog order for ties and fill spare slots with other singles.
  const matches = [],
    others = [];
  for (const product of products) {
    if (product.variants[0].parts.length) continue;
    if (product.badge === badge) matches.push(product);
    else if (others.length < 4) others.push(product);
    if (matches.length === 4) break;
  }
  return matches.concat(others).slice(0, 4);
}
