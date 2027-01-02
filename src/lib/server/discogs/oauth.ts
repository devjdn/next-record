import { DISCOGS_CONSUMER_KEY, DISCOGS_CONSUMER_SECRET } from "$app/env/private";

export function oauthHeader(extra: Record<string, string> = {}, tokenSecret = "") {
	const params = {
		oauth_consumer_key: DISCOGS_CONSUMER_KEY,
		oauth_nonce: crypto.randomUUID(),
		oauth_signature_method: "PLAINTEXT",
		oauth_signature: `${DISCOGS_CONSUMER_SECRET}&${tokenSecret}`,
		oauth_timestamp: Math.floor(Date.now() / 1000).toString(),
		...extra,
	};

	return (
		"OAuth " +
		Object.entries(params)
			.map(
				([key, value]) =>
					`${key}="${key === "oauth_signature" ? value : encodeURIComponent(value)}"`,
			)
			.join(", ")
	);
}
