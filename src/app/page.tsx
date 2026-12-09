import Link from "next/link";
import { Check, FileSpreadsheet, FileText, Image as ImageIcon, MessageSquareText, Mic, OctagonAlert } from "lucide-react";
import { AppMark } from "@/components/app-mark";
import { GrupoDemo } from "@/components/landing/grupo-demo";
import { Chamada, Cota, CtaPrincipal, FitaZebrada } from "@/components/landing/primitives";
import { Revelador } from "@/components/landing/revelador";
import { appUrl } from "@/lib/app-url";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Preço mensal pelas obras usadas no mês: conta toda obra ativa em algum dia do
 * ciclo, então arquivar e reativar não libera vaga. Valores a confirmar antes de publicar
 * (referência de mercado: bot de lançamento ~R$ 29/obra; ERPs de obra R$ 249–399+/mês).
 */
const PLANOS = [
  {
    nome: "Uma obra",
    preco: "49",
    para: "Para quem está reformando ou tocando uma obra só.",
    itens: [
      "1 obra ativa no mês",
      "No app, convide quem você quiser para acompanhar",
      "Áudio, texto, foto, PDF, Word e planilha",
      "Notas e comprovantes guardados com o gasto",
    ],
    destaque: false,
  },
  {
    nome: "Profissional",
    preco: "149",
    para: "Para engenheiro, arquiteto ou empreiteiro com várias frentes ao mesmo tempo.",
    itens: [
      "Tudo do plano Uma obra",
      "Até 5 obras ativas no mês, cada uma com seu grupo",
      "Troca de obra em um toque, sem misturar custos",
      "Histórico das obras entregues sempre disponível",
    ],
    destaque: true,
  },
] as const;

/** Pergunta e quem costuma fazê-la. */
const PERGUNTAS_DA_OBRA = [
  ["Quanto já foi de elétrica até agora?", "cliente"],
  ["Quem ficou de trazer o rejunte?", "mestre de obras"],
  ["O gesseiro já pode entrar ou ainda falta a fiação?", "engenheiro"],
  ["Cadê a nota do porcelanato pra trocar as caixas trincadas?", "empreiteiro"],
  ["A cliente aprovou a troca da cuba ou não?", "arquiteta"],
] as const;

const FAQ = [
  {
    p: "Precisa instalar alguma coisa?",
    r: "A equipe da obra não instala nada: só continua no grupo. Você usa o kullAi pelo navegador do celular ou do computador e pode fixar na tela inicial como um app.",
  },
  {
    p: "Preciso trocar de número ou usar WhatsApp Business?",
    r: "Não. O grupo da obra continua o mesmo. Você adiciona o número do kullAi como mais um participante e manda o código da obra uma vez.",
  },
  {
    p: "Preciso avisar o grupo?",
    r: "Recomendamos. O pessoal vai ver um participante novo, então vale dizer que o kullAi entrou para organizar gastos, pendências e o andamento da obra. Ele nunca manda mensagem; a conversa segue como sempre.",
  },
  {
    p: "Ele lê as mensagens antigas do grupo?",
    r: "Não. O kullAi lê a partir do momento em que o código da obra é enviado no grupo. Para trazer o que já existe, importe a planilha de materiais no app.",
  },
  {
    p: "E se a IA entender errado?",
    r: "Nada entra no financeiro sem passar pela triagem. Cada registro chega com os campos preenchidos e editáveis: você corrige o valor, o prazo ou o responsável e aprova. Se quiser, liga a aprovação automática só para os tipos em que confia.",
  },
  {
    p: "Uma mensagem com várias coisas vira o quê?",
    r: "Vira um registro por assunto. “Comprei o cooktop por 800, mas tô esperando a arquiteta responder” gera um gasto de R$ 800 e uma pendência para a arquiteta.",
  },
  {
    p: "Conversa pessoal no grupo fica guardada?",
    r: "Mensagem sem nada da obra (bom dia, figurinha, “blz”) é descartada sem ser salva. Áudios não ficam guardados como arquivo. PDFs, planilhas e fotos de nota ficam, ligados ao gasto ou à pendência que geraram.",
  },
  {
    p: "Meu cliente pode acompanhar?",
    r: "Pode. Você gera um link de convite (uso único, vale 7 dias) e ele passa a ver a obra no app. Cada obra só aparece para quem foi convidado.",
  },
  {
    p: "Tenho a lista de materiais numa planilha. Aproveito?",
    r: "Sim. Mande a planilha no grupo, importe no app ou cole o link do Google Sheets. O kullAi mostra o que entrou, o que mudou e o que saiu antes de atualizar a lista. Item já comprado nunca some.",
  },
] as const;

