/* =====================================================================
   FERRAMENTA OPCIONAL DE VERIFICAÇÃO E CAPTURAS DE TELA
   ---------------------------------------------------------------------
   Não faz parte do site publicado. Serve para a equipe testar o site e
   gerar as evidências de funcionamento (computador, tablet e celular).

   Requisitos: Node.js 18+ e Playwright
     npm install --no-save playwright
     npx playwright install chromium
   Uso (na pasta raiz do projeto):
     node ferramentas/verificar-site.mjs            -> só verificações
     node ferramentas/verificar-site.mjs --capturas -> verificações + capturas em docs/capturas
   ===================================================================== */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PASTA_CAPTURAS = path.join(RAIZ, "docs", "capturas");
const GERAR_CAPTURAS = process.argv.includes("--capturas");

const TIPOS = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };

/* Servidor local simples (somente leitura da pasta do projeto) */
function iniciarServidor() {
  const servidor = http.createServer((req, res) => {
    const caminho = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let arquivo = path.normalize(path.join(RAIZ, caminho === "/" ? "index.html" : caminho));
    if (!arquivo.startsWith(RAIZ) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) {
      res.writeHead(404, { "Content-Type": TIPOS[".html"] });
      return res.end(fs.readFileSync(path.join(RAIZ, "404.html")));
    }
    res.writeHead(200, { "Content-Type": TIPOS[path.extname(arquivo)] || "application/octet-stream" });
    fs.createReadStream(arquivo).pipe(res);
  });
  return new Promise((ok) => servidor.listen(0, "127.0.0.1", () => ok(servidor)));
}

const PAGINAS = [
  ["inicio", "index.html"],
  ["sobre", "sobre.html"],
  ["eventos", "eventos.html"],
  ["evento-detalhe", "evento.html?id=bazar-beneficente-natal"],
  ["evento-cancelado", "evento.html?id=caminhada-inclusao-2026"],
  ["evento-realizado", "evento.html?id=inauguracao-sala-integracao-sensorial"],
  ["campanhas", "campanhas.html"],
  ["campanha-detalhe", "campanha.html?id=natal-solidario-cestas"],
  ["patrocinadores", "patrocinadores.html"],
  ["noticias", "noticias.html"],
  ["noticia-detalhe", "noticia.html?id=reuniao-conselho-baixa-mogiana"],
  ["como-ajudar", "como-ajudar.html"],
  ["contato", "contato.html"],
  ["privacidade", "privacidade.html"],
  ["nao-encontrado", "evento.html?id=nao-existe"]
];

const TELAS = {
  "celular-pequeno": { width: 320, height: 640 },
  celular: { width: 390, height: 844 },
  tablet: { width: 820, height: 1180 },
  computador: { width: 1366, height: 768 }
};

/* Capturas que vão para a documentação */
const CAPTURAS = {
  computador: ["inicio", "sobre", "eventos", "evento-detalhe", "evento-realizado", "campanhas", "campanha-detalhe", "patrocinadores", "noticias", "noticia-detalhe", "como-ajudar", "contato"],
  celular: ["inicio", "eventos", "evento-detalhe", "evento-realizado", "campanhas", "como-ajudar", "contato"],
  tablet: ["inicio"]
};

async function verificarPagina(pagina) {
  return pagina.evaluate(() => {
    const problemas = [];
    const doc = document.documentElement;
    if (doc.scrollWidth > doc.clientWidth + 1) problemas.push(`rolagem horizontal (${doc.scrollWidth}px > ${doc.clientWidth}px)`);
    document.querySelectorAll("img:not([alt])").forEach((img) => problemas.push(`imagem sem alt: ${img.getAttribute("src")}`));
    if (!document.querySelector("h1")) problemas.push("página sem título h1");
    if (document.querySelectorAll("h1").length > 1) problemas.push("mais de um h1");
    const corpo = parseFloat(getComputedStyle(document.body).fontSize);
    if (corpo < 18) problemas.push(`texto principal menor que 18px (${corpo}px)`);
    /* Alvos de toque: botões e links fora de parágrafos devem ter ao menos 44px de altura */
    document.querySelectorAll("a.botao, button, .menu__link, .acesso-rapido__item").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width && r.height && r.height < 44) problemas.push(`alvo de toque pequeno (${Math.round(r.height)}px): ${el.textContent.trim().slice(0, 40)}`);
    });
    return problemas;
  });
}

