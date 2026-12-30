// Gera o aquavalis.html (arquivo único, funciona sem internet) a partir de aquavalis.jsx, motor.js e modelos.js.
// Rodar com: npm run build
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";

const { outputFiles } = await build({
  stdin: {
    contents: `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./aquavalis.jsx";
createRoot(document.getElementById("root")).render(React.createElement(App));`,
    resolveDir: ".",
    loader: "jsx",
  },
  bundle: true,
  minify: true,
  charset: "utf8",
  legalComments: "none",
  target: "es2019",
  define: { "process.env.NODE_ENV": '"production"' },
  write: false,
});

const html = readFileSync("aquavalis.html", "utf8");
const inicio = html.indexOf("<script>\n") + 9;
const fim = html.lastIndexOf("</script>");
const codigo = outputFiles[0].text.replaceAll("</script", "<\\/script");
const cabecalho = html.slice(0, inicio).replace(
  /<!-- AquaValis · [\s\S]*?-->/,
  `<!-- AquaValis · gerado por gerar-html.js a partir de aquavalis.jsx, motor.js e modelos.js.
     React 18.3.1 e Recharts 2.12.7 estão embutidos: o arquivo funciona sem internet. -->`,
);
writeFileSync("aquavalis.html", cabecalho + codigo + (codigo.endsWith("\n") ? "" : "\n") + html.slice(fim));
console.log("aquavalis.html gerado");
