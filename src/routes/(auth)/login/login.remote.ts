import { invalid, redirect } from "@sveltejs/kit";
import { form, getRequestEvent } from "$app/server";
import * as z from "zod";
import { auth } from "#lib/server/auth.ts";
import { APIError } from "better-auth/api";

const loginSchema = z.object({
	email: z.email(),
	_password: z.string().min(1),
});

export const login = form(loginSchema, async ({ email, _password }) => {
	try {
		await auth.api.signInEmail({
			body: {
				email,
				password: _password,
			},
			headers: getRequestEvent().request.headers,
		});
	} catch (error) {
		if (error instanceof APIError) invalid(error.message);
		throw error;
	}

	redirect(303, "/");
});
