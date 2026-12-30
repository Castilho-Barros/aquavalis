// Tempo do núcleo de cálculo com volumes crescentes de dados. Rodar com: npm run desempenho
import * as m from "../motor.js";
import { SYSTEMS } from "../modelos.js";

const quantil = (v, p) => [...v].sort((a, b) => a - b)[Math.floor((v.length - 1) * p)];
function medir(S) {
  for (let i = 0; i < 300; i++) m.compute(S); // aquecimento
  const tempos = [];
  for (let r = 0; r < 30; r++) {
    const t = performance.now();
    for (let i = 0; i < 20; i++) m.compute(S);
    tempos.push((performance.now() - t) / 20);
  }
  return `mediana ${quantil(tempos, 0.5).toFixed(3)} ms, percentil 95 ${quantil(tempos, 0.95).toFixed(3)} ms`;
}

// Cada item do caso-base é dividido em n partes iguais: o resultado econômico não pode mudar.
const partes = (itens, n) =>
  Array.from({ length: n }, () => m.clone(itens).map((i) => ({ ...i, v: i.v / n }))).flat();
for (const n of [1, 10, 100, 1000]) {
  const S = m.clone(SYSTEMS.viveiro);
  S.invest = partes(S.invest, n);
  S.custo.outros = partes(S.custo.outros, n);
  S.custo.insumos = partes(S.custo.insumos, n);
  const itens = S.invest.length + S.custo.outros.length + S.custo.insumos.length;
  console.log(`${itens} itens: ${medir(S)}; VPL ${m.compute(S).vpl.toFixed(2)}`);
}
for (const anos of [10, 20, 50]) {
  const S = m.clone(SYSTEMS.viveiro);
  S.params.horizonte = anos;
  console.log(`horizonte de ${anos} anos: ${medir(S)}`);
}
for (const n of [800, 8000, 80000]) {
  const t = performance.now();
  for (let i = 0; i < n; i++) m.simWith(SYSTEMS.viveiro, 0.05, -0.05, 0.02, 1);
  console.log(`${n} cenários simulados: ${(performance.now() - t).toFixed(0)} ms`);
}
