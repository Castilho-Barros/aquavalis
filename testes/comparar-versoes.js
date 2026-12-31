// Compara os valores calculados pelo motor.js atual com os da última versão em que o cálculo ficava dentro da
// interface (commit b9a888c, de 30/12/2026). Precisa do histórico do Git e de "npm install".
// Rodar com: npm run comparar
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import * as atual from "../motor.js";
import { SYSTEMS } from "../modelos.js";

const COMMIT = "b9a888c";
const antigo = execFileSync("git", ["show", `${COMMIT}:aquavalis.jsx`], { encoding: "utf8", maxBuffer: 1 << 26 });
const pasta = new URL("../node_modules/.comparar/", import.meta.url);
mkdirSync(pasta, { recursive: true });
const saida = new URL("anterior.mjs", pasta);
await build({
  stdin: {
    contents: antigo + "\nexport { compute, simWith, clone, SYSTEM_LIST };",
    loader: "jsx",
    resolveDir: ".",
  },
  bundle: true,
  format: "esm",
  platform: "node",
  packages: "external",
  outfile: fileURLToPath(saida),
  logLevel: "error",
});
const anterior = await import(saida);
rmSync(pasta, { recursive: true });

let total = 0;
let diferentes = 0;
function comparar(antes, depois, caminho) {
  for (const k in antes) {
    const onde = `${caminho}.${k}`;
    if (typeof antes[k] === "number") {
      total++;
      if (!Object.is(antes[k], depois?.[k])) {
        diferentes++;
        console.log(`${onde}: antes ${antes[k]}, agora ${depois?.[k]}`);
      }
    } else if (antes[k] && typeof antes[k] === "object") comparar(antes[k], depois?.[k], onde);
  }
}
for (const s of anterior.SYSTEM_LIST) {
  const novo = SYSTEMS[s.id];
  comparar(anterior.compute(anterior.clone(s)), atual.compute(atual.clone(novo)), s.id);
  // um cenário de risco: preço +10%, ração −10%, FCA +5% e mortalidade +3 pontos
  const desvios = [0.1, -0.1, 0.05, 3];
  comparar(
    anterior.simWith(anterior.clone(s), ...desvios),
    atual.simWith(atual.clone(novo), ...desvios),
    `${s.id} (risco)`,
  );
}
console.log(`${total} valores comparados com o commit ${COMMIT}: ${diferentes} diferentes`);
process.exitCode = diferentes ? 1 : 0;
