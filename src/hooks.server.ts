import { redirect } from "@sveltejs/kit";
import { sequence, type Handle } from "@sveltejs/kit/hooks";
import { building } from "$app/env";
import { auth } from "#lib/server/auth.ts";
import { svelteKitHandler } from "better-auth/svelte-kit";

const PUBLIC_PATHS = new Set(["/", "/login", "/signup"]);

const handleBetterAuth: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });

	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	return svelteKitHandler({ event, resolve, auth, building });
};

const handleAuthGuard: Handle = async ({ event, resolve }) => {
	if (!event.locals.user && !PUBLIC_PATHS.has(event.url.pathname)) {
		redirect(303, "/login");
	}

	return resolve(event);
};

const handleFontPreloading: Handle = async ({ event, resolve }) => {
	return resolve(event, {
		preload: (asset) =>
			asset.type === "js" ||
			asset.type === "css" ||
			(asset.type === "font" && asset.filename.includes("instrument-sans-latin-wght-normal")),
	});
};

export const handle = sequence(handleFontPreloading, handleBetterAuth, handleAuthGuard);
