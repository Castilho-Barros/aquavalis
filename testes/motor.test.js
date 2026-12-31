// Testes automáticos do núcleo de cálculo. Rodar com: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as m from "../motor.js";
import { SYSTEMS, SYSTEM_LIST } from "../modelos.js";
import { ESTUDOS, fluxo, VIVEIRO_2020, HECTARES_2020 } from "./casos.js";

const perto = (a, b, tol, nome = "valor") =>
  assert.ok(a != null && Math.abs(a - b) <= tol, `${nome}: calculado ${a}, esperado ${b}, tolerância ${tol}`);
const viveiro = () => m.clone(SYSTEMS.viveiro);
const tamanho = (ha) => {
  const S = viveiro();
  const r = ha / 3;
  S.zoo.nUnidades = ha;
  S.custo.moFixosN = ha;
  S.invest.find((i) => /Aeradores/.test(i.nome)).qtd = 8 * r;
  const projeto = S.invest.find((i) => /Projeto/.test(i.nome));
  projeto.v = 0;
  projeto.v = 0.03 * m.compute(S).investTotal;
  S.custo.outros[0].v *= r;
  S.custo.insumos.slice(0, 3).forEach((i) => (i.v *= r));
  return m.compute(S);
};

// ---------- Separação do núcleo

test("o núcleo não depende da interface", () => {
  for (const arquivo of ["motor.js", "modelos.js"]) {
    const codigo = readFileSync(new URL("../" + arquivo, import.meta.url), "utf8");
    for (const proibido of [/from "react/, /from "recharts/, /\bdocument\./, /\bwindow\./, /\btr\(/, /\bfetch\(/])
      assert.doesNotMatch(codigo, proibido, arquivo);
  }
});

// ---------- Funções financeiras

test("VPL, TIR e payback de um fluxo com resposta conhecida", () => {
  perto(m.npv(0.1, [-100, 110]), 0, 1e-9, "VPL");
  perto(m.irr([-100, 110]), 0.1, 1e-8, "TIR");
  assert.equal(m.payback([-100, 50, 50]), 2);
  perto(m.payback([-100, 40, 40, 40]), 2.5, 1e-9, "payback");
});
test("TIR modificada de um fluxo com resposta conhecida", () => perto(m.mirr([-100, 0, 121], 0.05), 0.1, 1e-9, "TIRm"));
test("fator de recuperação do capital", () => perto(m.crf(0.1, 10), 0.16274539, 1e-8, "FRC"));
test("financiamento SAC e Price quitam a dívida no prazo", () => {
  for (const sistema of ["sac", "price"]) {
    const d = m.debtSchedule(1000, 0.1, 0, 5, sistema, 10);
    perto(
      d.reduce((a, p) => a + p.amort, 0),
      1000,
      1e-6,
      sistema,
    );
    perto(d[9].saldo, 0, 1e-9, "saldo final");
  }
});

// ---------- Casos de fronteira

test("fluxo que nunca se recupera não tem payback", () => assert.equal(m.payback([-100, 10, 10]), null));
test("fluxos nulos não têm payback (antes, resultava em valor inválido)", () =>
  assert.equal(m.payback([0, 0, 0]), null));
test("fluxo sem troca de sinal não tem TIR", () => {
  assert.equal(m.irr([-100, -10, -10]), null);
  assert.equal(m.irr([100, 10, 10]), null);
});
test("TIR acima do limite de busca (500%) não é calculada", () => assert.equal(m.irr([-1, 100]), null));
test("TIR negativa é calculada pelo núcleo; a tela mostra N/C", () => perto(m.irr([-100, 50]), -0.5, 1e-6, "TIR"));
test("com taxa zero, o VPL é a soma do fluxo e o VPL anualizado é finito", () => {
  perto(m.npv(0, [-100, 60, 60]), 20, 1e-9, "VPL");
  perto(m.crf(0, 10), 0.1, 1e-12, "FRC");
  const S = viveiro();
  S.params.taxaReinv = 0;
  const M = m.compute(S);
  perto(M.vpla, M.vpl / 10, 1e-6, "VPLa");
});
test("cenário sem produção não gera valores inválidos", () => {
  const S = viveiro();
  S.zoo.nUnidades = 0;
  const M = m.compute(S);
  for (const k of ["producao", "rb", "coe", "cot", "ctp", "vpl", "custoMedio"]) assert.ok(Number.isFinite(M[k]), k);
});

// ---------- Regras de entrada

test("valor em reais é convertido uma única vez pela cotação", () => {
  assert.equal(m.emUSD({ v: 350, moedas: { v: "BRL" } }, "v", 3.5), 100);
  assert.equal(m.emUSD({ v: 350 }, "v", 3.5), 350);
});
test("o mesmo cenário em dólar ou em reais dá o mesmo resultado", () => {
  const S = viveiro();
  const cx = S.params.cambio;
  const p = m.emUSD(S.receita, "precoProduto", cx);
  S.receita.precoProduto = p * cx;
  S.receita.moedas = { precoProduto: "BRL" };
  perto(m.compute(S).vpl, m.compute(viveiro()).vpl, 1e-6, "VPL");
});
test("preço da ração por saca equivale ao preço por kg", () =>
  perto(
    m.precoRacaoKg({ preco: 25, unidade: "saca25" }, 3.5),
    m.precoRacaoKg({ preco: 1, unidade: "kg" }, 3.5),
    1e-12,
  ));
test("quantidade multiplica o valor do item de investimento", () => {
  assert.equal(m.invTotal({ v: 10, qtd: 3 }, 1, 3.5), 30);
  assert.equal(m.invTotal({ v: 10, qtd: 3, porUnidade: true }, 4, 3.5), 120);
  assert.equal(m.invTotal({ v: 10 }, 1, 3.5), 10);
});
test("a verificação zootécnica aponta somente o que sai da faixa da espécie", () => {
  const z = { especie: "tilapia", fca: 1.5, cicloDias: 200, pesoFinal: 0.8, mortalidade: 10 };
  assert.deepEqual(m.verificarZoo(z).desvios, []);
  assert.deepEqual(
    m.verificarZoo({ ...z, fca: 3 }).desvios.map((d) => d.campo),
    ["fca"],
  );
});

// ---------- Validação com os cinco estudos publicados

for (const e of ESTUDOS) {
  const c = fluxo(e);
  test(`${e.nome}: VPL`, () => {
    // arredondamento do VPL e do investimento (0,005 cada) e dos fluxos anuais (0,005 × fator de anuidade)
    const fatorAnuidade = (1 - Math.pow(1 + e.taxa, -10)) / e.taxa;
    perto(m.npv(e.taxa, c), e.vpl, 0.01 + 0.005 * fatorAnuidade, "VPL");
  });
  test(`${e.nome}: TIR`, () => perto(m.irr(c) * 100, e.tir, 0.0051, "TIR"));
  test(`${e.nome}: payback`, () => perto(m.payback(c) + (e.paybackAno1 ? 1 : 0), e.payback, 0.0051, "payback"));
  test(`${e.nome}: decisão de aceitar ou rejeitar`, () => {
    assert.equal(m.npv(e.taxa, c) >= 0, e.vpl >= 0);
    assert.equal(m.irr(c) >= e.taxa, e.tir / 100 >= e.taxa);
  });
}

test("viveiro escavado, 3 ha: custos e indicadores do artigo de 2020", () => {
  const M = m.compute(viveiro());
  for (const [k, v] of Object.entries(VIVEIRO_2020)) perto(M[k], v, 0.0051, k);
  perto(M.tir * 100, 18.4, 0.0051, "TIR");
  perto(M.tirm * 100, 13.66, 0.0051, "TIRm");
});
for (const [ha, a] of Object.entries(HECTARES_2020))
  test(`viveiro escavado, ${ha} ha: Tabela 5 do artigo de 2020`, () => {
    const M = tamanho(+ha);
    for (const k of ["ctp", "resultado", "vpl"]) perto(M[k], a[k], 0.011, k);
    if (a.tir == null) assert.ok(M.tir == null || M.tir < 0);
    else perto(M.tir * 100, a.tir, 0.0051, "TIR");
  });

// ---------- Propriedades que valem para os sete modelos

for (const s of SYSTEM_LIST)
  test(`${s.id}: relações entre custos, resultado e indicadores`, () => {
    const M = m.compute(m.clone(s));
    assert.ok(M.coe <= M.cot && M.cot <= M.ctp, "COE ≤ COT ≤ CTP");
    perto(M.loOperacional, M.rb - M.cot, 1e-9, "resultado sobre o COT");
    perto(M.resultado, M.rb - M.ctp, 1e-9, "resultado sobre o CTP");
    perto(
      M.custoPie.reduce((a, i) => a + i.value, 0),
      M.ctp,
      1e-6 * M.ctp,
      "soma da composição do CTP",
    );
    if (M.tir != null) perto(m.npv(M.tir, M.cfs), 0, 1e-6 * M.investTotal, "VPL na TIR");
    assert.equal(M.vpl >= 0, M.tir != null && M.tir >= M.tma, "VPL e TIR levam à mesma decisão");
    assert.deepEqual(m.compute(m.clone(s)), M, "mesmas premissas, mesmo resultado");
  });

test("calcular não altera as premissas recebidas", () => {
  for (const s of SYSTEM_LIST) {
    const antes = JSON.stringify(s);
    m.compute(s);
    m.simWith(s, 0.1, 0.1, 0.1, 5);
    assert.equal(JSON.stringify(s), antes, s.id);
  }
});
test("preço maior aumenta o VPL; ração mais cara reduz", () => {
  const S = viveiro();
  const base = m.compute(S).vpl;
  assert.ok(m.simWith(S, 0.1, 0, 0, 0).vpl > base);
  assert.ok(m.simWith(S, 0, 0.1, 0, 0).vpl < base);
});
test("sorteio triangular fica entre o mínimo e o máximo e se repete com a mesma semente", () => {
  const amplitude = { preco: 0.1, racao: 0.1, fca: 0.1, mortalidade: 5 };
  const rodar = (semente) => m.simularRisco(viveiro(), amplitude, (M) => M.vpl, { cenarios: 50, semente });
  assert.deepEqual(rodar(2026), rodar(2026));
  assert.notDeepEqual(rodar(2026), rodar(2027));
  for (let u = 0; u < 1; u += 0.01) {
    const x = m.triSample(-0.1, 0, 0.1, () => u);
    assert.ok(x >= -0.1 && x <= 0.1);
  }
  perto(
    m.triSample(-0.1, 0, 0.1, () => 0.5),
    0,
    1e-12,
    "moda",
  );
});
