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

## Organização do código

| Arquivo | Conteúdo |
|---|---|
| `motor.js` | Núcleo de cálculo: funções puras, sem dependência da interface |
| `modelos.js` | Parâmetros padrão, faixas por espécie e os sete modelos de sistema |
| `aquavalis.jsx` | Interface (React) |
| `testes/` | Testes automáticos do núcleo |
| `gerar-html.js` | Gera o `aquavalis.html` |
| `aquavalis.html` | Plataforma pronta para uso, gerada a partir dos arquivos acima |

## Para desenvolver

É preciso ter o Node.js 22 ou mais recente.

```
npm install      # instala as dependências
npm test         # roda os testes do núcleo de cálculo
npm run build    # gera o aquavalis.html
npm run desempenho   # mede o tempo do núcleo de cálculo
```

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

O assistente Claude (Anthropic) foi usado como apoio na geração e na refatoração do código, conforme declarado no TCC.
