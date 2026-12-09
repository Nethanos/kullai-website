import type { Metadata } from "next";
import Link from "next/link";
import { AppMark } from "@/components/app-mark";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center gap-6 px-5">
      <AppMark className="size-10" />
      <h1 className="wide text-3xl font-bold tracking-tight">Essa página não existe.</h1>
      <p className="text-lg text-lapis">O endereço pode ter mudado. A página principal tem tudo sobre o kullAi.</p>
      <Link href="/" className="bg-grafite px-5 py-3 font-semibold text-papel hover:bg-interdicao">
        Ir para o início
      </Link>
    </main>
  );
}
