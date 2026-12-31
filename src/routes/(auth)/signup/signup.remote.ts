import { invalid, redirect } from "@sveltejs/kit";
import { form, getRequestEvent } from "$app/server";
import * as z from "zod";
import { auth } from "#lib/server/auth.ts";
import { APIError } from "better-auth/api";

const signupSchema = z.object({
	name: z.string().trim().min(1),
	email: z.email().min(1),
	_password: z.string().min(8),
});

export const signup = form(signupSchema, async ({ name, email, _password }) => {
	try {
		await auth.api.signUpEmail({
			body: {
				name,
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
