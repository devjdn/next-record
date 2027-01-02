import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
	DATABASE_URL: { description: "The database connection string." },
	DATABASE_URL_UNPOOLED: {
		description: "The unpooled database connection string",
	},
	ORIGIN: {
		description: "The app origin (base URL), e.g. `http://localhost:5173`.",
	},
	BETTER_AUTH_SECRET: {
		description:
			"Secret used to sign tokens. For production use 32 characters generated with high entropy. See [Better Auth installation](https://www.better-auth.com/docs/installation).",
	},
	DISCOGS_CONSUMER_KEY: {
		description: "Consumer key for the registered Discogs application.",
	},
	DISCOGS_CONSUMER_SECRET: {
		description: "Consumer secret for the registered Discogs application.",
	},
	DISCOGS_TOKEN_ENCRYPTION_KEY: {
		description:
			"Key used to encrypt stored Discogs access tokens. 32 random bytes, base64 encoded (`openssl rand -base64 32`).",
	},
});
