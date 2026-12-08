"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, FileText, Mic, OctagonAlert, RotateCcw } from "lucide-react";
import { Chamada } from "./primitives";

/**
 * Encenação do topo: cada mensagem chega no grupo e, logo depois, o cartão dela
 * entra na triagem. O "bom dia" chega e é marcado como ignorado. Começa quando o
 * bloco aparece na tela; com movimento reduzido, mostra o estado final direto.
 */
const ROTEIRO = ["m0", "c0", "m1", "c1", "m2", "c2", "m3", "x3"] as const;
type Passo = (typeof ROTEIRO)[number];
/** Espera antes de cada passo (ms). */
const ESPERAS = [150, 650, 400, 650, 400, 650, 400, 350] as const;
const FINAL = ROTEIRO.length - 1;
const LENDO = ["ouvindo o áudio do Marcos", "lendo a mensagem da Fernanda", "lendo o comprovante", "lendo a mensagem da Ana"] as const;

function chegou(atual: number, passo: Passo): boolean {
  return atual >= ROTEIRO.indexOf(passo);
}

/** Classe de entrada: reserva o espaço desde o início (sem pulo de layout) e só anima opacidade e posição. */
function entrada(visivel: boolean, de: "baixo" | "esquerda"): string {
  const oculto = de === "baixo" ? "translate-y-2 opacity-0" : "-translate-x-4 opacity-0";
  return `transition-[opacity,translate] duration-300 ease-out ${visivel ? "translate-x-0 translate-y-0 opacity-100" : oculto}`;
}

/** Alturas fixas das barras do áudio: desenho estável entre renders. */
const ONDA = [4, 9, 14, 8, 16, 11, 6, 13, 18, 10, 7, 15, 12, 5, 9, 14, 17, 8, 11, 6, 13, 9, 4, 10, 15, 7];

type Mensagem = {
  autor: string;
  papel: string;
  cor: string;
  hora: string;
  marca: number | null;
  conteudo: (ouvindo: boolean) => React.ReactNode;
};

const MENSAGENS: ReadonlyArray<Mensagem> = [
  {
    autor: "Marcos",
    papel: "mestre de obras",
    cor: "text-prumo",
    hora: "07:42",
    marca: 1,
    conteudo: (ouvindo) => (
      <>
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-full bg-prumo text-papel">
            <Mic className="size-3.5" aria-hidden />
          </span>
          <span className="flex h-5 items-center gap-[2px]" aria-hidden>
            {ONDA.map((altura, i) => (
              <span
                key={i}
                className={`w-[2px] rounded-full transition-colors ${ouvindo ? "animate-onda bg-prumo" : "bg-grafite/45"}`}
                style={{ height: altura, animationDelay: `${(i % 7) * 90}ms` }}
              />
            ))}
          </span>
          <span className="text-xs text-lapis tabular-nums">0:38</span>
        </div>
        <p className="mt-1.5 text-[13px] text-lapis italic">
          “…o gesso só entra depois que o eletricista passar a fiação do teto. E ele falou que só vem quinta.”
        </p>
      </>
    ),
  },
  {
    autor: "Fernanda",
    papel: "arquiteta",
    cor: "text-trena",
    hora: "09:15",
    marca: 2,
    conteudo: () => <p>A cuba que a Ana escolheu saiu de linha. Preciso da nova até sexta, senão a marmoraria não corta a bancada</p>,
  },
  {
    autor: "Marcos",
    papel: "mestre de obras",
    cor: "text-prumo",
    hora: "11:03",
    marca: 3,
    conteudo: () => (
      <>
        <div className="flex items-center gap-2.5 border border-linha bg-concreto/60 px-2.5 py-2">
          <FileText className="size-4 shrink-0 text-lapis" aria-hidden />
          <span className="min-w-0 text-[13px]">
            <span className="block truncate font-medium">comprovante-pix.jpg</span>
            <span className="block text-xs text-lapis">Depósito São Jorge · R$ 1.240,00</span>
          </span>
        </div>
        <p className="mt-1.5">argamassa e rejunte do banheiro</p>
      </>
    ),
  },
  {
    autor: "Ana",
    papel: "proprietária",
    cor: "text-interdicao",
    hora: "11:20",
    marca: null,
    conteudo: () => <p>bom dia gente 🙏</p>,
  },
];

const PASSO_MENSAGEM: ReadonlyArray<Passo> = ["m0", "m1", "m2", "m3"];
const PASSO_CARTAO: ReadonlyArray<Passo> = ["c0", "c1", "c2"];