const servidor = await iniciarServidor();
const base = `http://127.0.0.1:${servidor.address().port}/`;
const navegador = await chromium.launch();
let totalProblemas = 0;
if (GERAR_CAPTURAS) fs.mkdirSync(PASTA_CAPTURAS, { recursive: true });

for (const [tela, tamanho] of Object.entries(TELAS)) {
  /* reducedMotion: desliga a animação de entrada para a captura mostrar tudo */
  const contexto = await navegador.newContext({ viewport: tamanho, reducedMotion: "reduce", deviceScaleFactor: 1 });
  for (const [nome, url] of PAGINAS) {
    const pagina = await contexto.newPage();
    const erros = [];
    pagina.on("pageerror", (e) => erros.push(`erro de JavaScript: ${e.message}`));
    pagina.on("console", (m) => { if (m.type() === "error" && !/maps|google|ERR_/i.test(m.text())) erros.push(`console: ${m.text()}`); });
    await pagina.goto(base + url, { waitUntil: "domcontentloaded" });
    await pagina.waitForTimeout(300);
    const problemas = [...erros, ...(await verificarPagina(pagina))];
    totalProblemas += problemas.length;
    console.log(`${problemas.length ? "✗" : "✓"} [${tela}] ${url}${problemas.length ? "\n    - " + problemas.join("\n    - ") : ""}`);

    if (GERAR_CAPTURAS && (CAPTURAS[tela] || []).includes(nome)) {
      /* rola a página inteira para carregar as imagens com loading="lazy" */
      await pagina.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
        window.scrollTo(0, 0);
      });
      await pagina.waitForTimeout(400);
      await pagina.screenshot({ path: path.join(PASTA_CAPTURAS, `${tela}-${nome}.png`), fullPage: true });
    }
    await pagina.close();
  }
  await contexto.close();
}

/* Evidências extras: menu do celular aberto, texto ampliado e alto contraste */
if (GERAR_CAPTURAS) {
  const ctx = await navegador.newContext({ viewport: TELAS.celular, reducedMotion: "reduce", deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto(base + "index.html", { waitUntil: "domcontentloaded" });
  await p.click(".botao-menu");
  await p.screenshot({ path: path.join(PASTA_CAPTURAS, "celular-menu-aberto.png") });
  await p.click(".botao-menu");
  for (let i = 0; i < 3; i++) await p.click('[data-acao="aumentar"]');
  await p.screenshot({ path: path.join(PASTA_CAPTURAS, "celular-texto-ampliado.png") });
  const amplo = await verificarPagina(p);
  console.log(`${amplo.length ? "✗" : "✓"} [celular] texto ampliado ao máximo-1${amplo.length ? ": " + amplo.join("; ") : ""}`);
  totalProblemas += amplo.length;
  await p.click('[data-acao="normal"]');
  await p.click('[data-acao="contraste"]');
  await p.screenshot({ path: path.join(PASTA_CAPTURAS, "celular-alto-contraste.png") });
  await ctx.close();

  const ctxPc = await navegador.newContext({ viewport: TELAS.computador, reducedMotion: "reduce", deviceScaleFactor: 2 });
  const pc = await ctxPc.newPage();
  await pc.goto(base + "index.html", { waitUntil: "domcontentloaded" });
  await pc.keyboard.press("Tab");
  await pc.screenshot({ path: path.join(PASTA_CAPTURAS, "computador-foco-teclado.png") });
  await ctxPc.close();
}

await navegador.close();
servidor.close();
console.log(totalProblemas ? `\n${totalProblemas} problema(s) encontrado(s).` : "\nNenhum problema encontrado.");
process.exitCode = totalProblemas ? 1 : 0;
