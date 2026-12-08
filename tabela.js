// Tabela-verdade passo a passo para usar em aula.
// Depende de logica.js (window.Logica). Tudo o que dá para ajustar sem mexer na lógica está aqui em cima.

// ---------- CONFIGURAÇÃO ----------
// Botões de exemplo. f = fórmula principal; x = colunas extras para comparar (opcional).
const EXEMPLOS = [
  { nome: 'e', f: 'p ∧ q' },
  { nome: 'ou', f: 'p ∨ q' },
  { nome: 'ou… ou', f: 'p ⊻ q' },
  { nome: 'se… então', f: 'p → q' },
  { nome: 'se e só se', f: 'p ↔ q' },
  { nome: '3 letras', f: '(p ∨ q) → r' },
  { nome: 'Tautologia', f: 'p ∨ ¬p' },
  { nome: 'Contradição', f: 'p ∧ ¬p' },
  { nome: 'De Morgan (e)', f: '¬(p ∧ q)', x: ['¬p ∨ ¬q'] },
  { nome: 'De Morgan (ou)', f: '¬(p ∨ q)', x: ['¬p ∧ ¬q'] },
  { nome: 'Negação do →', f: '¬(p → q)', x: ['p ∧ ¬q'] },
  { nome: 'Contrapositiva', f: 'p → q', x: ['¬q → ¬p', 'q → p'] },
  { nome: '→ vira ou', f: 'p → q', x: ['¬p ∨ q'] },
];
// Teclas do teclado na tela. "s" = símbolo; texto = o que é inserido.
const TECLAS = ['p', 'q', 'r', 's', '¬', '∧', '∨', '⊻', '→', '↔', '(', ')', '[', ']'];
const FORMULA_INICIAL = '(p ∨ q) → ¬p';
const TAM = { min: 16, max: 64, passo: 4, inicial: 26 }; // tamanho da letra da tabela, em px

// ---------- ESTADO ----------
const L = window.Logica;
const $ = id => document.getElementById(id);
const VF = b => (b ? 'V' : 'F');
const est = {
  formula: '', extras: [],       // textos digitados
  colunas: [],                   // {id, rotulo, no, tipo: 'var'|'parte'|'extra', visivel}
  vars: [], linhas: [],
  vistos: new Set(),             // células reveladas, chave "colId|linha"
  historico: [],                 // cada ação de revelar guarda as chaves, para o "Voltar"
  ultimo: [],                    // células reveladas na última ação (destaque dourado)
  quadro: {},                    // modo quadro: chave -> 'V' | 'F'
  conferido: false,
  marcadas: new Set(),           // linhas destacadas
  modo: 'aula', grao: 'celula', ocultarVars: false,
  fs: TAM.inicial,
  neg: null,                     // negação gerada: {texto, passos}
};

// ---------- MONTAGEM ----------
function montar(formula, extras = est.extras) {
  const arv = L.arvore(formula);                       // lança erro com mensagem amigável
  const extrasArv = extras.map(x => ({ x, arv: L.arvore(x) }));
  const vars = [...new Set([L.variaveis(arv), ...extrasArv.map(e => L.variaveis(e.arv))].flat())].sort();
  if (vars.length > 5) throw new Error('Use no máximo 5 letras diferentes (32 linhas).');
  const antes = new Map(est.colunas.map(c => [c.id, c.visivel]));
  const cols = vars.map(v => ({ id: 'v:' + v, rotulo: v, no: { tipo: 'var', nome: v }, tipo: 'var' }));
  L.partes(arv).forEach(no => cols.push({ id: 'p:' + L.texto(no), rotulo: L.texto(no), no, tipo: 'parte' }));
  extrasArv.forEach(e => {
    // Partes da fórmula de comparação (as que ainda não existem) e, por fim, a própria fórmula.
    L.partes(e.arv).slice(0, -1).forEach(no => cols.push({ id: 'p:' + L.texto(no), rotulo: L.texto(no), no, tipo: 'parte' }));
    cols.push({ id: 'x:' + L.texto(e.arv), rotulo: L.texto(e.arv), no: e.arv, tipo: 'extra' });
  });
  const unicas = []; const ids = new Set();
  cols.forEach(c => { if (!ids.has(c.id)) { ids.add(c.id); c.visivel = antes.has(c.id) ? antes.get(c.id) : true; unicas.push(c); } });
  if (est.neg && L.normalizar(formula) !== L.normalizar(est.formula)) est.neg = null;
  est.formula = formula; est.extras = extras; est.colunas = unicas; est.vars = vars; est.linhas = L.linhas(vars);
  est.final = 'p:' + L.texto(arv);
  zerar();
  $('erro').textContent = '';
  $('leitura').innerHTML = arv.tipo === 'var' ? '' :
    `Leitura com parênteses: <span class="m">${L.texto(arv)}</span> · ${vars.length} letra${vars.length > 1 ? 's' : ''} → 2<sup>${vars.length}</sup> = ${est.linhas.length} linhas`;
  salvarLink();
  desenharColunas(); desenhar();
}
function zerar() { est.vistos.clear(); est.historico = []; est.ultimo = []; est.quadro = {}; est.conferido = false; est.marcadas.clear(); }

