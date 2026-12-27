import assert from "node:assert/strict";
import test from "node:test";
import {
  CORE_PRODUCTS,
  IMPLEMENTATION_STEPS,
  INDUSTRY_SOLUTIONS,
  PARTNER_OUTCOMES,
  TRUST_METRICS,
  getCoreProductBySlug,
  getSolutionProductSlugs,
} from "../data/homeData.ts";

test("CORE_PRODUCTS contains the exact four TwinSoft Lab enterprise products in order", () => {
  assert.deepEqual(
    CORE_PRODUCTS.map((p) => p.slug),
    ["salevix-one", "grainvix", "anyvix", "retailvix-pos"]
  );
  assert.deepEqual(
    CORE_PRODUCTS.map((p) => p.name),
    ["Salevix ONE", "Grainvix", "Anyvix", "Retailvix POS"]
  );
  for (const product of CORE_PRODUCTS) {
    assert.equal(product.benefits.length, 3);
    assert.equal(product.metrics.length, 3);
    assert.ok(product.bars.length >= 8);
    assert.ok(product.rows.length === 3);
  }
});

test("getCoreProductBySlug resolves matching products case-insensitively and falls back safely", () => {
  assert.equal(getCoreProductBySlug("grainvix").name, "Grainvix");
  assert.equal(getCoreProductBySlug("  ANYVIX  ").name, "Anyvix");
  assert.equal(getCoreProductBySlug("unknown-slug").slug, "salevix-one");
  assert.equal(getCoreProductBySlug(null).slug, "salevix-one");
});

test("homepage sections contain expected counts and role-based attributions", () => {
  assert.equal(TRUST_METRICS.length, 4);
  assert.equal(TRUST_METRICS[0].value, "4");
  assert.equal(IMPLEMENTATION_STEPS.length, 3);
  assert.equal(PARTNER_OUTCOMES.length, 3);
  assert.deepEqual(getSolutionProductSlugs().sort(), [
    "anyvix",
    "grainvix",
    "retailvix-pos",
    "salevix-one",
  ]);
  for (const item of PARTNER_OUTCOMES) {
    assert.ok(item.context.includes("Partner"));
  }
});
