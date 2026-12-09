import { ImageResponse } from "next/og";

export const alt = "kullAi: a obra já fala tudo no grupo do WhatsApp. O kullAi anota.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COR = {
  concreto: "#e4e5e1",
  papel: "#f8f8f5",
  grafite: "#1e2427",
  lapis: "#5f686d",
  interdicao: "#c2361f",
};

type Fonte = { name: string; data: ArrayBuffer; weight: 500 | 800; style: "normal" };

/**
 * Archivo estática (o gerador de imagem não lê fonte variável nem woff2). Pede TTF ao
 * Google Fonts no build; se falhar, a imagem sai com a fonte padrão em vez de quebrar o build.
 */
async function archivo(eixos: string, weight: 500 | 800): Promise<Fonte | null> {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@${eixos}`, {
      headers: { "User-Agent": "Mozilla/4.0" },
    }).then((r) => r.text());
    const url = /src: url\((.+?\.ttf)\)/.exec(css)?.[1];
    if (!url) return null;
    const data = await fetch(url).then((r) => r.arrayBuffer());
    return { name: weight === 800 ? "Archivo Wide" : "Archivo", data, weight, style: "normal" };
  } catch {
    return null;
  }
}

export default async function Image() {
  const fontes = (await Promise.all([archivo("125,800", 800), archivo("100,500", 500)])).filter((f) => f !== null);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: COR.concreto,
          color: COR.grafite,
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", flex: 1, flexDirection: "column", padding: "64px 72px 48px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="56" height="56" viewBox="0 0 64 64">
              <rect width="64" height="64" rx="12" fill={COR.grafite} />
              <rect x="14" y="14" width="36" height="36" rx="3" fill="none" stroke={COR.papel} strokeWidth="5" />
              <path d="M14 42 L42 14 H50 L14 50 Z" fill={COR.interdicao} />
            </svg>
            <span style={{ fontFamily: "Archivo Wide", fontSize: 34, fontWeight: 800 }}>kullAi</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 52,
              fontFamily: "Archivo Wide",
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -1.5,
            }}
          >
            <span>A obra já fala tudo no</span>
            <span>grupo do WhatsApp.</span>
            <span style={{ color: COR.interdicao }}>O kullAi anota.</span>
          </div>
          <div style={{ display: "flex", marginTop: "auto", fontSize: 30, fontWeight: 500, color: COR.lapis }}>
            Gastos · pendências · diário de obra · lista de materiais
          </div>
        </div>
        <div
          style={{
            display: "flex",
            height: 22,
            backgroundImage: `repeating-linear-gradient(-45deg, ${COR.interdicao} 0 14px, ${COR.papel} 14px 28px)`,
          }}
        />
      </div>
    ),
    { ...size, fonts: fontes },
  );
}
