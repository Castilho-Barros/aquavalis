// Núcleo de cálculo do AquaValis: funções puras, sem React, sem tela e sem idioma.
// Recebe as premissas de um cenário e devolve produção, custos, fluxo de caixa e indicadores.
// Custos no padrão Martin/CUSTAGRI (COE → COT → CTP). O cálculo é sempre em US$.

import { CUSTEIO_CFG, ESPECIES_FW } from "./modelos.js";

// ---------- Funções financeiras

export const npv = (r, c) => c.reduce((a, cf, k) => a + cf / Math.pow(1 + r, k), 0);

export function irr(c) {
  let lo = -0.9,
    hi = 5,
    flo = npv(lo, c);
  if (flo * npv(hi, c) > 0) return null;
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2,
      fm = npv(m, c);
    if (Math.abs(fm) < 1e-6) return m;
    if (flo * fm < 0) hi = m;
    else {
      lo = m;
      flo = fm;
    }
  }
  return (lo + hi) / 2;
}

export function mirr(c, rr) {
  const n = c.length - 1;
  let pv = 0,
    fv = 0;
  c.forEach((cf, k) => (cf < 0 ? (pv += cf) : (fv += cf * Math.pow(1 + rr, n - k))));
  return pv === 0 || fv === 0 ? null : Math.pow(fv / -pv, 1 / n) - 1;
}

export function payback(c) {
  let cum = 0;
  for (let k = 0; k < c.length; k++) {
    const p = cum;
    cum += c[k];
    if (cum >= 0 && k > 0) return c[k] === 0 ? null : k - 1 + -p / c[k]; // sem fluxo, não há recuperação
  }
  return null;
}

// Com taxa zero, o fator tende a 1/n.
export const crf = (r, n) => (r === 0 ? 1 / n : (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));

export function debtSchedule(loan, taxa, carencia, prazo, sistema, N) {
  const ds = [];
  let saldo = loan;
  const pmtPrice =
    taxa > 0 && prazo > 0
      ? (loan * (taxa * Math.pow(1 + taxa, prazo))) / (Math.pow(1 + taxa, prazo) - 1)
      : loan / Math.max(1, prazo);
  for (let y = 1; y <= N; y++) {
    let juros = 0,
      amort = 0;
    if (loan > 0 && saldo > 1e-3) {
      juros = saldo * taxa;
      if (y > carencia) {
        amort = sistema === "price" ? pmtPrice - juros : loan / prazo;
        if (amort > saldo) amort = saldo;
        if (amort < 0) amort = 0;
      }
    }
    saldo = Math.max(0, saldo - amort);
    ds.push({ ano: y, juros, amort, servico: juros + amort, saldo });
  }
  return ds;
}

// ---------- Moeda

// Valores em dinheiro ficam guardados na moeda em que foram digitados (obj.moedas[campo]; sem registro = US$).
// Assim, um preço informado em R$ não muda quando a cotação é atualizada. O motor sempre calcula em US$.
export const moedaDe = (o, k) => (o && o.moedas && o.moedas[k]) || "USD";
export const emUSD = (o, k, cx) => {
  const v = (o && +o[k]) || 0;
  return moedaDe(o, k) === "BRL" ? (cx > 0 ? v / cx : 0) : v;
};

// ---------- Ração, investimentos e mão de obra

// Peso da unidade em que o preço da ração é informado. kg = null: o peso é digitado pelo analista (campo kgUn).
export const EMBALAGENS = [
  { id: "kg", kg: 1 },
  { id: "unidade", kg: null },
  ...[5, 10, 15, 20, 25, 30].map((n) => ({ id: "saca" + n, kg: n })),
  { id: "outra", kg: null },
];
export const embalagem = (r) => EMBALAGENS.find((e) => e.id === r.unidade) || EMBALAGENS[0];
export const semPeso = (r) => embalagem(r).kg == null && !(+r.kgUn > 0);
export const kgEmbalagem = (r) => embalagem(r).kg || (+r.kgUn > 0 ? +r.kgUn : 1);
export const precoRacaoKg = (r, cx) => emUSD(r, "preco", cx) / kgEmbalagem(r);
export const precoRacaoMedio = (racoes, fallback, cx) => {
  if (!racoes || !racoes.length) return fallback || 0;
  const somaShare = racoes.reduce((a, r) => a + (r.share || 0), 0);
  if (somaShare <= 0) return fallback || 0;
  return racoes.reduce((a, r) => a + (r.share || 0) * precoRacaoKg(r, cx), 0) / somaShare;
};

