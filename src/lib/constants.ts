export const navLinks = [
	{ name: "Recommendations", href: "/recommendations" },
	{ name: "Collection", href: "/collection" },
];

export const DISCOGS = {
	requestTokenUrl: "https://api.discogs.com/oauth/request_token",
	authorizeUrl: "https://www.discogs.com/oauth/authorize",
	accessTokenUrl: "https://api.discogs.com/oauth/access_token",
	userAgent: "NextRecord/0.1",
} as const;
