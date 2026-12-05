// Avalia fórmulas escritas com os símbolos da aula: ¬ ~ ∧ ∨ ⊻ → ↔ ( ) [ ]
// Precedência: ¬, depois ∧, depois ∨ e ⊻, depois →, por último ↔.
(function (root) {
  function tokens(s) {
    const out = [];
    for (const ch of s.replace(/\s+/g, '')) {
      if ('[('.includes(ch)) out.push('(');
      else if (')]'.includes(ch)) out.push(')');
      else if (ch === '~') out.push('¬');
      else out.push(ch);
    }
    return out;
  }
  function parse(src) {
    const t = tokens(src); let i = 0;
    const peek = () => t[i], eat = () => t[i++];
    function bic() { let a = imp(); while (peek() === '↔') { eat(); const b = imp(), x = a; a = v => x(v) === b(v); } return a; }
    function imp() { const a = or(); if (peek() === '→') { eat(); const b = imp(); return v => !a(v) || b(v); } return a; }
    function or() { let a = and(); while (peek() === '∨' || peek() === '⊻') { const op = eat(), b = and(), x = a; a = op === '∨' ? v => x(v) || b(v) : v => x(v) !== b(v); } return a; }
    function and() { let a = not(); while (peek() === '∧') { eat(); const b = not(), x = a; a = v => x(v) && b(v); } return a; }
    function not() {
      if (peek() === '¬') { eat(); const a = not(); return v => !a(v); }
      if (peek() === '(') { eat(); const a = bic(); if (eat() !== ')') throw new Error('Parêntese sem par em ' + src); return a; }
      const name = eat(); if (!/^[a-z]$/.test(name || '')) throw new Error('Símbolo inesperado "' + name + '" em ' + src);
      return v => v[name];
    }
    const f = bic(); if (i !== t.length) throw new Error('Sobrou "' + t.slice(i).join('') + '" em ' + src);
    return f;
  }
  // Linhas na ordem usual: a primeira letra alterna mais devagar.
  function linhas(vars) {
    const n = vars.length, rows = [];
    for (let k = 0; k < (1 << n); k++) {
      const v = {}; vars.forEach((x, j) => { v[x] = !((k >> (n - 1 - j)) & 1); }); rows.push(v);
    }
    return rows;
  }
  const api = { parse, linhas };
  if (typeof module !== 'undefined') module.exports = api; else root.Logica = api;
})(this);