export const CLS_CIVIL = ["civil", "armaz"];
export const CLS_EQUIP = ["equip", "eletr", "hidr"];
// Valor total do item = quantidade × valor unitário (× nº de unidades de produção, se "× unid." estiver marcado).
// Itens sem o campo "qtd" valem quantidade 1.
export const invQtd = (i) => (i.qtd == null || i.qtd === "" || isNaN(i.qtd) ? 1 : +i.qtd);
export const invTotal = (i, nUn, cx) => invQtd(i) * emUSD(i, "v", cx) * (i.porUnidade ? nUn || 1 : 1);

// Mão de obra temporária: quantas vezes por ano se repete o total de diárias informado.
export const DIARIAS_POR = [
  { id: "semana", vezes: () => 52 },
  { id: "mes", vezes: () => 12 },
  { id: "ano", vezes: () => 1 },
  { id: "ciclo", vezes: (cu, ciclosAno) => ciclosAno },
  { id: "outro", vezes: (cu) => +cu.moTempVezes || 0 },
];
export const diariasPor = (cu) => DIARIAS_POR.find((d) => d.id === cu.moTempPor) || DIARIAS_POR[2];
// Mão de obra fixa: folha do ano inteiro (12 meses + 13º + 1/3 de férias) ou só os salários de cada ciclo.
export const SALARIOS_ANO = 13.33;
export const fixosPorCiclo = (cu) => cu.moFixosPor === "ciclo";
export const salariosFixosAno = (cu, ciclosAno) =>
  fixosPorCiclo(cu) ? (+cu.moFixosSalariosCiclo || 0) * ciclosAno : SALARIOS_ANO;
// Ciclos por ano: calculados pela duração do ciclo ou informados pelo analista (zoo.ciclosAno).
export const ciclosPossiveis = (z) => 365 / Math.max(1, z.cicloDias || 1);
export const ciclosInformados = (z) => z.ciclosAno != null;
export const ciclosPorAno = (z) => (ciclosInformados(z) ? Math.max(0, +z.ciclosAno || 0) : ciclosPossiveis(z));
// Juros sobre o capital investido: valor médio (50%) de construções e equipamentos e valor integral de
// licenças e projetos. A área fica de fora porque já tem o custo de oportunidade.
export const pesoCapital = (i) => (i.classe === "terra" ? 0 : i.classe === "admin" ? 1 : 0.5);

// ---------- Verificação zootécnica

// Verificação zootécnica: devolve os campos fora da faixa típica da espécie. Não impede o cálculo.
export function verificarZoo(z) {
  const esp = ESPECIES_FW.find((e) => e.id === (z.especie || "tilapia")) || null;
  if (!esp) return { esp: null, desvios: [] };
  const desvios = [];
  const chk = (campo, val, faixa) => {
    if (val != null && !isNaN(val) && (val < faixa[0] || val > faixa[1]))
      desvios.push({ campo, val, lo: faixa[0], hi: faixa[1] });
  };
  chk("fca", z.fca, esp.fca);
  chk("ciclo", z.cicloDias, esp.ciclo);
  chk("peso", z.pesoFinal, esp.peso);
  chk("mortalidade", z.mortalidade, esp.mort);
  return { esp, desvios };
}

// ---------- Cálculo do cenário

export const clone = (o) => JSON.parse(JSON.stringify(o));

