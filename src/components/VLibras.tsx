"use client";
import Script from "next/script";

declare global {
  interface Window {
    VLibras?: { Widget: new (url: string) => unknown };
  }
}

/**
 * Assistente em Libras (VLibras), gratuito, do Governo Federal.
 * Mostra um botão fixo na lateral direita da tela; ao clicar, um avatar
 * (Ícaro, Hosana ou Guga) traduz para Libras o texto que a pessoa escolher.
 * O botão fica no corpo da página, então continua visível ao trocar de página.
 */
export default function VLibras() {
  return (
    <Script
      src="https://vlibras.gov.br/app/vlibras-plugin.js"
      strategy="afterInteractive"
      onLoad={() => {
        if (window.VLibras) new window.VLibras.Widget("https://vlibras.gov.br/app");
      }}
    />
  );
}
