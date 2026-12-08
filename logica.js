// Lógica proposicional usada pelo site e pela ferramenta de tabela-verdade.
//
// Símbolos aceitos (também pelo teclado):
//   negação  ¬  ~  !        e  ∧  ^  &        ou  ∨  |        ou… ou  ⊻  ⊕
//   se… então  →  ->  =>    se e somente se  ↔  <->  <=>     agrupamento  ( )  [ ]  { }
// Letras de a a z são proposições (maiúsculas viram minúsculas).
//
// Precedência, como na Aula 1:
//   1º ¬   2º ∧ e ∨ (na ordem em que aparecem)   3º ⊻   4º →   5º ↔
// O → agrupa da direita para a esquerda: p → q → r = p → (q → r).
(function (root) {
  const OPS = { '∧': 'e', '∨': 'ou', '⊻': 'ou… ou', '→': 'se… então', '↔': 'se e somente se' };
  const NIVEL = { '∧': 2, '∨': 2, '⊻': 3, '→': 4, '↔': 5 };

  function normalizar(s) {
    return String(s)
      .replace(/<->|<=>/g, '↔').replace(/->|=>/g, '→')
      .replace(/[~!]/g, '¬').replace(/[\^&]/g, '∧').replace(/\|/g, '∨').replace(/⊕/g, '⊻')
      .replace(/[\[{]/g, '(').replace(/[\]}]/g, ')');
  }
  function tokens(s) {
    const out = [];
    for (const ch of normalizar(s).replace(/\s+/g, '')) out.push(/[A-Z]/.test(ch) ? ch.toLowerCase() : ch);
    return out;
  }

  // Árvore: {tipo:'var', nome} | {tipo:'¬', a} | {tipo: op, a, b}
  function arvore(src) {
    const t = tokens(src); let i = 0;
    if (!t.length) throw new Error('Digite uma fórmula.');
    const peek = () => t[i], eat = () => t[i++];
    const bic = () => { let a = imp(); while (peek() === '↔') { eat(); a = { tipo: '↔', a, b: imp() }; } return a; };
    const imp = () => { const a = xou(); if (peek() === '→') { eat(); return { tipo: '→', a, b: imp() }; } return a; };
    const xou = () => { let a = eou(); while (peek() === '⊻') { eat(); a = { tipo: '⊻', a, b: eou() }; } return a; };
    const eou = () => { let a = neg(); while (peek() === '∧' || peek() === '∨') { const op = eat(); a = { tipo: op, a, b: neg() }; } return a; };
    function neg() {
      if (peek() === '¬') { eat(); return { tipo: '¬', a: neg() }; }
      if (peek() === '(') { eat(); const a = bic(); if (eat() !== ')') throw new Error('Falta fechar um parêntese.'); return a; }
      const x = eat();
      if (x === undefined) throw new Error('A fórmula terminou antes da hora.');
      if (!/^[a-z]$/.test(x)) throw new Error(x === ')' ? 'Há um parêntese fechando sem ter aberto.' : `Não entendi o símbolo "${x}".`);
      return { tipo: 'var', nome: x };
    }
    const r = bic();
    if (i !== t.length) throw new Error(t[i] === ')' ? 'Há um parêntese fechando sem ter aberto.' : `Sobrou "${t.slice(i).join('')}" no fim.`);
    return r;
  }

  function avaliar(no, v) {
    switch (no.tipo) {
      case 'var': return v[no.nome];
      case '¬': return !avaliar(no.a, v);
      case '∧': return avaliar(no.a, v) && avaliar(no.b, v);
      case '∨': return avaliar(no.a, v) || avaliar(no.b, v);
      case '⊻': return avaliar(no.a, v) !== avaliar(no.b, v);
      case '→': return !avaliar(no.a, v) || avaliar(no.b, v);
      case '↔': return avaliar(no.a, v) === avaliar(no.b, v);
    }
  }

  // Texto com parênteses explícitos em toda subfórmula composta (leitura sem ambiguidade).
  function texto(no) {
    if (no.tipo === 'var') return no.nome;
    const emb = x => (x.tipo === 'var' || x.tipo === '¬') ? texto(x) : '(' + texto(x) + ')';
    if (no.tipo === '¬') return '¬' + emb(no.a);
    return emb(no.a) + ' ' + no.tipo + ' ' + emb(no.b);
  }

  function variaveis(no, s = new Set()) {
    if (no.tipo === 'var') s.add(no.nome); else { variaveis(no.a, s); if (no.b) variaveis(no.b, s); }
    return [...s].sort();
  }

  // Partes compostas na ordem de cálculo (de dentro para fora), sem repetir.
  function partes(no, out = [], vistos = new Set()) {
    if (no.tipo === 'var') return out;
    partes(no.a, out, vistos); if (no.b) partes(no.b, out, vistos);
    const k = texto(no); if (!vistos.has(k)) { vistos.add(k); out.push(no); }
    return out;
  }

  // Negação simplificada, passo a passo, com as regras da Aula 2.
  // Cada passo empurra uma negação para dentro (a mais externa e mais à esquerda).
  const REGRAS = {
    '¬': 'Dupla negação: ¬¬a = a',
    '∧': 'De Morgan: ¬(a ∧ b) = ¬a ∨ ¬b',
    '∨': 'De Morgan: ¬(a ∨ b) = ¬a ∧ ¬b',
    '→': 'Negação do "se… então": ¬(a → b) = a ∧ ¬b',
    '↔': 'Negação do "se e somente se": ¬(a ↔ b) = a ⊻ b',
    '⊻': 'Negação do "ou… ou": ¬(a ⊻ b) = a ↔ b',
  };
  const nao = a => ({ tipo: '¬', a });
  function umPasso(no) {
    // Devolve {no, regra} com uma negação empurrada para dentro, ou null se não houver o que fazer.
    if (no.tipo === 'var') return null;
    if (no.tipo === '¬' && no.a.tipo !== 'var') {
      const x = no.a, r = REGRAS[x.tipo];
      if (x.tipo === '¬') return { no: x.a, regra: r };
      if (x.tipo === '∧') return { no: { tipo: '∨', a: nao(x.a), b: nao(x.b) }, regra: r };
      if (x.tipo === '∨') return { no: { tipo: '∧', a: nao(x.a), b: nao(x.b) }, regra: r };
      if (x.tipo === '→') return { no: { tipo: '∧', a: x.a, b: nao(x.b) }, regra: r };
      if (x.tipo === '↔') return { no: { tipo: '⊻', a: x.a, b: x.b }, regra: r };
      if (x.tipo === '⊻') return { no: { tipo: '↔', a: x.a, b: x.b }, regra: r };
    }
    if (no.tipo === '¬') return null;
    const ea = umPasso(no.a); if (ea) return { no: Object.assign({}, no, { a: ea.no }), regra: ea.regra };
    const eb = no.b && umPasso(no.b); if (eb) return { no: Object.assign({}, no, { b: eb.no }), regra: eb.regra };
    return null;
  }
  function negacao(no) {
    let atual = nao(no); const passos = [{ no: atual, regra: 'Negar a fórmula inteira' }];
    for (let k = 0; k < 50; k++) { const s = umPasso(atual); if (!s) break; atual = s.no; passos.push(s); }
    return { no: atual, passos };
  }

  // Compatível com a versão anterior: parse(src) devolve uma função de valoração.
  function parse(src) { const a = arvore(src); return v => avaliar(a, v); }

  // Linhas na ordem usual: a primeira letra alterna mais devagar (VV, VF, FV, FF).
  function linhas(vars) {
    const n = vars.length, rows = [];
    for (let k = 0; k < (1 << n); k++) {
      const v = {}; vars.forEach((x, j) => { v[x] = !((k >> (n - 1 - j)) & 1); }); rows.push(v);
    }
    return rows;
  }

  const api = { parse, linhas, arvore, avaliar, texto, variaveis, partes, normalizar, negacao, OPS, NIVEL };
  if (typeof module !== 'undefined') module.exports = api; else root.Logica = api;
})(this);
