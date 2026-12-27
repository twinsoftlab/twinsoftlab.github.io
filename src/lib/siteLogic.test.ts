import test from "node:test";
import assert from "node:assert/strict";
import { PRODUCTS } from "../data/siteData";
import {
  calculateCartTotals,
  filterProductsByCategory,
  formatPosCurrency,
  getProductBySlug,
  resolveTopicFromQuery,
  validateInquiry,
} from "./siteLogic";

test("getProductBySlug returns matching product case-insensitively", () => {
  const salevix = getProductBySlug("salevix-one");
  assert.ok(salevix);
  assert.equal(salevix.name, "Salevix ONE");

  const grainvix = getProductBySlug("  GRAINVIX ");
  assert.ok(grainvix);
  assert.equal(grainvix.name, "Grainvix");

  const pestvix = getProductBySlug("pestvix");
  assert.ok(pestvix);
  assert.equal(pestvix.name, "PestVix");

  assert.equal(getProductBySlug("nonexistent"), undefined);
  assert.equal(getProductBySlug(undefined), undefined);
});

test("filterProductsByCategory filters all five TwinSoft Lab products accurately", () => {
  assert.equal(filterProductsByCategory(PRODUCTS, "all").length, 5);

  const retailErp = filterProductsByCategory(PRODUCTS, "retail-erp");
  assert.deepEqual(
    retailErp.map((p) => p.slug),
    ["salevix-one", "retailvix-pos"]
  );

  const marketOps = filterProductsByCategory(PRODUCTS, "market-ops");
  assert.deepEqual(
    marketOps.map((p) => p.slug),
    ["grainvix", "pestvix"]
  );

  const support = filterProductsByCategory(PRODUCTS, "remote-support");
  assert.deepEqual(
    support.map((p) => p.slug),
    ["anyvix"]
  );
});

test("resolveTopicFromQuery maps product and topic params safely", () => {
  assert.equal(resolveTopicFromQuery("?product=salevix-one"), "Salevix ONE");
  assert.equal(resolveTopicFromQuery("?product=retailvix-pos"), "Retailvix POS");
  assert.equal(resolveTopicFromQuery("?product=pestvix"), "PestVix");
  assert.equal(resolveTopicFromQuery("?topic=Career%20inquiry"), "Career inquiry");
  assert.equal(resolveTopicFromQuery("?product=unknown"), "Product inquiry");
  assert.equal(resolveTopicFromQuery(""), "Product inquiry");
});

test("validateInquiry rejects invalid payloads with clear field errors", () => {
  const invalidName = validateInquiry({
    senderName: "A",
    senderEmail: "owner@example.com",
    topic: "Salevix ONE",
    message: "Interested in offline desktop billing.",
  });
  assert.equal(invalidName.ok, false);
  if (!invalidName.ok) {
    assert.equal(invalidName.fieldErrors.senderName, "Please enter your name.");
  }

  const invalidEmail = validateInquiry({
    senderName: "Tariq Mahmood",
    senderEmail: "not-an-email",
    topic: "Grainvix",
    message: "We run a grain market office and need daily reports.",
  });
  assert.equal(invalidEmail.ok, false);
  if (!invalidEmail.ok) {
    assert.equal(invalidEmail.fieldErrors.senderEmail, "Please enter a valid email address.");
  }

  const shortMessage = validateInquiry({
    senderName: "Tariq Mahmood",
    senderEmail: "owner@example.com",
    topic: "Anyvix",
    message: "Hello",
  });
  assert.equal(shortMessage.ok, false);
  if (!shortMessage.ok) {
    assert.equal(shortMessage.fieldErrors.message, "Please add a little more detail to your message.");
  }
});

test("validateInquiry accepts valid payloads and trims fields", () => {
  const valid = validateInquiry({
    senderName: "  Nadia Hussain ",
    senderEmail: "  nadia@shop.example  ",
    companyName: "  City Mart ",
    topic: "Salevix ONE",
    location: "  Bangkok ",
    message: "  Looking to evaluate Salevix ONE for our grocery store counter. ",
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.senderName, "Nadia Hussain");
    assert.equal(valid.data.senderEmail, "nadia@shop.example");
    assert.equal(valid.data.companyName, "City Mart");
    assert.equal(valid.data.topic, "Salevix ONE");
    assert.equal(valid.data.location, "Bangkok");
  }
});

test("calculateCartTotals and formatPosCurrency compute accurate checkout values", () => {
  const totals = calculateCartTotals(
    [
      { price: 12.5, qty: 2 },
      { price: 7.25, qty: 3 },
      { price: 5, qty: -1 },
    ],
    4.25
  );
  assert.equal(totals.itemCount, 5);
  assert.equal(totals.subtotal, 46.75);
  assert.equal(totals.discount, 4.25);
  assert.equal(totals.total, 42.5);
  assert.equal(formatPosCurrency(totals.total), "42.50");

  const capped = calculateCartTotals([{ price: 10, qty: 1 }], 50);
  assert.equal(capped.discount, 10);
  assert.equal(capped.total, 0);
});
