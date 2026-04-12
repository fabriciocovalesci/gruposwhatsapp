// Global variables
export const siteLang = "pt-BR";
export const siteCurrency = "BRL";
export const siteDomain = "gruposwhatsapp.online";
export const siteName = "Grupos WhatsApp Online";
export const siteSlogan = "O melhor site de Links de Grupos de WhatsApp na internet.";
export const themeColor = "#25D366"; // WhatsApp Green
export const unitSystem = "metric";
export const defaultPaginationSize = 24;

/** Grupos que não entram no sitemap e recebem noindex (links continuam funcionando). */
export const grupoIdsExcluidosBusca: readonly string[] = [
	"MWEa9rBiIcbFG7rYBA74",
];

export function isGrupoExcluidoDaBusca(id: string | undefined): boolean {
	if (!id) return false;
	return grupoIdsExcluidosBusca.includes(id);
}

export const email = {
	href: "mailto:contato@gruposwhatsapp.online",
	label: "contato@gruposwhatsapp.online",
};

export const socialMedia = {
	facebook: {
		url: "https://facebook.com",
		label: "Facebook",
		icon: "facebook",
	},
	instagram: {
		url: "https://instagram.com",
		label: "Instagram",
		icon: "instagram",
	},
};
