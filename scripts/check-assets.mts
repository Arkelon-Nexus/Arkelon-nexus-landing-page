/**
 * Lists every design image slot and whether its file exists in /public.
 *
 *   npm run assets:check
 *
 * Exits with code 1 while any slot is missing, so it can gate a release.
 * Runs directly on Node's TypeScript support; the content modules it imports
 * only use type-level imports, so no path aliases are needed at runtime.
 */
import { existsSync } from 'node:fs';
import path from 'node:path';

import { team } from '../src/content/company.ts';
import { industries } from '../src/content/industries.ts';
import {
  brandMedia,
  heroMedia,
  homeHeroSlides,
  insights,
  memberships,
  partners,
  productCategoryImage,
  productHeroImage,
  productImage,
  sectionMedia,
  serviceImage,
  teamMemberImage,
} from '../src/content/media.ts';
import { productSpecs } from '../src/content/product-specs.ts';
import { getCategoryProducts, getProduct, productCategories } from '../src/content/products.ts';
import { services } from '../src/content/services.ts';
import type { ImageAsset } from '../src/types/media.ts';

const EXTENSIONS = ['.avif', '.webp', '.png', '.jpg', '.jpeg', '.svg'];
const publicDir = path.join(process.cwd(), 'public');

function findFile(asset: ImageAsset): string | undefined {
  return EXTENSIONS.map((extension) => `${asset.src}${extension}`).find((candidate) =>
    existsSync(path.join(publicDir, candidate)),
  );
}

// Products appear in several categories; a Map keyed by path de-duplicates slots.
const slots = new Map<string, { group: string; asset: ImageAsset }>();
function addSlot(group: string, asset: ImageAsset) {
  if (!slots.has(asset.src)) slots.set(asset.src, { group, asset });
}

Object.values(brandMedia).forEach((asset) => addSlot('Brand', asset));
Object.values(heroMedia).forEach((asset) => addSlot('Heroes', asset));
homeHeroSlides.forEach((asset) => addSlot('Home hero slides', asset));
industries.forEach((industry) => addSlot('Industries', industry.cardImage));
industries.forEach((industry) => addSlot('Industry pages', industry.image));
Object.values(sectionMedia).forEach((asset) => addSlot('Sections', asset));
services.forEach((service) => addSlot('Services', serviceImage(service)));
insights.forEach((item) => addSlot('Insights', item.image));
partners.forEach((item) => addSlot('Partners', item.image));
memberships.forEach((item) => addSlot('Memberships', item.image));
team.forEach((member) => addSlot('Team', teamMemberImage(member)));
for (const category of productCategories) {
  addSlot('Product categories', productCategoryImage(category));
  getCategoryProducts(category).forEach((product) => addSlot('Products', productImage(product)));
}

for (const slug of Object.keys(productSpecs)) {
  const product = getProduct(slug);
  if (product) addSlot('Product page heroes', productHeroImage(product));
}

let missing = 0;
let currentGroup = '';
for (const { group, asset } of slots.values()) {
  if (group !== currentGroup) {
    console.log(`\n${group}`);
    currentGroup = group;
  }
  const file = findFile(asset);
  if (!file) missing += 1;
  console.log(`  ${file ? '✓' : '✗'} public${file ?? `${asset.src}.(webp|png|jpg|svg)`}`);
}

console.log(`\n${slots.size - missing}/${slots.size} image slots filled.`);
process.exitCode = missing > 0 ? 1 : 0;
