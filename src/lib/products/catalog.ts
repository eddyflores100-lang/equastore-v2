import type { CountryCode } from '@/lib/countries';
import type { Product, ProductCategory } from '@/types/product';
import importedEcuadorProducts from './dropi-ec.json';
import mcpEcuadorProducts from './dropi-ecuador.json';
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from './mock-data';

// Catálogo Ecuador = importador directo de Dropi (dropi-ec.json) + productos
// publicados con el MCP de Dropi (dropi-ecuador.json). El importador gana en
// caso de duplicado (mismo slug): lo publicado por MCP solo añade lo nuevo.
const importedProducts: Product[] = importedEcuadorProducts;
const mcpProducts: Product[] = mcpEcuadorProducts;
const ecuadorProducts: Product[] = [
  ...importedProducts,
  ...mcpProducts.filter(
    (product) => !importedProducts.some(({ slug }) => slug === product.slug),
  ),
];

export function getCatalogProducts(country: CountryCode): Product[] {
  return country === 'EC' ? [...MOCK_PRODUCTS, ...ecuadorProducts] : MOCK_PRODUCTS;
}

export function getCatalogCategories(country: CountryCode): ProductCategory[] {
  const products = getCatalogProducts(country);
  const categories = [...MOCK_CATEGORIES];
  const known = new Set(categories.map(({ slug }) => slug));
  for (const { category } of products) {
    if (known.has(category)) continue;
    known.add(category);
    categories.push({ slug: category, name: category.replace(/-/g, ' '), description: '', emoji: '', productCount: 0 });
  }
  return categories.map((category) => ({
    ...category,
    productCount: products.filter((product) => product.category === category.slug).length,
  }));
}
