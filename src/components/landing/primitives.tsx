import { ArrowRight } from "lucide-react";
import { appUrl } from "@/lib/app-url";

/**
 * Linha de cota (desenho técnico) que abre cada seção: número, nome e um traço
 * com as marcas de extremidade.
 */
export function Cota({ numero, children, tom = "escuro" }: { numero: string; children: React.ReactNode; tom?: "escuro" | "claro" }) {
  const linha = tom === "claro" ? "bg-papel/40" : "bg-grafite/30";
  const texto = tom === "claro" ? "text-papel/70" : "text-lapis";
  return (
    <div data-reveal className={`flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase ${texto}`}>
      <span className="wide tabular-nums">{numero}</span>
      <span className={`h-3 w-px ${linha}`} aria-hidden />
      <span>{children}</span>
      <span className={`cota-linha h-px flex-1 ${linha}`} aria-hidden />
      <span className={`cota-fim h-3 w-px ${linha}`} aria-hidden />
    </div>
  );
}

/** Marcador numerado, como chamada de detalhe numa prancha. Liga mensagem ao registro. */
export function Chamada({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span
      className={`wide inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-interdicao text-[10px] font-bold text-papel tabular-nums ${className}`}
      aria-label={`Marcador ${n}`}
    >
      {n}
    </span>
  );
}

export function CtaPrincipal({ children = "Cadastrar minha primeira obra", className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <a
      href={appUrl("/cadastro")}
      className={`group inline-flex items-center justify-center gap-2 bg-grafite px-5 py-3.5 text-[15px] font-semibold text-papel transition-colors hover:bg-interdicao ${className}`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </a>
  );
}

export function FitaZebrada({ className = "", andando = false }: { className?: string; andando?: boolean }) {
  return <div className={`fita-zebrada h-2.5 ${andando ? "fita-andando" : ""} ${className}`} aria-hidden />;
}