function RotuloPainel({ onde, oque }: { onde: string; oque: string }) {
  return (
    <p className="mb-2 flex items-baseline gap-2 text-xs">
      <span className="font-semibold text-grafite">{onde}</span>
      <span className="text-lapis">{oque}</span>
    </p>
  );
}

function GrupoWhatsApp({ atual }: { atual: number }) {
  return (
    <div className="flex flex-1 flex-col border border-grafite/15 bg-[#efeae2] shadow-[0_1px_0_rgba(30,36,39,0.08)]">
      <div className="flex items-center gap-3 border-b border-grafite/10 bg-papel px-4 py-3">
        <span className="wide flex size-9 items-center justify-center rounded-full bg-concreto text-xs font-bold text-lapis">702</span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-semibold">Reforma Apto 702 · Vila Mariana</p>
          <p className="truncate text-xs text-lapis">Ana, Fernanda, Marcos, Rafael, kullAi</p>
        </div>
      </div>
      <ol className="flex-1 space-y-2.5 px-3 py-4 text-sm">
        {MENSAGENS.map((m, i) => {
          const passoMensagem = PASSO_MENSAGEM[i] ?? "m0";
          const passoCartao = PASSO_CARTAO[i];
          const visivel = chegou(atual, passoMensagem);
          const lida = passoCartao ? chegou(atual, passoCartao) : chegou(atual, "x3");
          return (
            <li key={i} className={`flex items-start gap-2 ${entrada(visivel, "baixo")}`}>
              <div
                className={`max-w-[88%] rounded-md bg-papel px-3 py-2 shadow-[0_1px_0_rgba(30,36,39,0.1)] transition-opacity duration-300 ${m.marca === null && lida ? "opacity-60" : ""}`}
              >
                <p className={`text-xs font-semibold ${m.cor}`}>
                  {m.autor} <span className="font-normal text-lapis">· {m.papel}</span>
                </p>
                <div className="mt-1">{m.conteudo(visivel && !lida)}</div>
                <p className="mt-1 text-right text-[10px] text-lapis tabular-nums">{m.hora}</p>
              </div>
              {m.marca !== null ? (
                <Chamada
                  n={m.marca}
                  className={`mt-2 transition-[scale,opacity] duration-200 ease-out ${lida ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                />
              ) : (
                <span className={`mt-2.5 text-[10px] text-lapis uppercase transition-opacity duration-300 ${lida ? "opacity-100" : "opacity-0"}`}>
                  ignorada
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <p className="border-t border-grafite/10 bg-papel/70 px-4 py-2.5 text-xs text-lapis">
        O kullAi está no grupo. Nunca escreveu uma mensagem.
      </p>
    </div>
  );
}

function Campo({ rotulo, valor, className = "" }: { rotulo: string; valor: React.ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <p className="text-[11px] text-lapis">{rotulo}</p>
      <p className="truncate border-b border-linha pb-1 text-[13px] font-medium">{valor}</p>
    </div>
  );
}

function Cartao({
  n,
  tipo,
  visivel,
  children,
  trava = false,
}: {
  n: number;
  tipo: string;
  visivel: boolean;
  children: React.ReactNode;
  trava?: boolean;
}) {
  return (
    <li className={`relative overflow-hidden border border-linha bg-papel ${entrada(visivel, "esquerda")}`}>
      {trava ? <div className="fita-zebrada fita-andando h-1.5" aria-hidden /> : null}
      <div className="p-3.5">
        <div className="mb-2.5 flex items-center gap-2">
          <Chamada n={n} />
          <span className="text-[11px] font-semibold tracking-[0.12em] text-lapis uppercase">{tipo}</span>
          {trava ? (
            <span className="ml-auto inline-flex items-center gap-1 bg-interdicao-claro px-1.5 py-0.5 text-[11px] font-semibold text-interdicao">
              <OctagonAlert className="size-3" aria-hidden />
              Trava: Gesso
            </span>
          ) : null}
        </div>
        {children}
        <div className="mt-3 flex gap-2">
          <span className="inline-flex items-center gap-1 bg-grafite px-2.5 py-1.5 text-xs font-semibold text-papel">
            <Check className="size-3.5" aria-hidden />
            Aprovar
          </span>
          <span className="px-2.5 py-1.5 text-xs font-medium text-lapis">Descartar</span>
        </div>
      </div>
    </li>
  );
}

function StatusTriagem({ atual }: { atual: number }) {
  const cartoes = PASSO_CARTAO.filter((p) => chegou(atual, p)).length;
  // Lendo: a última coisa que chegou foi uma mensagem ainda sem resultado.
  const ultimo = ROTEIRO[atual];
  const lendo = ultimo !== undefined && ultimo.startsWith("m") ? LENDO[PASSO_MENSAGEM.indexOf(ultimo)] : null;
  if (lendo) {
    return (
      <p className="flex items-center gap-1.5 text-xs text-prumo" aria-live="polite">
        <span className="size-1.5 animate-pulse rounded-full bg-prumo" aria-hidden />
        {lendo}…
      </p>
    );
  }
  return <p className="text-xs text-lapis tabular-nums">{cartoes === 0 ? "nada para aprovar" : `${cartoes} para aprovar`}</p>;
}

function Triagem({ atual }: { atual: number }) {
  return (
    <div className="flex flex-1 flex-col border border-grafite/15 bg-concreto">
      <div className="flex items-baseline justify-between border-b border-grafite/10 bg-papel px-4 py-3">
        <p className="wide text-sm font-bold">Triagem</p>
        <StatusTriagem atual={atual} />
      </div>
      <ol className="flex-1 space-y-2.5 p-3">
        <Cartao n={1} tipo="Pendência" trava visivel={chegou(atual, "c0")}>
          <p className="text-[15px] leading-snug font-semibold">Eletricista passar a fiação do teto</p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Campo rotulo="Responsável" valor="Eletricista" />
            <Campo rotulo="Prazo" valor="qui, 10 dez" />
          </div>
        </Cartao>
        <Cartao n={2} tipo="Pendência" visivel={chegou(atual, "c1")}>
          <p className="text-[15px] leading-snug font-semibold">Escolher nova cuba da bancada</p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Campo rotulo="Responsável" valor="Ana" />
            <Campo rotulo="Prazo" valor="sex, 11 dez" />
          </div>
        </Cartao>
        <Cartao n={3} tipo="Gasto" visivel={chegou(atual, "c2")}>
          <div className="flex items-end justify-between gap-3">
            <p className="text-[15px] leading-snug font-semibold">Argamassa e rejunte do banheiro</p>
            <p className="wide shrink-0 text-lg font-bold tabular-nums">R$ 1.240,00</p>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Campo rotulo="Categoria" valor="Material" />
            <Campo rotulo="Fornecedor" valor="Depósito São Jorge" />
          </div>
          <p className="mt-2.5 text-xs text-prumo">2 itens da lista de materiais serão marcados como comprados</p>
        </Cartao>
      </ol>
    </div>
  );
}

/** Peça central do topo: o grupo real à esquerda, o que sai dele à direita. */
export function GrupoDemo() {
  const raiz = useRef<HTMLElement>(null);
  const timers = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  // -1: ainda não começou (tudo oculto, espaço reservado). FINAL: tudo visível.
  const [atual, setAtual] = useState(-1);

  const tocar = useCallback(() => {
    // Mesmo array sempre (a limpeza do efeito guarda a referência).
    for (const t of timers.current) clearTimeout(t);
    timers.current.length = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAtual(FINAL);
      return;
    }
    setAtual(-1);
    let acumulado = 0;
    ESPERAS.forEach((espera, i) => {
      acumulado += espera;
      timers.current.push(setTimeout(() => setAtual(i), acumulado));
    });
  }, []);

  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          observer.disconnect();
          tocar();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    const pendentes = timers.current;
    return () => {
      observer.disconnect();
      for (const t of pendentes) clearTimeout(t);
    };
  }, [tocar]);

  return (
    <figure ref={raiz} className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-5">
      <div className="flex flex-col">
        <RotuloPainel onde="No WhatsApp" oque="o grupo de sempre, sem mudar nada" />
        <GrupoWhatsApp atual={atual} />
      </div>
      <div className="flex flex-col">
        <RotuloPainel onde="No app do kullAi" oque="no celular ou no computador" />
        <Triagem atual={atual} />
      </div>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-xs text-lapis lg:col-span-2">
        <span>
          Exemplo: quatro mensagens de uma manhã comum no grupo viram duas pendências e um gasto para você aprovar no app. O “bom dia” fica de
          fora e não é guardado.
        </span>
        <button
          type="button"
          onClick={tocar}
          className={`inline-flex items-center gap-1.5 font-medium text-grafite transition-opacity duration-300 hover:text-interdicao ${atual === FINAL ? "opacity-100" : "pointer-events-none opacity-0"}`}
          tabIndex={atual === FINAL ? 0 : -1}
        >
          <RotateCcw className="size-3.5" aria-hidden />
          Ver de novo
        </button>
      </figcaption>
    </figure>
  );
}
