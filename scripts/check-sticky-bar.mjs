import assert from "node:assert/strict";
import test from "node:test";
import { recipientStickyBarLinks } from "../src/lib/sticky-bar.mjs";

test("recipientStickyBarLinks builds UTM-tagged X, email, and On This Day URLs for James R. Hendrix", () => {
  const links = recipientStickyBarLinks("james-r-hendrix");

  const xUrl = new URL(links.xFollowHref);
  assert.equal(xUrl.origin, "https://x.com");
  assert.equal(xUrl.pathname, "/ValorRecord");
  assert.equal(xUrl.searchParams.get("utm_source"), "valorrecord");
  assert.equal(xUrl.searchParams.get("utm_medium"), "sticky_bar");
  assert.equal(xUrl.searchParams.get("utm_campaign"), "otd_recipient_footer");
  assert.equal(xUrl.searchParams.get("utm_content"), "james-r-hendrix");

  const emailUrl = new URL(links.emailHref);
  assert.equal(emailUrl.origin, "https://valor-record.beehiiv.com");
  assert.equal(emailUrl.pathname, "/subscribe");
  assert.equal(emailUrl.searchParams.get("utm_source"), "valorrecord");
  assert.equal(emailUrl.searchParams.get("utm_medium"), "sticky_bar");
  assert.equal(emailUrl.searchParams.get("utm_campaign"), "otd_recipient_footer");
  assert.equal(emailUrl.searchParams.get("utm_content"), "james-r-hendrix");

  const otdUrl = new URL(links.onThisDayHref, "https://valorrecord.com");
  assert.equal(otdUrl.pathname, "/on-this-day");
  assert.equal(otdUrl.searchParams.get("utm_content"), "james-r-hendrix");
});

test("recipientStickyBarLinks falls back cleanly when slug is empty", () => {
  const links = recipientStickyBarLinks("");
  assert.equal(new URL(links.xFollowHref).searchParams.get("utm_content"), "recipient");
  assert.equal(new URL(links.emailHref).searchParams.get("utm_content"), "recipient");
});
