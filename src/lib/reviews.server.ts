// TanStack Start adapter for the supplied live/api/reviews.js handler.
type PlaceReview = {
  authorAttribution?: { displayName?: string; photoUri?: string; uri?: string };
  originalText?: { text?: string };
  text?: { text?: string };
  rating?: number;
  publishTime?: string;
};

export async function handleReviews(request: Request) {
  const headers = new Headers({ "Cache-Control": "no-store", Vary: "Origin" });
  const fail = (status: number, error: string) => Response.json({ error }, { status, headers });
  const allowed = (process.env["ALLOWED_ORIGINS"] ?? "")
    .split(",")
    .map((s) => s.trim().replace(/\/$/, ""));
  let origin = request.headers.get("origin");
  if (!origin) {
    try {
      origin = new URL(request.headers.get("referer") ?? "").origin;
    } catch {
      return fail(403, "Missing origin");
    }
  }
  if (!allowed.includes(origin)) return fail(403, "This website is not allowed");
  headers.set("Access-Control-Allow-Origin", origin);
  headers.set("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "GET") return fail(405, "GET only");

  const key = process.env["GOOGLE_PLACES_API_KEY"];
  const placeId = process.env["PLACE_ID"];
  if (!key || !placeId) return fail(503, "Reviews service is not configured");

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`,
      {
        headers: {
          "X-Goog-Api-Key": key,
          "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
        },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) return fail(502, `Google Places returned ${response.status}`);
    const place = await response.json();
    if (!Number.isFinite(place.rating) || !Number.isInteger(place.userRatingCount)) {
      return fail(502, "Missing Google rating or count");
    }
    const reviews = (place.reviews ?? []).slice(0, 5).map((r: PlaceReview) => ({
      author: r.authorAttribution?.displayName || "Google user",
      avatar: r.authorAttribution?.photoUri || "",
      authorUrl: r.authorAttribution?.uri || "",
      rating: r.rating,
      date: r.publishTime?.slice(0, 10) ?? "",
      text: r.originalText?.text || r.text?.text || "",
    }));
    return Response.json(
      {
        business: { rating: place.rating, total: place.userRatingCount, url: place.googleMapsUri },
        reviews,
      },
      { headers },
    );
  } catch {
    return fail(502, "Could not reach Google Places");
  }
}
