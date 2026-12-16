"use client";
import Script from "next/script";

declare global {
  interface Window {
    VLibras?: { Widget: new (url: string) => unknown };
  }
}

/**
 * Assistente em Libras (VLibras), gratuito, do Governo Federal.
 * Mostra um botão fixo no canto da tela; ao clicar, um avatar traduz para Libras
 * o texto que a pessoa selecionar em qualquer página do site.
 */
export default function VLibras() {
  return (
    <>
      {/* Estrutura exigida pelo VLibras: atributos "vw" sem valor. */}
      <div {...{ vw: "" }} className="enabled">
        <div {...{ "vw-access-button": "" }} className="active" />
        <div {...{ "vw-plugin-wrapper": "" }}>
          <div className="vw-plugin-top-wrapper" />
        </div>
      </div>
      <Script
        src="https://vlibras.gov.br/app/vlibras-plugin.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (!window.VLibras) return;
          new window.VLibras.Widget("https://vlibras.gov.br/app");
          // O VLibras se inicia no "load" da página; se ela já carregou, iniciamos agora.
          if (document.readyState === "complete") window.dispatchEvent(new Event("load"));
        }}
      />
    </>
  );
}