function Topo() {
  return (
    <header className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-5">
      <Link href="/" className="flex items-center gap-2.5" aria-label="kullAi, início">
        <AppMark className="size-8" />
        <span className="wide text-lg font-bold tracking-tight">kullAi</span>
      </Link>
      <nav className="ml-auto hidden items-center gap-6 text-sm text-lapis md:flex" aria-label="Seções">
        <a href="#como-funciona" className="hover:text-grafite">Como funciona</a>
        <a href="#para-quem" className="hover:text-grafite">Para quem</a>
        <a href="#preco" className="hover:text-grafite">Preço</a>
        <a href="#duvidas" className="hover:text-grafite">Dúvidas</a>
      </nav>
      <div className="ml-auto flex items-center gap-4 md:ml-0">
        <a href={appUrl("/login")} className="text-sm font-medium text-lapis hover:text-grafite">
          Entrar
        </a>
        <a href={appUrl("/cadastro")} className="bg-grafite px-3.5 py-2 text-sm font-semibold text-papel hover:bg-interdicao">
          Criar conta
        </a>
      </div>
    </header>
  );
}

function Abertura() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-8 pb-16 md:pt-14">
      <p className="animate-entrar text-sm font-semibold text-lapis">
        Controle de obra pelo WhatsApp · Para engenheiros, empreiteiros e quem está reformando
      </p>
      <h1 className="wide animate-entrar mt-4 [animation-delay:40ms] max-w-4xl text-[2.6rem] leading-[1.02] font-bold tracking-tight text-balance md:text-6xl lg:text-7xl">
        A obra já fala tudo no grupo do WhatsApp. <span className="text-interdicao">O kullAi anota.</span>
      </h1>
      <div className="animate-entrar mt-7 grid gap-8 [animation-delay:120ms] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
        <p className="max-w-2xl text-lg leading-relaxed text-lapis md:text-xl">
          O kullAi é uma IA que entra no grupo da obra como mais um participante. Ela lê áudio do mestre, foto de comprovante e PDF
          de orçamento em silêncio e organiza tudo num painel que você abre no celular ou no computador:{" "}
          <strong className="font-semibold text-grafite">gastos, pendências, diário e lista de materiais</strong>. Você confere e aprova
          ali. No grupo, nada muda.
        </p>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <CtaPrincipal />
          <p className="text-sm text-lapis md:text-right">Funciona no navegador, sem instalar nada. Sem cartão para começar.</p>
        </div>
      </div>
      <div className="animate-subir mt-12 [animation-delay:320ms] md:mt-16">
        <GrupoDemo />
      </div>
    </section>
  );
}