const valor = (c, i) => VF(L.avaliar(c.no, est.linhas[i]));
const escondivel = c => c.tipo !== 'var' || est.ocultarVars;
const chave = (c, i) => c.id + '|' + i;
const visiveis = () => est.colunas.filter(c => c.visivel);

// Ordem de revelação: coluna por coluna, de cima para baixo.
function pendentes() {
  const out = [];
  visiveis().filter(escondivel).forEach(c => est.linhas.forEach((_, i) => { if (!est.vistos.has(chave(c, i))) out.push(chave(c, i)); }));
  return out;
}
function revelar(chaves) {
  const novas = chaves.filter(k => !est.vistos.has(k));
  if (!novas.length) return;
  novas.forEach(k => est.vistos.add(k));
  est.historico.push(novas); est.ultimo = novas; desenhar();
}
function proximoPasso() {
  const p = pendentes(); if (!p.length) return;
  if (est.grao === 'celula') return revelar([p[0]]);
  const col = p[0].split('|')[0]; revelar(p.filter(k => k.startsWith(col + '|')));
}
function colunaInteira() { const p = pendentes(); if (!p.length) return; const col = p[0].split('|')[0]; revelar(p.filter(k => k.startsWith(col + '|'))); }
function voltar() {
  const ult = est.historico.pop(); if (!ult) return;
  ult.forEach(k => est.vistos.delete(k)); est.ultimo = est.historico[est.historico.length - 1] || []; desenhar();
}

// ---------- DESENHO ----------
function desenharColunas() {
  $('cols').innerHTML = est.colunas.map((c, i) =>
    `<span class="col ${c.visivel ? '' : 'off'}" data-i="${i}">
      <span class="m">${c.rotulo}</span>
      <button type="button" data-a="ver" title="${c.visivel ? 'Esconder' : 'Mostrar'} coluna">${c.visivel ? '👁' : '◌'}</button>
      <button type="button" data-a="esq" title="Mover para a esquerda" ${i === 0 ? 'disabled' : ''}>◀</button>
      <button type="button" data-a="dir" title="Mover para a direita" ${i === est.colunas.length - 1 ? 'disabled' : ''}>▶</button>
      ${c.tipo === 'extra' ? '<button type="button" data-a="tirar" title="Tirar coluna">✕</button>' : ''}
    </span>`).join('');
  $('cols').querySelectorAll('.col button').forEach(b => b.onclick = () => {
    const i = +b.closest('.col').dataset.i, c = est.colunas[i];
    if (b.dataset.a === 'ver') c.visivel = !c.visivel;
    if (b.dataset.a === 'esq' && i > 0) [est.colunas[i - 1], est.colunas[i]] = [est.colunas[i], est.colunas[i - 1]];
    if (b.dataset.a === 'dir' && i < est.colunas.length - 1) [est.colunas[i + 1], est.colunas[i]] = [est.colunas[i], est.colunas[i + 1]];
    if (b.dataset.a === 'tirar') { est.extras = est.extras.filter(x => 'x:' + L.texto(L.arvore(x)) !== c.id); return montar(est.formula, est.extras); }
    desenharColunas(); desenhar();
  });
}

