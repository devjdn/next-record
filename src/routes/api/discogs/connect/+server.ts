import { oauthHeader } from "#lib/server/discogs/oauth.ts";
import { ORIGIN } from "$app/env/private";
import { DISCOGS } from "#lib/constants.ts";
import { error, redirect } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";

export const POST: RequestHandler = async ({ locals, cookies }) => {
	if (!locals.user) error(401, "You need to be signed in");

	const CALLBACK_URL = `${ORIGIN}/api/discogs/callback`;

	let response: Response;

	try {
		response = await fetch(DISCOGS.requestTokenUrl, {
			headers: {
				"Content-Type": "application/x-www-form-urlencoded",
				Authorization: oauthHeader({ oauth_callback: CALLBACK_URL }),
				"User-Agent": DISCOGS.userAgent,
			},
		});
	} catch (err) {
		console.error("Discogs request failed", err);
		error(502, "Could not reach Discogs");
	}

	if (!response.ok) error(502, "Discogs rejected the request");

	const body = new URLSearchParams(await response.text());

	const token = body.get("oauth_token");
	const tokenSecret = body.get("oauth_token_secret");

	if (!token || !tokenSecret) {
		error(502, "Discogs returned an unexpected response");
	}

	cookies.set("discogs_request", JSON.stringify({ userId: locals.user.id, token, tokenSecret }), {
		path: "/api/discogs",
		httpOnly: true,
		sameSite: "lax",
		maxAge: 60 * 15,
	});

	redirect(303, `${DISCOGS.authorizeUrl}?oauth_token=${token}`, { external: true });
};
