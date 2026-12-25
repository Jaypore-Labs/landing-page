/** Where the law, or good manners, wants a yes before we count a visit: the EU and its neighbors, Britain, Switzerland and Canada. */
const ASK = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB GG JE IM GI CH CA".split(" "));

/** Vercel tells us the visitor's country. When it does not, we ask. The country is not kept. */
export function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country");
  return Response.json({ ask: !country || ASK.has(country) }, { headers: { "cache-control": "private, no-store" } });
}
