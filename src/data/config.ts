// Global variables
export const siteLang = "pt-BR";
export const siteCurrency = "BRL";
export const siteDomain = "gruposwhatsapp.online";
export const siteName = "Grupos WhatsApp Online";
export const siteSlogan = "Encontre grupos e canais de WhatsApp organizados por categoria.";
export const themeColor = "#0b6b3a"; // Verde profundo, usado só em ações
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