function celula(c, i) {
  const k = chave(c, i), v = valor(c, i);
  if (!escondivel(c)) return `<td class="var ${v}">${v}</td>`;
  if (est.modo === 'quadro') {
    const q = est.quadro[k];
    const conf = est.conferido && q ? (q === v ? ' ok' : ' no') : '';
    return `<td data-k="${k}" class="${q ? q : 'vazia'}${conf}">${q || ''}</td>`;
  }
  const aberta = est.vistos.has(k);
  return `<td data-k="${k}" class="${aberta ? v : 'oculta'}${est.ultimo.includes(k) ? ' atual' : ''}">${aberta ? v : ''}</td>`;
}

function desenhar() {
  const cols = visiveis();
  const head = '<tr><th class="num"></th>' + cols.map(c =>
    `<th class="${c.tipo === 'var' ? 'var' : ''} ${c.id === est.final ? 'final' : ''}" data-c="${c.id}" title="Clique para revelar a coluna">${c.rotulo}</th>`).join('') + '</tr>';
  const body = est.linhas.map((_, i) => `<tr class="${est.marcadas.has(i) ? 'marcada' : ''}"><td class="num" data-r="${i}" title="Destacar linha">${i + 1}</td>` +
    cols.map(c => celula(c, i)).join('') + '</tr>').join('');
  $('tab').innerHTML = `<thead>${head}</thead><tbody>${body}</tbody>`;
  document.documentElement.style.setProperty('--fs', est.fs + 'px');
  $('conferir').hidden = est.modo !== 'quadro';
  desenharInfo();
}

function completa(c) { return est.modo === 'aula' && (!escondivel(c) || est.linhas.every((_, i) => est.vistos.has(chave(c, i)))); }
function desenharInfo() {
  const cards = [];
  const n = est.vars.length;
  cards.push(`<div class="card"><b>Linhas</b>${n} letra${n > 1 ? 's' : ''} (${est.vars.join(', ')}) → 2<sup>${n}</sup> = ${est.linhas.length} linhas</div>`);
  const fin = est.colunas.find(c => c.id === est.final);
  if (fin && fin.tipo !== 'var') {
    let txt = 'Revele a última coluna para ver.';
    if (completa(fin) || est.modo === 'quadro' && est.conferido) {
      const vs = est.linhas.map((_, i) => valor(fin, i));
      txt = vs.every(v => v === 'V') ? 'Tautologia: verdadeira em todas as linhas.' : vs.every(v => v === 'F') ? 'Contradição: falsa em todas as linhas.'
        : `Contingência: V em ${vs.filter(v => v === 'V').length} e F em ${vs.filter(v => v === 'F').length} linha(s).`;
    }
    cards.push(`<div class="card gold"><b>Classificação de <span class="m" style="text-transform:none;letter-spacing:0">${fin.rotulo}</span></b>${txt}</div>`);
  }
  // Comparações entre colunas compostas já reveladas.
  const comp = visiveis().filter(c => c.tipo !== 'var' && completa(c));
  const rel = [];
  for (let a = 0; a < comp.length; a++) for (let b = a + 1; b < comp.length; b++) {
    const va = est.linhas.map((_, i) => valor(comp[a], i)).join(''), vb = est.linhas.map((_, i) => valor(comp[b], i)).join('');
    const op = [...va].map(x => (x === 'V' ? 'F' : 'V')).join('');
    if (va === vb) rel.push(`<span class="m">${comp[a].rotulo}</span> ≡ <span class="m">${comp[b].rotulo}</span> (equivalentes)`);
    else if (op === vb) rel.push(`<span class="m">${comp[b].rotulo}</span> é a negação de <span class="m">${comp[a].rotulo}</span>`);
  }
  if (est.extras.length || rel.length) cards.push(`<div class="card purple"><b>Comparação</b>${rel.length ? rel.join('<br>') : 'Revele as colunas para comparar.'}</div>`);
  if (est.neg) {
    const lis = est.neg.passos.map((s, i) => `<li><span class="m">${L.texto(s.no)}</span><br><small>${s.regra}</small></li>`).join('');
    cards.push(`<div class="card red largo"><b>Negação passo a passo</b><ol class="passos">${lis}</ol><button type="button" id="usarNeg" style="margin-top:6px">Usar a negação como fórmula principal</button></div>`);
  }
  if (est.modo === 'quadro') {
    const alvo = visiveis().filter(escondivel), total = alvo.length * est.linhas.length;
    const feitas = Object.keys(est.quadro).filter(k => alvo.some(c => k.startsWith(c.id + '|'))).length;
    let txt = `${feitas} de ${total} células preenchidas.`;
    if (est.conferido) {
      const certas = alvo.flatMap(c => est.linhas.map((_, i) => est.quadro[chave(c, i)] === valor(c, i))).filter(Boolean).length;
      txt += ` ${certas} certa${certas === 1 ? '' : 's'}.`;
    }
    cards.push(`<div class="card green"><b>Quadro</b>${txt}</div>`);
  }
  $('info').innerHTML = cards.join('');
  if ($('usarNeg')) $('usarNeg').onclick = () => { const f = est.neg.texto; est.neg = null; $('formula').value = f; est.colunas = []; tentar(() => montar(f, [])); };
}

