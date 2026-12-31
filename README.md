# AquaValis

Plataforma web de apoio à avaliação econômico-financeira de projetos aquícolas.

Trabalho de Conclusão de Curso do MBA em Engenharia de Software (USP/Esalq).

- Autor: Leonardo Castilho de Barros
- Orientador: Prof. Dr. Diego Marques de Carvalho

## Como usar

1. Baixe o arquivo `aquavalis.html`.
2. Abra-o em um navegador atualizado. Não é preciso instalar nada.

A plataforma funciona sem internet. Somente a consulta da cotação do dólar ao Banco Central depende de conexão.

## Situação atual

**Versão em validação. Não utilizar para decisões reais de investimento.**

O viveiro escavado reproduz os custos e os indicadores publicados por Castilho-Barros et al. (2020). Os fluxos de caixa dos cinco estudos de referência reproduzem o VPL e a TIR publicados. Os demais sistemas são modelos a calibrar pelo usuário. As pendências estão na aba Issues.

## Versão avaliada no TCC

Os resultados do TCC foram gerados pela versão 1.0.0, de 30/12/2026, identificada pelo commit [`aea3dc22eeacf15ea20504c730ee6bee40f77f42`](https://github.com/Castilho-Barros/aquavalis/tree/aea3dc22eeacf15ea20504c730ee6bee40f77f42). Para obter exatamente esse código e rodar os 53 testes, com Node.js 22 ou mais novo e sem instalar bibliotecas:

```
git clone https://github.com/Castilho-Barros/aquavalis.git
cd aquavalis
git checkout aea3dc22eeacf15ea20504c730ee6bee40f77f42
npm test
```

O que entrou depois, na versão 1.1.0, não muda os valores calculados: cotação do último dia útil em fins de semana e feriados, semente fixa na simulação de risco, roteiros de comparação e de telas, e registro dos prompts.

## Organização do código

| Arquivo | Conteúdo |
|---|---|
| `motor.js` | Núcleo de cálculo: funções puras, sem dependência da interface |
| `modelos.js` | Parâmetros padrão, faixas por espécie e os sete modelos de sistema |
| `aquavalis.jsx` | Interface (React) |
| `testes/motor.test.js` e `testes/casos.js` | 53 testes automáticos do núcleo e valores publicados nos cinco estudos |
| `testes/desempenho-calculo.js` | Tempo do núcleo com volumes crescentes de dados |
| `testes/desempenho-navegador.py` | Tempo de resposta da tela, em computador e em celular simulado |
| `testes/comparar-versoes.js` | Compara 3.694 valores com os da versão anterior à separação do núcleo |
| `testes/percorrer-telas.py` | Percorre as 64 combinações de aba, idioma e moeda |
| `gerar-html.js` | Gera o `aquavalis.html` |
| `aquavalis.html` | Plataforma pronta para uso, gerada a partir dos arquivos acima |
| `PROMPTS.md` | Prompts utilizados com o assistente de inteligência artificial |

Os roteiros usados no mapeamento das planilhas de referência não estão neste repositório.

## Para desenvolver

É preciso ter o Node.js 22 ou mais recente.

```
npm install      # instala as dependências
npm test         # roda os testes do núcleo de cálculo
npm run build    # gera o aquavalis.html
npm run desempenho   # mede o tempo do núcleo de cálculo
npm run comparar     # compara os valores com os da versão anterior
```

Os roteiros em Python precisam do Playwright (`pip install playwright && playwright install chromium`).

## Simulação de risco

A simulação de Monte Carlo sorteia 800 cenários. Em cada um, quatro desvios independentes seguem a distribuição triangular, com moda zero e limites iguais à amplitude definida pelo analista:

| Variável | Amplitude padrão |
|---|---|
| Preço de venda | ± 10% |
| Preço da ração | ± 10% |
| Fator de conversão alimentar | ± 10% |
| Mortalidade | ± 5 pontos percentuais, limitada de 0% a 95% |

A semente do sorteio é 2026, e a mesma semente repete o mesmo histograma. No caso-base do viveiro, o VPL resulta em P5 de US$ -29.476, P50 de US$ 8.011 e P95 de US$ 43.934. O cálculo está em `simularRisco`, no arquivo `motor.js`. A versão 1.0.0, avaliada no TCC, não tinha semente.

## Tecnologias

- React 18.3.1
- Recharts 2.12.7

## Estudos usados como referência

- Castilho-Barros et al. (2014), DOI 10.1007/s10499-014-9792-4
- Castilho-Barros et al. (2018), DOI 10.1007/s10499-018-0277-8
- Castilho-Barros et al. (2020), DOI 10.1016/j.aquaculture.2019.734551
- Silva et al. (2022), DOI 10.1016/j.aquaculture.2022.738031
- Barbieri et al. (2025), DOI 10.1007/s10499-025-02306-z

## Uso de inteligência artificial

O assistente Claude (Anthropic) foi usado como apoio na geração e na refatoração do código, na elaboração de casos de teste e na estruturação, correção e formatação do texto do TCC. O modelo em uso na etapa final, em 31/12/2026, era o Claude Opus 5.6 (`claude-opus-5-6`); o modelo das conversas anteriores não ficou registrado.

Os prompts recuperados estão em [`PROMPTS.md`](PROMPTS.md). A responsabilidade pelo conteúdo é dos autores, conforme declarado no TCC.
