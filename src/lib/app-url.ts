/**
 * Endereço do app kullAi. Login e cadastro vivem lá, não no site.
 * Em build de produção a variável é obrigatória: sem ela os botões apontariam para localhost.
 */
function resolveAppUrl(): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL;
  if (configured) return configured.replace(/\/$/, "");
  if (process.env.NODE_ENV === "production") {
    throw new Error("NEXT_PUBLIC_APP_URL não definida: configure o endereço publicado do app kullAi.");
  }
  return "http://localhost:3000";
}

const APP_URL = resolveAppUrl();

export function appUrl(path: "/login" | "/cadastro"): string {
  return `${APP_URL}${path}`;
}