// ---------- LINK ----------
function salvarLink() {
  const h = '#f=' + encodeURIComponent(est.formula) + (est.extras.length ? '&x=' + est.extras.map(encodeURIComponent).join(';') : '') + (est.neg ? '&n=1' : '');
  try { history.replaceState(null, '', h); } catch (e) {}
}
function lerLink() {
  const p = new URLSearchParams(location.hash.slice(1));
  return { f: p.get('f'), x: p.get('x') ? p.get('x').split(';').map(decodeURIComponent).filter(Boolean) : [], n: p.get('n') === '1' };
}

// ---------- EVENTOS ----------
function tentar(fn) { try { fn(); } catch (e) { $('erro').textContent = e.message; } }
// Fórmula nova começa sem as colunas de comparação da anterior.
$('montar').onclick = () => tentar(() => { const f = $('formula').value; montar(f, L.normalizar(f) === L.normalizar(est.formula) ? est.extras : []); });
$('formula').addEventListener('keydown', e => { if (e.key === 'Enter') $('montar').click(); });
function gerarNegacao() {
  const f = $('formula').value;
  if (L.normalizar(f) !== L.normalizar(est.formula)) montar(f, []);
  const n = L.negacao(L.arvore(est.formula)), t = L.texto(n.no);
  est.neg = { texto: t, passos: n.passos };
  const ja = est.extras.some(x => L.texto(L.arvore(x)) === t) || L.texto(L.arvore(est.formula)) === t;
  montar(est.formula, ja ? est.extras : [...est.extras, t]);
}
$('negar').onclick = () => tentar(gerarNegacao);
$('addExtra').onclick = () => tentar(() => {
  const x = $('extra').value.trim(); if (!x) return;
  L.arvore(x); montar(est.formula, [...est.extras, x]); $('extra').value = '';
});
$('extra').addEventListener('keydown', e => { if (e.key === 'Enter') $('addExtra').click(); });

$('teclado').innerHTML = TECLAS.map(t => `<button type="button" class="s" data-t="${t}">${t}</button>`).join('') +
  '<button type="button" data-t="⌫" title="Apagar">⌫</button><button type="button" data-t="limpar">Limpar</button>';
$('teclado').querySelectorAll('button').forEach(b => b.onclick = () => {
  const inp = $('formula'), t = b.dataset.t, s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? s;
  if (t === 'limpar') inp.value = '';
  else if (t === '⌫') { const a = s === e ? Math.max(0, s - 1) : s; inp.value = inp.value.slice(0, a) + inp.value.slice(e); inp.setSelectionRange(a, a); }
  else { const ins = /[∧∨⊻→↔]/.test(t) ? ` ${t} ` : t; inp.value = inp.value.slice(0, s) + ins + inp.value.slice(e); inp.setSelectionRange(s + ins.length, s + ins.length); }
  inp.focus();
});
$('exemplos').innerHTML = EXEMPLOS.map((x, i) => `<button type="button" class="chip" data-i="${i}">${x.nome}</button>`).join('');
$('exemplos').querySelectorAll('button').forEach(b => b.onclick = () => {
  const x = EXEMPLOS[+b.dataset.i]; $('formula').value = x.f; est.colunas = []; tentar(() => montar(x.f, x.x || []));
});