export function compute(S) {
  const N = Math.max(2, Math.round(S.params.horizonte));
  const z = S.zoo,
    cu = S.custo,
    cx = S.params.cambio;
  const baseTotal = S.base === "area" ? z.nUnidades * z.areaPorUnidade * 1e4 : z.nUnidades * z.volUnidade;
  const nInicial = baseTotal * z.densidade;
  const biomassaIni = nInicial * z.pesoInicial;
  const sobrev = 1 - z.mortalidade / 100;
  const nFinal = nInicial * sobrev;
  const ciclosAno = ciclosPorAno(z);
  const producao = nFinal * z.pesoFinal * ciclosAno;
  const biomassaFinal = nFinal * z.pesoFinal;
  // O FCA incide sobre o ganho de peso (padrão) ou sobre toda a biomassa final, conforme a escolha do analista.
  const biomassaFca = z.racaoBase === "final" ? biomassaFinal : Math.max(0, biomassaFinal - biomassaIni);
  const racaoKg = biomassaFca * z.fca * ciclosAno;
  const produtividade = producao / (baseTotal || 1);
  const proLab = S.proLabore && S.proLabore.incluir ? emUSD(S.proLabore, "valor", cx) : 0;
  const iv = (i) => invTotal(i, z.nUnidades, cx);
  const investTotal = S.invest.reduce((a, i) => a + iv(i), 0) + proLab;
  const depEquip = S.invest.reduce((a, i) => a + (CLS_EQUIP.includes(i.classe) && i.vida > 0 ? iv(i) / i.vida : 0), 0);
  const depCivil = S.invest.reduce((a, i) => a + (CLS_CIVIL.includes(i.classe) && i.vida > 0 ? iv(i) / i.vida : 0), 0);
  const depAnual = depEquip + depCivil;
  const cAlevinos = nInicial * emUSD(cu, "precoAlevino", cx) * ciclosAno;
  const precoRacaoEf = precoRacaoMedio(cu.racoes, cu.precoRacao, cx);
  const cRacao = racaoKg * precoRacaoEf;
  const cMOfixos = cu.moFixosN * emUSD(cu, "moFixosSalario", cx) * salariosFixosAno(cu, ciclosAno);
  const cMOtemp = cu.moTempN * emUSD(cu, "moTempCusto", cx) * cu.moTempPeriodos * diariasPor(cu).vezes(cu, ciclosAno);
  const cOutros = cu.outros.reduce((a, o) => a + emUSD(o, "v", cx), 0);
  // Insumos adicionais são informados por ciclo; o custo anual acompanha os ciclos do ano.
  const cInsumosCiclo = (cu.insumos || []).reduce((a, o) => a + emUSD(o, "v", cx), 0);
  const cInsumos = cInsumosCiclo * ciclosAno;
  const ra = S.regimeArea || { tipo: "propria" };
  const aluguel = ra.tipo !== "propria" ? emUSD(ra, "aluguel", cx) : 0;
  const coe = cAlevinos + cRacao + cMOfixos + cMOtemp + cOutros + cInsumos + aluguel;
  const encSociais = cMOfixos * (cu.moFixosEncargos || 0);
  const cust = S.custeio || CUSTEIO_CFG;
  const custAtivo = cust.ativo !== false;
  const pctCust = custAtivo ? (cust.pctFin != null ? cust.pctFin : 1) : 0;
  const expAnos = ((S.zoo.cicloDias || 0) + (cust.carenciaDias || 0)) / 365;
  const taxaCicloEf = !custAtivo
    ? 0
    : cust.modo === "anual"
      ? Math.pow(1 + (cust.taxaAA || 0), expAnos) - 1
      : cust.taxaEfetiva != null
        ? cust.taxaEfetiva
        : 0;
  const custeioFin = (coe + (cust.encSociaisInc ? encSociais : 0)) * pctCust;
  const encFinanceiros = custeioFin * taxaCicloEf;
  const cot = coe + encSociais + encFinanceiros + depEquip;
  const ctpCfg = S.ctp || {};
  const remEmpregador = ctpCfg.remEmpregadorInc ? emUSD(ctpCfg, "remEmpregador", cx) : 0;
  const amortizacao = ctpCfg.amortizacaoInc ? investTotal / N : 0;
  const custoOportArea = ra.tipo === "propria" ? emUSD(ra, "custoOport", cx) : 0;
  const jurosCapital = ctpCfg.jurosCapitalInc
    ? (ctpCfg.jurosCapitalTaxa || 0) * (S.invest.reduce((a, i) => a + iv(i) * pesoCapital(i), 0) + proLab)
    : 0;
  const ctp = cot + depCivil + remEmpregador + jurosCapital + amortizacao + custoOportArea;
  const preco = emUSD(S.receita, "precoProduto", cx);
  const rb = producao * preco;
  const loOperacional = rb - cot;
  const resultado = rb - ctp;
  const fluxoBaseId = (S.params && S.params.fluxoBase) === "ctp" ? "ctp" : "cot";
  const fluxoBaseVal = fluxoBaseId === "ctp" ? ctp : cot;
  const fluxoBaseLabel = fluxoBaseId === "ctp" ? "CTP" : "COT";
  const fluxoNet = rb - fluxoBaseVal;
  const ebitda = rb - coe - encSociais;
  const margemEbitda = rb ? (ebitda / rb) * 100 : 0;
  const variableCost = cRacao + cAlevinos + cInsumos;
  const contribVar = rb - variableCost;
  const fixedBase = fluxoBaseVal - variableCost;
  const rampaAtiva = !!(S.params && S.params.rampaAtiva);
  const rampaArr = rampaAtiva && Array.isArray(S.params.rampa) ? S.params.rampa : null;
  const rampaFatorY = (y) => (rampaArr ? (rampaArr[y - 1] != null ? rampaArr[y - 1] : 1) : 1);
  const netY = (y) => contribVar * rampaFatorY(y) - fixedBase;
  const fin = S.fin || {};
  const loan = fin.ativo ? Math.max(0, (fin.pctFin || 0) * investTotal) : 0;
  const ds = debtSchedule(
    loan,
    fin.taxaJuros || 0,
    Math.round(fin.carencia || 0),
    Math.max(1, Math.round(fin.prazo || 1)),
    fin.sistema || "sac",
    N,
  );
  const rows = [{ ano: 0, cf: -investTotal, cum: -investTotal }];
  const rowsEquity = [{ ano: 0, cf: -(investTotal - loan), cum: -(investTotal - loan) }];
  const dscrArr = [];
  let cum = -investTotal,
    cumE = -(investTotal - loan);
  for (let y = 1; y <= N; y++) {
    const nY = netY(y);
    cum += nY;
    rows.push({ ano: y, cf: nY, cum });
    const serv = ds[y - 1] ? ds[y - 1].servico : 0;
    const nE = nY - serv;
    cumE += nE;
    rowsEquity.push({ ano: y, cf: nE, cum: cumE });
    if (serv > 0) dscrArr.push({ ano: y, dscr: nY / serv });
  }
  const cfs = rows.map((r) => r.cf);
  const cfsEquity = rowsEquity.map((r) => r.cf);
  const tma = (S.params.tmaOficial || 0) + (S.params.tmaPremio || 0);
  const varTma = S.params.tmaVariacao || 0;
  const crfN = crf(S.params.taxaReinv, N);
  const vpl = npv(tma, cfs),
    vpla = vpl * crfN;
  const vplTaxaMenor = npv(Math.max(1e-4, tma - varTma), cfs),
    vplaTaxaMenor = vplTaxaMenor * crfN;
  const vplTaxaMaior = npv(tma + varTma, cfs),
    vplaTaxaMaior = vplTaxaMaior * crfN;
  const tir = irr(cfs),
    tirm = mirr(cfs, S.params.taxaReinv),
    pb = payback(cfs);
  const vplEquity = fin.ativo ? npv(tma, cfsEquity) : null;
  const tirEquity = fin.ativo ? irr(cfsEquity) : null;
  const pbEquity = fin.ativo ? payback(cfsEquity) : null;
  const dscrMin = dscrArr.length ? Math.min(...dscrArr.map((d) => d.dscr)) : null;
  const dscrMed = dscrArr.length ? dscrArr.reduce((a, d) => a + d.dscr, 0) / dscrArr.length : null;
  const rbc = (rb * N) / (investTotal + coe * N);
  const custoMedio = producao ? ctp / producao : 0;
  const coePie = [
    { pt: "Ração", en: "Feed", value: cRacao },
    { pt: "Alevinos", en: "Fingerlings", value: cAlevinos },
    { pt: "Mão de obra", en: "Labour", value: cMOfixos + cMOtemp },
    { pt: "Outros diretos", en: "Direct other", value: cOutros + aluguel },
    { pt: "Insumos adicionais", en: "Extra inputs", value: cInsumos },
  ].filter((e) => e.value > 0);
  const cotPie = [
    ...coePie,
    { pt: "Encargos sociais", en: "Social charges", value: encSociais },
    { pt: "Encargos financeiros", en: "Financial charges", value: encFinanceiros },
    { pt: "Deprec. equipamentos", en: "Equip. deprec.", value: depEquip },
  ].filter((e) => e.value > 0);
  const custoPie = [...cotPie, { pt: "Deprec. constr. civil", en: "Civil deprec.", value: depCivil }].filter(
    (e) => e.value > 0,
  );
  if (remEmpregador) custoPie.push({ pt: "Remuneração do empregador", en: "Employer's pay", value: remEmpregador });
  if (jurosCapital)
    custoPie.push({
      pt: "Juros sobre o capital investido",
      en: "Interest on invested capital",
      value: jurosCapital,
    });
  if (amortizacao) custoPie.push({ pt: "Amortização", en: "Amortization", value: amortizacao });
  if (custoOportArea)
    custoPie.push({ pt: "Custo de oportunidade da área", en: "Area opportunity cost", value: custoOportArea });
  const ca = ciclosAno || 1;
  const peC = producao / ca,
    peA = producao;
  const rbC = rb / ca,
    rbA = rb;
  const coeUn = producao ? coe / producao : 0,
    coeC = coe / ca,
    coeA = coe;
  const cotUn = producao ? cot / producao : 0,
    cotC = cot / ca,
    cotA = cot;
  const ctpUn = producao ? ctp / producao : 0,
    ctpC = ctp / ca,
    ctpA = ctp;
  const loUnid = preco - cotUn;
  const loUnidPct = preco ? (loUnid / preco) * 100 : 0;
  const loCiclo = rbC - cotC;
  const loCicloPct = rbC ? (loCiclo / rbC) * 100 : 0;
  const mbNovaLegado = loUnidPct;
  const mbSobre = (c) => (c ? ((rb - c) / c) * 100 : 0);
  const mbCoe = mbSobre(coe);
  const mbCot = mbSobre(cot);
  const mbCtp = mbSobre(ctp);
  const ilNova = rbA ? (loOperacional / rbA) * 100 : 0;
  const pnCoeC = preco ? coeC / preco : 0,
    pnCoeA = preco ? coeA / preco : 0;
  const pnCotC = preco ? cotC / preco : 0,
    pnCotA = preco ? cotA / preco : 0;
  const pnCtpC = preco ? ctpC / preco : 0,
    pnCtpA = preco ? ctpA / preco : 0;
  const pnCiclo = fluxoBaseId === "ctp" ? pnCtpC : pnCotC;
  const pnAno = fluxoBaseId === "ctp" ? pnCtpA : pnCotA;
  const ivpCicloAbs = peC - pnCiclo;
  const ivpCicloRel = peC ? pnCiclo / peC : 0;
  const ivpAnoAbs = peA - pnAno;
  const ind = {
    preco,
    peC,
    peA,
    rbC,
    rbA,
    coeUn,
    coeC,
    coeA,
    cotUn,
    cotC,
    cotA,
    ctpUn,
    ctpC,
    ctpA,
    loUnid,
    loUnidPct,
    loCiclo,
    loCicloPct,
    mbNovaLegado,
    mbCoe,
    mbCot,
    mbCtp,
    ilNova,
    pnCoeC,
    pnCoeA,
    pnCotC,
    pnCotA,
    pnCtpC,
    pnCtpA,
    pnCiclo,
    pnAno,
    ivpCicloAbs,
    ivpCicloRel,
    ivpAnoAbs,
    fluxoBaseId,
    fluxoBaseLabel,
  };
  return {
    N,
    baseTotal,
    nInicial,
    biomassaIni,
    nFinal,
    producao,
    biomassaFinal,
    racaoKg,
    produtividade,
    sobrev,
    ciclosAno,
    proLab,
    investTotal,
    depEquip,
    depCivil,
    depAnual,
    cAlevinos,
    cRacao,
    precoRacaoEf,
    cMOfixos,
    cMOtemp,
    cOutros,
    aluguel,
    coe,
    encSociais,
    encFinanceiros,
    cot,
    custAtivo,
    pctCust,
    taxaCicloEf,
    custeioFin,
    cust,
    remEmpregador,
    jurosCapital,
    amortizacao,
    custoOportArea,
    ctp,
    rb,
    loOperacional,
    resultado,
    fluxoBaseId,
    fluxoBaseVal,
    fluxoBaseLabel,
    fluxoNet,
    ebitda,
    margemEbitda,
    lo: resultado,
    rows,
    cfs,
    tma,
    varTma,
    vpl,
    vpla,
    vplTaxaMenor,
    vplaTaxaMenor,
    vplTaxaMaior,
    vplaTaxaMaior,
    tir,
    tirm,
    pb,
    rbc,
    custoMedio,
    coePie,
    cotPie,
    custoPie,
    cInsumosCiclo,
    cInsumos,
    variableCost,
    contribVar,
    fixedBase,
    rampaAtiva,
    rampaArr,
    rowsEquity,
    cfsEquity,
    ds,
    loan,
    dscrArr,
    dscrMin,
    dscrMed,
    vplEquity,
    tirEquity,
    pbEquity,
    fin,
    preco,
    ind,
  };
}