function Problema() {
  return (
    <section className="border-y border-grafite/10 bg-papel">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:gap-16">
        <div>
          <Cota numero="01">O problema</Cota>
          <h2 data-reveal className="wide mt-8 text-3xl leading-tight font-bold tracking-tight md:text-4xl">
            A informação existe. Ela só está no meio de figurinha, bom dia e áudio de dois minutos.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-lapis">
            Toda obra já tem um diário: o grupo. O problema é achar as coisas depois. Quem responde as perguntas abaixo hoje faz isso rolando a conversa pra cima. Ou ninguém responde, e a resposta aparece no fim, no orçamento estourado.
          </p>
        </div>
        <ul className="divide-y divide-linha self-center border-y border-linha">
          {PERGUNTAS_DA_OBRA.map(([pergunta, quem], i) => (
            <li key={pergunta} data-reveal style={{ transitionDelay: `${i * 90}ms` }} className="flex items-baseline gap-4 py-4">
              {/* Traço diagonal vermelho, o mesmo da marca. */}
              <span className="inline-block h-3.5 w-[5px] shrink-0 -skew-x-[35deg] bg-interdicao" aria-hidden />
              <span className="flex-1 text-lg md:text-xl">{pergunta}</span>
              <span className="shrink-0 text-sm text-lapis">{quem}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const ETAPAS = [
  {
    titulo: "Cadastre a obra",
    texto: "Nome, endereço, orçamento previsto e data de entrega. Cada obra tem seu próprio grupo, sua lista e seu caixa.",
  },
  {
    titulo: "Coloque o kullAi no grupo",
    texto: "O app mostra o número do kullAi e o código da obra. Adicione o número ao grupo que já existe (se só admin pode adicionar, peça a quem administra) e mande o código lá uma vez. Ele lê a partir daí.",
    detalhe: "OBRA-7K2Q9M",
  },
  {
    titulo: "Aprove no app",
    texto: "Abra o kullAi no navegador do celular ou do computador (dá para fixar na tela inicial). Cada mensagem útil vira um cartão com valor, prazo, responsável e categoria preenchidos. Corrija o que precisar e aprove.",
  },
] as const;

function ComoFunciona() {
  return (
    <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-20">
      <Cota numero="02">Como funciona</Cota>
      <h2 data-reveal className="wide mt-8 max-w-3xl text-3xl leading-tight font-bold tracking-tight md:text-4xl">
        Três passos, e a obra continua no mesmo grupo de sempre.
      </h2>
      <ol className="mt-12 grid gap-px border border-grafite/15 bg-grafite/15 md:grid-cols-3">
        {ETAPAS.map((etapa, i) => (
          <li key={etapa.titulo} data-reveal style={{ transitionDelay: `${i * 120}ms` }} className="flex flex-col bg-concreto p-6 md:p-7">
            <span className="wide text-5xl font-bold text-grafite/15 tabular-nums" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-5 text-xl font-bold">{etapa.titulo}</h3>
            <p className="mt-2 leading-relaxed text-lapis">{etapa.texto}</p>
            {"detalhe" in etapa ? (
              <p className="mt-5 self-start border border-dashed border-grafite/40 px-3 py-1.5 font-mono text-sm font-semibold tracking-wider">
                {etapa.detalhe}
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

type Exemplo = {
  tipo: string;
  entradaIcone: React.ReactNode;
  entrada: string;
  entradaDetalhe: string;
  saida: ReadonlyArray<readonly [string, string]>;
  nota: string;
  trava?: boolean;
};

const EXEMPLOS: ReadonlyArray<Exemplo> = [
  {
    tipo: "Gasto",
    entradaIcone: <MessageSquareText className="size-4" aria-hidden />,
    entrada: "Paguei 380 no frete da cerâmica",
    entradaDetalhe: "Mensagem de texto · Rafael, empreiteiro",
    saida: [
      ["Valor", "R$ 380,00"],
      ["Categoria", "Taxas e frete"],
      ["Data", "ter, 8 dez"],
    ],
    nota: "Vai para o financeiro, separado em material, mão de obra e taxas, contra o orçamento previsto.",
  },
  {
    tipo: "Pendência",
    entradaIcone: <Mic className="size-4" aria-hidden />,
    entrada: "“Falta o rejunte do banheiro, sem ele o Seu Antônio não fecha o piso amanhã”",
    entradaDetalhe: "Áudio de 0:21 · Marcos, mestre de obras",
    saida: [
      ["Pendência", "Comprar rejunte do banheiro"],
      ["Prazo", "qua, 9 dez"],
      ["Trava a etapa", "Piso do banheiro"],
    ],
    nota: "Pendência que trava outra etapa aparece no topo da lista de gargalos, destacada em vermelho.",
    trava: true,
  },
  {
    tipo: "Diário",
    entradaIcone: <ImageIcon className="size-4" aria-hidden />,
    entrada: "Eu e os dois ajudantes terminamos o reboco da sala hoje",
    entradaDetalhe: "Foto + legenda · Marcos, mestre de obras",
    saida: [
      ["Ambiente", "Sala"],
      ["Avanço", "Reboco concluído"],
      ["Equipe", "Marcos e 2 ajudantes"],
    ],
    nota: "O diário da obra se monta sozinho, dia a dia, sem ninguém preencher o diário de obra (RDO) no fim do expediente.",
  },
  {
    tipo: "Lista de materiais",
    entradaIcone: <FileSpreadsheet className="size-4" aria-hidden />,
    entrada: "orcamento-eletrica-rev2.xlsx",
    entradaDetalhe: "Planilha · Fernanda, arquiteta",
    saida: [
      ["Itens", "42"],
      ["Novos", "6"],
      ["Mudaram", "3 quantidades"],
    ],
    nota: "Previsto contra comprado: cada comprovante marca os itens da lista que ele pagou.",
  },
];

function OQueSai() {
  return (
    <section className="bg-grafite text-papel">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <Cota numero="03" tom="claro">
          O que sai do grupo
        </Cota>
        <div className="mt-8 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
          <h2 data-reveal className="wide text-3xl leading-tight font-bold tracking-tight md:text-4xl">Quatro tipos de registro, cada um ligado à mensagem que o gerou.</h2>
          <p className="text-lg leading-relaxed text-papel/70">
            Texto, áudio, foto, PDF, Word, planilha e link do Google Sheets. Cada registro guarda a mensagem que o gerou, para você saber quem disse o quê e quando.
          </p>
        </div>
        <ul className="mt-12 grid gap-px bg-papel/15 md:grid-cols-2">
          {EXEMPLOS.map((ex, i) => (
            <li key={ex.tipo} data-reveal style={{ transitionDelay: `${(i % 2) * 120}ms` }} className="flex flex-col bg-grafite p-6 md:p-7">
              <div className="flex items-center gap-2.5">
                <Chamada n={i + 1} />
                <h3 className="text-sm font-semibold tracking-[0.12em] uppercase">{ex.tipo}</h3>
              </div>
              <div className="mt-5 border-l-2 border-papel/25 pl-4">
                <p className="flex items-center gap-2 text-xs text-papel/60">
                  {ex.entradaIcone}
                  {ex.entradaDetalhe}
                </p>
                <p className="mt-1.5 text-[15px] leading-snug">{ex.entrada}</p>
              </div>
              <dl className={`mt-4 grid grid-cols-3 gap-3 bg-papel p-4 text-grafite ${ex.trava ? "border-t-[6px] border-interdicao" : ""}`}>
                {ex.saida.map(([rotulo, valor]) => (
                  <div key={rotulo} className="min-w-0">
                    <dt className="text-[11px] text-lapis">{rotulo}</dt>
                    <dd className="mt-0.5 text-sm leading-snug font-semibold">{valor}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-papel/65">{ex.nota}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const GARGALOS = [
  { titulo: "Comprar rejunte do banheiro", etapa: "Piso do banheiro", prazo: "qua, 9 dez", resp: "Rafael" },
  { titulo: "Eletricista passar a fiação do teto", etapa: "Gesso", prazo: "qui, 10 dez", resp: "Eletricista" },
] as const;

function Gargalos() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-center md:gap-16">
        <div>
          <Cota numero="04">Gargalos</Cota>
          <h2 data-reveal className="wide mt-8 text-3xl leading-tight font-bold tracking-tight md:text-4xl">O que trava a obra aparece primeiro, com responsável e prazo.</h2>
          <p className="mt-5 text-lg leading-relaxed text-lapis">
            Quando alguém fala que uma etapa depende de outra, o kullAi marca a trava. A lista de gargalos mostra primeiro o que está segurando a equipe, depois o resto por prazo. Quem resolveu, marca como feito.
          </p>
        </div>
        <div data-reveal className="border border-grafite/15 bg-papel">
          <div className="flex items-baseline justify-between border-b border-linha px-5 py-3.5">
            <p className="wide text-sm font-bold">Gargalos · Apto 702</p>
            <p className="text-xs text-lapis">2 travando etapa</p>
          </div>
          <ul className="divide-y divide-linha">
            {GARGALOS.map((g) => (
              <li key={g.titulo}>
                <FitaZebrada andando className="h-1.5" />
                <div className="flex gap-3.5 px-5 py-4">
                  <span className="mt-0.5 size-5 shrink-0 border-2 border-grafite/40" aria-hidden />
                  <div className="min-w-0">
                    <p className="font-semibold">{g.titulo}</p>
                    <p className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-interdicao">
                      <OctagonAlert className="size-3.5" aria-hidden />
                      Trava a etapa: {g.etapa}
                    </p>
                    <p className="mt-1 text-sm text-lapis">
                      {g.resp} · até {g.prazo}
                    </p>
                  </div>
                </div>
              </li>
            ))}
            <li className="flex gap-3.5 px-5 py-4 text-lapis">
              <span className="mt-0.5 size-5 shrink-0 border-2 border-grafite/25" aria-hidden />
              <div>
                <p className="font-medium text-grafite/80">Escolher nova cuba da bancada</p>
                <p className="mt-1 text-sm">Ana · até sex, 11 dez</p>
              </div>
            </li>
            <li className="flex gap-3.5 px-5 py-4 text-lapis">
              <span className="feito-caixa mt-0.5 flex size-5 shrink-0 items-center justify-center border-2 border-prumo bg-prumo text-papel" aria-hidden>
                <Check className="size-3.5" />
              </span>
              <p>
                <span className="feito-texto">Levar o entulho da demolição</span>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

const PUBLICOS = [
  {
    quem: "Engenheiro ou arquiteto responsável",
    dor: "Várias obras, um grupo por obra, e o cliente perguntando quanto já foi.",
    ganhos: [
      "Uma obra por grupo, troca entre elas sem misturar custos",
      "Cliente convidado vê gastos e avanço sem pedir relatório",
      "Gasto por categoria contra o orçamento previsto",
    ],
  },
  {
    quem: "Empreiteiro",
    dor: "Você toca a obra e ainda tem que provar cada real que saiu.",
    ganhos: [
      "Comprovante guardado e ligado ao gasto que ele pagou",
      "Material previsto contra material comprado",
      "Pendências com responsável e prazo, sem caderninho",
    ],
  },
  {
    quem: "Quem está reformando",
    dor: "Você não está na obra todo dia, mas é quem paga tudo.",
    ganhos: [
      "Sabe o que aconteceu hoje sem ligar pro mestre",
      "Vê na hora o que está travando a obra",
      "Acompanha quanto do orçamento já foi, antes de estourar",
    ],
  },
] as const;

function ParaQuem() {
  return (
    <section id="para-quem" className="scroll-mt-6 border-y border-grafite/10 bg-papel">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <Cota numero="05">Para quem</Cota>
        <h2 data-reveal className="wide mt-8 max-w-3xl text-3xl leading-tight font-bold tracking-tight md:text-4xl">Quem paga, quem toca e quem responde pela obra.</h2>
        <div className="mt-12 divide-y divide-linha border-y border-linha">
          {PUBLICOS.map((p, i) => (
            <article key={p.quem} data-reveal style={{ transitionDelay: `${i * 100}ms` }} className="grid gap-4 py-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.2fr)] md:gap-10">
              <h3 className="wide text-xl font-bold">{p.quem}</h3>
              <p className="text-lg leading-snug text-lapis">{p.dor}</p>
              <ul className="space-y-2">
                {p.ganhos.map((g) => (
                  <li key={g} className="flex gap-2.5 leading-snug">
                    <Check className="mt-0.5 size-4 shrink-0 text-prumo" aria-hidden />
                    {g}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const COMPARACAO = [
  ["Quem lança a informação", "Você, à noite, de memória", "Alguém manda a nota pro sistema", "A própria conversa do grupo; você só aprova"],
  ["Áudio do mestre", "Alguém escuta e digita", "Depende de quem lança", "Transcrito e separado por assunto"],
  ["Pendência que trava etapa", "Se alguém lembrar de anotar", "Cadastro manual de tarefa", "Percebida na conversa, vai pro topo"],
  ["Material previsto x comprado", "Outra planilha", "Com cadastro de insumos", "Planilha importada; o comprovante marca o item"],
  ["Treinar a equipe", "Não precisa", "Precisa", "Não precisa"],
] as const;

function Comparacao() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <Cota numero="06">Comparando</Cota>
      <h2 data-reveal className="wide mt-8 max-w-3xl text-3xl leading-tight font-bold tracking-tight md:text-4xl">A diferença é quem tem que digitar.</h2>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-lapis">
        Sistema de obra bom não adianta se o mestre não abre. O kullAi parte do único lugar que toda a equipe já usa.
      </p>
      <div className="mt-10 overflow-x-auto" tabIndex={0} role="region" aria-label="Comparação entre planilha, app de gestão de obra e kullAi">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <caption className="sr-only">Planilha ou caderno, app de gestão de obra e kullAi, critério por critério</caption>
          <thead>
            <tr className="border-b-2 border-grafite text-sm">
              <th scope="col" className="w-[22%] py-3 pr-4 font-medium text-lapis">
                <span className="sr-only">Critério</span>
              </th>
              <th scope="col" className="py-3 pr-4 font-semibold">Planilha ou caderno</th>
              <th scope="col" className="py-3 pr-4 font-semibold">App de gestão de obra</th>
              <th scope="col" className="bg-grafite px-4 py-3 font-semibold text-papel">kullAi</th>
            </tr>
          </thead>
          <tbody>
            {COMPARACAO.map(([criterio, planilha, app, kullai]) => (
              <tr key={criterio} className="border-b border-linha align-top">
                <th scope="row" className="py-4 pr-4 text-sm font-semibold">
                  {criterio}
                </th>
                <td className="py-4 pr-4 text-lapis">{planilha}</td>
                <td className="py-4 pr-4 text-lapis">{app}</td>
                <td className="bg-papel px-4 py-4 font-medium">{kullai}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const GARANTIAS = [
  ["Nunca manda mensagem no grupo", "Ele lê a conversa e mais nada. Tudo o que ele organiza aparece no app, não no grupo."],
  ["Nada entra sem você ver", "Tudo passa pela triagem. Aprovação automática só para os tipos que você escolher."],
  ["Conversa que não é da obra, não fica", "Bom dia, figurinha e assunto pessoal são descartados sem ser salvos."],
  ["Cada obra só para quem foi convidado", "Convite por link de uso único. Notas e documentos em arquivo privado, com link que expira."],
] as const;

function Silencio() {
  return (
    <section className="bg-grafite text-papel">
      <FitaZebrada andando />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
        <div>
          <Cota numero="07" tom="claro">
            Discrição
          </Cota>
          <h2 data-reveal className="wide mt-8 text-3xl leading-tight font-bold tracking-tight md:text-4xl">Ele não fala. Só escuta.</h2>
          <p className="mt-5 text-lg leading-relaxed text-papel/70">
            Grupo de obra tem cliente, fornecedor e equipe. Um robô respondendo ali criaria mais problema do que resolve. Por isso o kullAi é passivo por regra.
          </p>
        </div>
        <dl className="grid gap-px bg-papel/15 sm:grid-cols-2">
          {GARANTIAS.map(([titulo, texto], i) => (
            <div key={titulo} data-reveal style={{ transitionDelay: `${i * 100}ms` }} className="bg-grafite p-6">
              <dt className="font-semibold">{titulo}</dt>
              <dd className="mt-2 leading-relaxed text-papel/65">{texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Preco() {
  return (
    <section id="preco" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-20">
      <Cota numero="08">Preço</Cota>
      <div className="mt-8 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
        <h2 data-reveal className="wide text-3xl leading-tight font-bold tracking-tight md:text-4xl">Assinatura mensal. Conta cada obra usada no mês.</h2>
        <p className="text-lg leading-relaxed text-lapis">
          Sem taxa de implantação e sem fidelidade. Toda obra que ficou ativa em algum dia do mês entra na conta daquele mês. Obra entregue e arquivada deixa de contar a partir do mês seguinte, e o histórico continua lá.
        </p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {PLANOS.map((plano, i) => (
          <article
            key={plano.nome}
            data-reveal
            style={{ transitionDelay: `${i * 120}ms` }}
            className={`flex flex-col border p-7 md:p-8 ${plano.destaque ? "border-grafite bg-papel shadow-[6px_6px_0_var(--color-grafite)]" : "border-grafite/20 bg-concreto"}`}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="wide text-xl font-bold">{plano.nome}</h3>
              {plano.destaque ? <span className="bg-interdicao px-2 py-0.5 text-xs font-semibold text-papel">Para quem toca várias obras</span> : null}
            </div>
            <p className="mt-2 text-lapis">{plano.para}</p>
            <p className="mt-6 flex items-baseline gap-1.5">
              <span className="text-lg font-semibold">R$</span>
              <span className="wide text-5xl font-bold tabular-nums">{plano.preco}</span>
              <span className="text-lapis">/mês</span>
            </p>
            <ul className="mt-6 flex-1 space-y-2.5 border-t border-linha pt-6">
              {plano.itens.map((item) => (
                <li key={item} className="flex gap-2.5 leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-prumo" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <CtaPrincipal className="mt-8 w-full">{plano.destaque ? "Começar com minhas obras" : "Começar com minha obra"}</CtaPrincipal>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm text-lapis">Mais de 5 obras ativas no mês? O preço por obra cai. Crie a conta e fale com a gente.</p>
    </section>
  );
}

function Duvidas() {
  return (
    <section id="duvidas" className="scroll-mt-6 border-t border-grafite/10 bg-papel">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:gap-16">
        <div>
          <Cota numero="09">Dúvidas</Cota>
          <h2 data-reveal className="wide mt-8 text-3xl leading-tight font-bold tracking-tight md:text-4xl">O que todo mundo pergunta antes de colocar no grupo.</h2>
        </div>
        <div className="faq divide-y divide-linha border-y border-linha">
          {FAQ.map((item) => (
            <details key={item.p} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.p}
                <span className="wide text-2xl leading-none font-normal text-lapis transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-5 leading-relaxed text-lapis">{item.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const FORMATOS = [
  { icone: <MessageSquareText className="size-4" aria-hidden />, nome: "Texto" },
  { icone: <Mic className="size-4" aria-hidden />, nome: "Áudio" },
  { icone: <ImageIcon className="size-4" aria-hidden />, nome: "Foto" },
  { icone: <FileText className="size-4" aria-hidden />, nome: "PDF e Word" },
  { icone: <FileSpreadsheet className="size-4" aria-hidden />, nome: "Planilha" },
] as const;

function Fechamento() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 text-center">
      <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-lapis" aria-label="Formatos lidos">
        {FORMATOS.map((f) => (
          <li key={f.nome} className="flex items-center gap-1.5">
            {f.icone}
            {f.nome}
          </li>
        ))}
      </ul>
      <h2 data-reveal className="wide mx-auto mt-8 max-w-4xl text-4xl leading-[1.05] font-bold tracking-tight text-balance md:text-6xl">
        A próxima mensagem do grupo já pode virar registro.
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-lg text-balance text-lapis">Cadastre a obra, coloque o kullAi no grupo e veja a triagem encher ainda hoje.</p>
      <CtaPrincipal className="mt-9" />
    </section>
  );
}

/**
 * Dados estruturados (schema.org): organização, site, o produto com os planos mensais
 * e as dúvidas. Gerados das mesmas constantes da página para não divergirem do que está visível.
 */
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organizacao`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organizacao` },
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organizacao` },
      offers: PLANOS.map((plano) => ({
        "@type": "Offer",
        name: plano.nome,
        description: plano.para,
        price: plano.preco,
        priceCurrency: "BRL",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: plano.preco,
          priceCurrency: "BRL",
          billingDuration: "P1M",
          unitCode: "MON",
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.p,
        acceptedAnswer: { "@type": "Answer", text: item.r },
      })),
    },
  ],
};

function Rodape() {
  return (
    <footer className="border-t border-grafite/15">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-lapis sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <AppMark className="size-6" />
          <span className="wide font-bold text-grafite">kullAi</span>
          <span>· Controle de obra pelo WhatsApp</span>
        </div>
        <nav className="flex gap-5 sm:ml-auto" aria-label="Conta">
          <a href={appUrl("/login")} className="hover:text-grafite">
            Entrar
          </a>
          <a href={appUrl("/cadastro")} className="hover:text-grafite">
            Criar conta
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <a href="#conteudo" className="sr-only z-50 bg-grafite px-4 py-3 font-semibold text-papel focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Pular para o conteúdo
      </a>
      <Topo />
      <main id="conteudo">
        <Abertura />
        <Problema />
        <ComoFunciona />
        <OQueSai />
        <Gargalos />
        <ParaQuem />
        <Comparacao />
        <Silencio />
        <Preco />
        <Duvidas />
        <Fechamento />
      </main>
      <Rodape />
      <Revelador />
    </>
  );
}
