/** Dados do site usados em metadados, dados estruturados, sitemap e imagem de compartilhamento. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kullai.com.br").replace(/\/$/, "");

export const SITE_NAME = "kullAi";

export const SITE_TITLE = "kullAi: controle de obra pelo WhatsApp, com IA";

export const SITE_DESCRIPTION =
  "IA que lê o grupo de WhatsApp da obra e organiza gastos, pendências, diário de obra e lista de materiais num app. Para engenheiros, empreiteiros e quem está reformando.";
