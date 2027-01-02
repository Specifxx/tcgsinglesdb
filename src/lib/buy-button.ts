// One buy button on every price row, colour and words (owner, 2027-01-02: "CAN WE MAKE THE BUTTON THE SAME - View Deal … ALL OTHER VIEW DEALS
// SHOULD BE GREY - BUT THE EBAY AND TCG PLAYER AND AMAZON ONES ARE GREEN … IF THERE IS NO PRICE JUST MAKE THE BUTTON SAY "CHECK ON XXX"").
// No "use client" and no imports: server and client components both call it.
const PARTNERS = [["tcgplayer", "TCGplayer"], ["ebay", "eBay"], ["amazon", "Amazon"]] as const;

/** Is this row TCGplayer's, eBay's or Amazon's? */
export const isPartnerRow = (source: string): boolean => PARTNERS.some(([key]) => source.startsWith(key));

/** Green for TCGplayer, eBay and Amazon; grey for every other store. */
export const buyButtonClass = (source: string): string => (isPartnerRow(source) ? "btn-buy" : "btn-store");

/** A row with a price. */
export const DEAL_LABEL = "View deal";

/** A row with no price. */
export const checkButtonLabel = (source: string): string => `Check on ${PARTNERS.find(([key]) => source.startsWith(key))?.[1] ?? "store"}`;