$('passo').onclick = proximoPasso;
$('voltar').onclick = voltar;
$('revCol').onclick = colunaInteira;
$('tudo').onclick = () => revelar(pendentes());
$('esconder').onclick = () => { zerar(); desenhar(); };
document.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
  est.grao = b.dataset.g; document.querySelectorAll('[data-g]').forEach(x => x.setAttribute('aria-pressed', x === b));
});
document.querySelectorAll('[data-modo]').forEach(b => b.onclick = () => {
  est.modo = b.dataset.modo; document.querySelectorAll('[data-modo]').forEach(x => x.setAttribute('aria-pressed', x === b));
  est.conferido = false; desenhar();
});
$('conferir').onclick = () => { est.conferido = true; desenhar(); };
$('ocultarVars').onchange = e => { est.ocultarVars = e.target.checked; zerar(); desenhar(); };
const guardarFs = () => { try { localStorage.setItem('tv-fs', est.fs); } catch (e) {} };
$('menor').onclick = () => { est.fs = Math.max(TAM.min, est.fs - TAM.passo); guardarFs(); desenhar(); };
$('maior').onclick = () => { est.fs = Math.min(TAM.max, est.fs + TAM.passo); guardarFs(); desenhar(); };
function projetor(liga = !document.body.classList.contains('projetor')) {
  document.body.classList.toggle('projetor', liga);
  try { if (liga && !document.fullscreenElement) document.documentElement.requestFullscreen(); if (!liga && document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
}
$('projetor').onclick = () => projetor();
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) document.body.classList.remove('projetor'); });
$('link').onclick = async () => {
  const b = $('link');
  try { await navigator.clipboard.writeText(location.href); b.textContent = 'Link copiado!'; }
  catch (e) { b.textContent = 'Copie da barra de endereço'; }
  setTimeout(() => (b.textContent = 'Copiar link'), 2000);
};

// Cliques na tabela: célula, cabeçalho e número da linha.
$('tab').addEventListener('click', e => {
  const td = e.target.closest('td'), th = e.target.closest('th');
  if (td && td.dataset.r !== undefined) { const r = +td.dataset.r; est.marcadas.has(r) ? est.marcadas.delete(r) : est.marcadas.add(r); return desenhar(); }
  if (td && td.dataset.k) {
    const k = td.dataset.k;
    if (est.modo === 'quadro') { const q = est.quadro[k]; if (!q) est.quadro[k] = 'V'; else if (q === 'V') est.quadro[k] = 'F'; else delete est.quadro[k]; est.conferido = false; return desenhar(); }
    if (est.vistos.has(k)) { est.vistos.delete(k); est.ultimo = []; return desenhar(); }
    return revelar([k]);
  }
  if (th && th.dataset.c && est.modo === 'aula') {
    const c = est.colunas.find(x => x.id === th.dataset.c); if (!c || !escondivel(c)) return;
    revelar(est.linhas.map((_, i) => chave(c, i)));
  }
});

// Teclado: espaço/→ avança, ←/Backspace volta, P projetor.
document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea')) return;
  if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); proximoPasso(); }
  else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') { e.preventDefault(); voltar(); }
  else if (e.key === 'p' || e.key === 'P') projetor();
});

// Link colado com a página já aberta também atualiza a tabela.
window.addEventListener('hashchange', () => {
  const l = lerLink(); if (!l.f || (l.f === est.formula && l.x.join(';') === est.extras.join(';') && l.n === !!est.neg)) return;
  $('formula').value = l.f; est.colunas = []; est.neg = null; tentar(() => { montar(l.f, l.x); if (l.n) gerarNegacao(); });
});

// ---------- INÍCIO ----------
try { const f = +localStorage.getItem('tv-fs'); if (f >= TAM.min && f <= TAM.max) est.fs = f; } catch (e) {}
(() => {
  const l = lerLink(), f = l.f || FORMULA_INICIAL;
  $('formula').value = f;
  tentar(() => { montar(f, l.x); if (l.n) gerarNegacao(); });
})();
