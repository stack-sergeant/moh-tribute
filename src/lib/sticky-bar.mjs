export const VALOR_X_HANDLE = "ValorRecord";
export const VALOR_NEWSLETTER_URL = "https://valor-record.beehiiv.com/subscribe";

/**
 * Build UTM-tagged links for the "On This Day in Medal of Honor History"
 * sticky footer bar rendered on every /recipients/* page.
 */
export function recipientStickyBarLinks(slug) {
  const cleanSlug = String(slug || "").trim() || "recipient";
  const utm = {
    utm_source: "valorrecord",
    utm_medium: "sticky_bar",
    utm_campaign: "otd_recipient_footer",
    utm_content: cleanSlug,
  };
  const xParams = new URLSearchParams(utm);
  const emailParams = new URLSearchParams(utm);
  return {
    xFollowHref: `https://x.com/${VALOR_X_HANDLE}?${xParams.toString()}`,
    emailHref: `${VALOR_NEWSLETTER_URL}?${emailParams.toString()}`,
    onThisDayHref: `/on-this-day?${new URLSearchParams({ ...utm, utm_medium: "sticky_bar_otd" }).toString()}`,
  };
}
