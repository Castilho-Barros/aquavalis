"""Abre as 64 combinações de aba (8), idioma (4) e moeda (2) do aquavalis.html e o relatório de cada idioma.
Falha se houver erro de execução ou valor inválido na tela.
Precisa do Playwright: pip install playwright && playwright install chromium
Rodar com: python3 testes/percorrer-telas.py"""
import pathlib
from playwright.sync_api import sync_playwright

PAGINA = (pathlib.Path(__file__).resolve().parent.parent / "aquavalis.html").as_uri()
with sync_playwright() as p:
    nav = p.chromium.launch()
    pg = nav.new_page(viewport={"width": 1366, "height": 900})
    erros, telas = [], 0
    pg.on("pageerror", lambda e: erros.append(str(e)))
    pg.goto(PAGINA); pg.wait_for_selector("text=AquaValis")
    for idioma in ("pt-BR", "en-GB", "en-US", "de"):
        pg.locator("select.hsel").select_option(idioma)
        abas = pg.locator('div[style*="padding: 10px 22px"] > button.btn')
        assert abas.count() == 8, f"{abas.count()} abas em {idioma}"
        for moeda in ("US$", "R$"):
            pg.click(f'button.btn:text-is("{moeda}")')
            for i in range(8):
                abas.nth(i).click(); pg.wait_for_timeout(80)
                texto = pg.inner_text("body")
                assert "NaN" not in texto and "undefined" not in texto, (idioma, moeda, i)
                telas += 1
        pg.locator('button.btn[style*="rgb(185, 131, 46)"]').first.click(); pg.wait_for_timeout(300)
        assert "NaN" not in pg.inner_text(".report-area"), f"relatório em {idioma}"
        pg.locator(".report-area button.btn").last.click()
    nav.close()
print(f"{telas} telas percorridas; erros: {erros or 'nenhum'}")
raise SystemExit(1 if erros else 0)