// ---------- Simulações

export function simWith(S, dPreco, dRacao, dFca, dMortPP) {
  const S2 = JSON.parse(JSON.stringify(S));
  S2.receita.precoProduto = (S.receita.precoProduto || 0) * (1 + dPreco);
  if (S2.custo && Array.isArray(S2.custo.racoes))
    S2.custo.racoes.forEach((r) => {
      r.preco = (r.preco || 0) * (1 + dRacao);
    });
  S2.zoo.fca = (S.zoo.fca || 0) * (1 + dFca);
  S2.zoo.mortalidade = Math.min(95, Math.max(0, (S.zoo.mortalidade || 0) + dMortPP));
  return compute(S2);
}

export const triSample = (min, mode, max, sorteio = Math.random) => {
  if (max <= min) return mode;
  const u = sorteio(),
    f = (mode - min) / (max - min);
  return u < f
    ? min + Math.sqrt(u * (max - min) * (mode - min))
    : max - Math.sqrt((1 - u) * (max - min) * (max - mode));
};

// Gerador de números pseudoaleatórios com semente (mulberry32): a mesma semente repete a mesma sequência.
export const geradorComSemente = (semente) => {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

// Simulação de Monte Carlo. Em cada cenário, sorteiam-se quatro desvios independentes, nesta ordem: preço de venda,
// preço da ração, FCA (proporções) e mortalidade (pontos percentuais). Cada desvio segue a distribuição triangular
// de mínimo −amplitude, moda 0 e máximo +amplitude. Devolve o indicador lido por "ler" em cada cenário.
export const SIMULACAO = { cenarios: 800, semente: 2026 };
export function simularRisco(S, amplitude, ler, { cenarios, semente } = SIMULACAO) {
  const sorteio = geradorComSemente(semente);
  const desvio = (a) => triSample(-a, 0, a, sorteio);
  return Array.from({ length: cenarios }, () => {
    const preco = desvio(amplitude.preco),
      racao = desvio(amplitude.racao),
      fca = desvio(amplitude.fca),
      mortalidade = desvio(amplitude.mortalidade);
    return ler(simWith(S, preco, racao, fca, mortalidade));
  });
}
