"""Tempo de resposta do aquavalis.html no Chromium, em computador e em celular simulado (processador 6x mais lento).
Precisa do Playwright: pip install playwright && playwright install chromium
Rodar com: python3 testes/desempenho-navegador.py"""
import pathlib, statistics
from playwright.sync_api import sync_playwright

PAGINA = (pathlib.Path(__file__).resolve().parent.parent / "aquavalis.html").as_uri()
PERFIS = {"computador": (1366, 768, 1), "celular simulado": (390, 844, 6)}
N = 30  # repetições
ABAS = 'div[style*="padding: 10px 22px"] > button.btn'
# da ação até o fim do desenho do quadro seguinte
QUADRO = "await new Promise(r=>requestAnimationFrame(()=>{const m=new MessageChannel();m.port1.onmessage=()=>r();m.port2.postMessage(0)}));"
EDITAR = "async([i,v])=>{const e=document.querySelectorAll('input[type=number]')[i];const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;const t=performance.now();s.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}));" + QUADRO + "return performance.now()-t}"
CLICAR = "async([s,i])=>{const e=[...document.querySelectorAll(s)].filter(b=>i>=0||/simula/i.test(b.innerText))[Math.max(i,0)];const t=performance.now();e.click();" + QUADRO + "return performance.now()-t}"


def p95(v):
    v = sorted(v); k = (len(v) - 1) * 0.95; i = int(k)
    return v[i] + (v[min(i + 1, len(v) - 1)] - v[i]) * (k - i)


with sync_playwright() as p:
    nav = p.chromium.launch()
    print("Chromium", nav.version)
    for nome, (larg, alt, freio) in PERFIS.items():
        ctx = nav.new_context(viewport={"width": larg, "height": alt})
        t = {"primeira exibição": [], "recálculo após editar um campo": [], "troca de aba": [], "Monte Carlo (800 cenários)": []}
        for r in range(N):
            pg = ctx.new_page()
            ctx.new_cdp_session(pg).send("Emulation.setCPUThrottlingRate", {"rate": freio})
            pg.goto(PAGINA); pg.wait_for_selector("text=AquaValis")
            t["primeira exibição"].append(pg.evaluate("performance.getEntriesByName('first-contentful-paint')[0].startTime"))
            if r < N - 1: pg.close()
        abas = pg.locator(ABAS)
        for aba, campo in ((1, 0), (2, 1), (3, 0), (4, 0)):  # Zootécnico, Investimentos, Custos e Receita
            abas.nth(aba).click(); pg.wait_for_timeout(300)
            c = pg.locator("input[type=number]").nth(campo); base = c.input_value() or "1"
            for r in range(N):
                t["recálculo após editar um campo"].append(pg.evaluate(EDITAR, [campo, str(round(float(base) * (1.01 + r % 5 / 100), 4))]))
            c.fill(base)
        for r in range(N):
            t["troca de aba"].append(pg.evaluate(CLICAR, [ABAS, 5 if r % 2 else 3]))
        abas.nth(5).click(); pg.wait_for_timeout(800)
        for r in range(N):
            t["Monte Carlo (800 cenários)"].append(pg.evaluate(CLICAR, ["button", -1])); pg.wait_for_timeout(30)
        for k, v in t.items():
            print(f"{nome}: {k}: n={len(v)}, mediana {statistics.median(v):.0f} ms, percentil 95 {p95(v):.0f} ms")
    nav.close()
