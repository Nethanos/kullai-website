"use client";

import { useEffect } from "react";

/**
 * Revela os elementos `[data-reveal]` da landing quando entram na tela
 * (marca `data-revealed`). As transições ficam em `globals.css`, só sob
 * `.reveal-pronto` e sem preferência por movimento reduzido: sem JS, tudo
 * aparece normalmente.
 */
export function Revelador() {
  useEffect(() => {
    const html = document.documentElement;
    const observer = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          entrada.target.setAttribute("data-revealed", "");
          observer.unobserve(entrada.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of document.querySelectorAll("[data-reveal]")) observer.observe(el);
    html.classList.add("reveal-pronto");
    return () => {
      observer.disconnect();
      html.classList.remove("reveal-pronto");
    };
  }, []);
  return null;
}
