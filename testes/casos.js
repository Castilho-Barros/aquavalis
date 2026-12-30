// Valores publicados nos cinco estudos usados como referência.
// Fluxo: investimento no ano 0; ano 1; anos 2 a 9; ano 10. "paybackAno1" indica os estudos cujas planilhas
// contam o ano do investimento como ano 1 (o valor publicado fica exatamente 1 ano acima).
export const ESTUDOS = [
  {
    nome: "Castilho-Barros et al. (2014)",
    invest: 16387.3,
    ano1: 2869.07,
    meio: 2869.07,
    ano10: 2869.07,
    taxa: 0.1,
    vpl: 1241.88,
    tir: 11.74,
    payback: 5.71,
  },
  {
    nome: "Castilho-Barros et al. (2018)",
    invest: 474339.73,
    ano1: 47231.18,
    meio: 79930.2,
    ano10: 41174.47,
    taxa: 0.1,
    vpl: -27871.66,
    tir: 8.63,
    payback: 7.34,
    paybackAno1: true,
  },
  {
    nome: "Castilho-Barros et al. (2020), 5 ha",
    invest: 25387.44,
    ano1: 10812.28,
    meio: 10812.28,
    ano10: 10812.28,
    taxa: 0.1,
    vpl: 41049.31,
    tir: 41.24,
    payback: 2.35,
  },
  {
    nome: "Silva et al. (2022)",
    invest: 31718.56,
    ano1: 9797.57,
    meio: 9797.57,
    ano10: 9797.57,
    taxa: 0.06,
    vpl: 40392.42,
    tir: 28.34,
    payback: 4.24,
    paybackAno1: true,
  },
  {
    nome: "Barbieri et al. (2025)",
    invest: 40009.91,
    ano1: 4170.79,
    meio: 5692.54,
    ano10: 5044.37,
    taxa: 0.12,
    vpl: -9413.15,
    tir: 6.05,
    payback: 8.3,
    paybackAno1: true,
  },
];
export const fluxo = (e) => [-e.invest, e.ano1, ...Array(8).fill(e.meio), e.ano10];

// Castilho-Barros et al. (2020), 3 ha, peixes de 700 g: Tabelas 2, 3 e 5 (US$).
export const VIVEIRO_2020 = {
  investTotal: 20302.18,
  depCivil: 777.14,
  depEquip: 1399.31,
  jurosCapital: 853.15,
  cMOfixos: 5600,
  cMOtemp: 85.71,
  cAlevinos: 3085.71,
  cRacao: 36720,
  encSociais: 2240,
  coe: 51786.29,
  cot: 58667.18,
  ctp: 63097.47,
  rb: 67680,
  resultado: 4582.53,
  vpl: 7855.48,
  vpla: 1278.44,
  pb: 4.43,
};

// Mesmo artigo, Tabela 5: de 1 a 5 ha. null = não publicado (N/C).
export const HECTARES_2020 = {
  1: { ctp: 24207.21, resultado: -1647.21, tir: null, vpl: -25338.34 },
  2: { ctp: 43652.34, resultado: 1467.66, tir: null, vpl: -8741.43 },
  3: { ctp: 63097.47, resultado: 4582.53, tir: 18.4, vpl: 7855.48 },
  4: { ctp: 82542.6, resultado: 7697.4, tir: 31.52, vpl: 24452.4 },
  5: { ctp: 101987.72, resultado: 10812.28, tir: 41.24, vpl: 41049.31 },
};
