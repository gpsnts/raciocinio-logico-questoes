// Questões da Aula 2. Campo opcional "tabela" cria uma tabela-verdade digitável.
window.AULAS = window.AULAS || [];
window.AULAS.push({
 "id": "aula2",
 "titulo": "Aula 2 · Negações, equivalências e valores lógicos",
 "blocos": [
  "Negação",
  "Condicional",
  "Equivalência",
  "Valores lógicos"
 ],
 "questoes": [
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a negação da proposição.",
   "stem": [
    "\"O livro está na estante e está catalogado.\""
   ],
   "alts": [
    "O livro não está na estante e não está catalogado.",
    "O livro está na estante ou não está catalogado.",
    "O livro não está na estante ou não está catalogado.",
    "O livro não está na estante e está catalogado.",
    "O livro está na estante e não está catalogado."
   ],
   "ans": "C",
   "comment": "Negação do \"e\" (De Morgan): nega as duas partes e troca \"e\" por \"ou\".",
   "trap": "A nega as duas partes, mas mantém o \"e\".",
   "n": 1
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "A negação de <span class=\"m\">p ∨ q</span> é:",
   "stem": [],
   "alts": [
    "<span class=\"m\">¬p ∧ ¬q</span>",
    "<span class=\"m\">¬p ∨ ¬q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">¬p ∨ q</span>",
    "<span class=\"m\">p ⊻ q</span>"
   ],
   "ans": "A",
   "comment": "Negação do \"ou\": nega as duas partes e troca \"ou\" por \"e\".",
   "trap": "B troca os sinais, mas esquece de trocar o conectivo.",
   "n": 2
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a negação da proposição.",
   "stem": [
    "\"Se o aluno estuda, então é aprovado.\""
   ],
   "alts": [
    "Se o aluno não estuda, então não é aprovado.",
    "O aluno não estuda e é aprovado.",
    "Se o aluno estuda, então não é aprovado.",
    "O aluno não estuda ou não é aprovado.",
    "O aluno estuda e não é aprovado."
   ],
   "ans": "E",
   "comment": "Negação do \"se… então\": mantém a primeira parte, nega a segunda e liga com \"e\".",
   "trap": "A e C continuam sendo condicionais. A negação de um condicional é sempre um \"e\".",
   "n": 3
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "A negação de <span class=\"m\">p → q</span> é:",
   "stem": [],
   "alts": [
    "<span class=\"m\">¬p → ¬q</span>",
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">¬p ∧ q</span>",
    "<span class=\"m\">p ∧ ¬q</span>",
    "<span class=\"m\">¬p ∨ q</span>"
   ],
   "ans": "D",
   "comment": "O condicional só é falso quando p é V e q é F. A negação descreve exatamente esse caso: p ∧ ¬q.",
   "trap": "E é equivalente a <span class=\"m\">p → q</span>, não à negação.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p → q",
     "¬(p → q)"
    ]
   },
   "n": 4
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "A afirmação equivale a:",
   "stem": [
    "\"Não é verdade que a biblioteca abre cedo ou fecha tarde.\""
   ],
   "alts": [
    "A biblioteca não abre cedo ou não fecha tarde.",
    "A biblioteca não abre cedo e não fecha tarde.",
    "A biblioteca abre cedo e fecha tarde.",
    "A biblioteca abre cedo ou não fecha tarde.",
    "A biblioteca não abre cedo e fecha tarde."
   ],
   "ans": "B",
   "comment": "\"Não é verdade que (p ou q)\" é a negação do \"ou\": não p e não q.",
   "trap": "\"Não é verdade que…\" nega a frase composta inteira, não só a primeira parte.",
   "n": 5
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a negação da proposição.",
   "stem": [
    "\"Ou o evento é presencial, ou é on-line.\""
   ],
   "alts": [
    "O evento não é presencial e não é on-line.",
    "O evento é presencial e é on-line.",
    "Ou o evento não é presencial, ou não é on-line.",
    "O evento é presencial se, e somente se, é on-line.",
    "Se o evento é presencial, então é on-line."
   ],
   "ans": "D",
   "comment": "\"Ou… ou\" é V quando as partes são diferentes. A negação é V quando as partes são iguais: o \"se e somente se\".",
   "trap": "B cobre só um dos casos (as duas V). Falta o caso em que as duas são F.",
   "n": 6
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a negação da proposição.",
   "stem": [
    "\"A bibliotecária não chegou e a sala está fechada.\""
   ],
   "alts": [
    "A bibliotecária chegou ou a sala não está fechada.",
    "A bibliotecária chegou e a sala não está fechada.",
    "A bibliotecária não chegou ou a sala está fechada.",
    "A bibliotecária chegou ou a sala está fechada.",
    "A bibliotecária não chegou e a sala não está fechada."
   ],
   "ans": "A",
   "comment": "A frase é <span class=\"m\">¬p ∧ q</span>. Negação: <span class=\"m\">¬¬p ∨ ¬q</span>, ou seja, <span class=\"m\">p ∨ ¬q</span>: \"chegou ou a sala não está fechada\".",
   "trap": "Negar \"não chegou\" é \"chegou\": as duas negações se cancelam.",
   "n": 7
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a negação da proposição.",
   "stem": [
    "\"Se a sala não tem ar-condicionado, então a palestra é transferida.\""
   ],
   "alts": [
    "A sala tem ar-condicionado e a palestra não é transferida.",
    "Se a sala tem ar-condicionado, então a palestra não é transferida.",
    "A sala não tem ar-condicionado e a palestra não é transferida.",
    "A sala não tem ar-condicionado ou a palestra é transferida.",
    "A sala tem ar-condicionado e a palestra é transferida."
   ],
   "ans": "C",
   "comment": "Mantém a primeira parte como está (\"não tem ar-condicionado\"), nega a segunda (\"não é transferida\") e liga com \"e\".",
   "trap": "A primeira parte é mantida exatamente como está, com o \"não\".",
   "n": 8
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a negação da proposição.",
   "stem": [
    "\"O leitor paga a multa ou, se atrasa, perde o cadastro.\""
   ],
   "alts": [
    "O leitor não paga a multa, e, se atrasa, não perde o cadastro.",
    "O leitor não paga a multa, ou, se não atrasa, não perde o cadastro.",
    "O leitor paga a multa, e atrasa e perde o cadastro.",
    "O leitor não paga a multa, ou atrasa e não perde o cadastro.",
    "O leitor não paga a multa, e atrasa e não perde o cadastro."
   ],
   "ans": "E",
   "comment": "A frase é <span class=\"m\">p ∨ (q → r)</span>. Negação do \"ou\": <span class=\"m\">¬p ∧ ¬(q → r)</span>. Negação do condicional: <span class=\"m\">¬(q → r) ≡ q ∧ ¬r</span>. Resultado: <span class=\"m\">¬p ∧ q ∧ ¬r</span>.",
   "trap": "A deixa o condicional de dentro sem negar direito.",
   "n": 9
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a negação da proposição.",
   "stem": [
    "\"Se o acervo cresce, então a biblioteca contrata ou amplia o espaço.\""
   ],
   "alts": [
    "O acervo cresce, e a biblioteca não contrata ou não amplia o espaço.",
    "O acervo cresce, e a biblioteca não contrata e não amplia o espaço.",
    "Se o acervo não cresce, então a biblioteca não contrata e não amplia o espaço.",
    "Se o acervo cresce, então a biblioteca não contrata e não amplia o espaço.",
    "O acervo não cresce, e a biblioteca contrata ou amplia o espaço."
   ],
   "ans": "B",
   "comment": "<span class=\"m\">¬[p → (q ∨ r)] ≡ p ∧ ¬(q ∨ r) ≡ p ∧ ¬q ∧ ¬r</span>. Mantém \"o acervo cresce\" e nega o \"ou\" de dentro com De Morgan.",
   "trap": "A nega as partes de dentro, mas esquece de trocar o \"ou\" por \"e\".",
   "n": 10
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "A negação de <span class=\"m\">(p ∧ ¬q) → r</span> é:",
   "stem": [],
   "alts": [
    "<span class=\"m\">p ∧ ¬q ∧ ¬r</span>",
    "<span class=\"m\">(¬p ∨ q) → ¬r</span>",
    "<span class=\"m\">(p ∧ ¬q) ∧ r</span>",
    "<span class=\"m\">¬p ∨ q ∨ ¬r</span>",
    "<span class=\"m\">(p ∧ ¬q) → ¬r</span>"
   ],
   "ans": "A",
   "comment": "Negação do condicional: mantém a primeira parte (<span class=\"m\">p ∧ ¬q</span>), nega a segunda (<span class=\"m\">¬r</span>) e liga com \"e\".",
   "trap": "A primeira parte do condicional não é negada.",
   "tabela": {
    "vars": [
     "p",
     "q",
     "r"
    ],
    "cols": [
     "p ∧ ¬q",
     "(p ∧ ¬q) → r",
     "¬((p ∧ ¬q) → r)"
    ]
   },
   "n": 11
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "A negação da proposição também pode ser escrita como:",
   "stem": [
    "\"O livro é antigo e não está restaurado.\""
   ],
   "alts": [
    "Se o livro é antigo, então não está restaurado.",
    "O livro não é antigo e está restaurado.",
    "Se o livro não é antigo, então está restaurado.",
    "Se o livro é antigo, então está restaurado.",
    "O livro não é antigo e não está restaurado."
   ],
   "ans": "D",
   "comment": "A frase é <span class=\"m\">p ∧ ¬q</span>. Negação: <span class=\"m\">¬p ∨ q</span>, que equivale a <span class=\"m\">p → q</span>: \"se é antigo, então está restaurado\".",
   "trap": "A é a própria frase disfarçada: se é antigo, não está restaurado.",
   "n": 12
  },
  {
   "sec": "Condicional",
   "nivel": "Fácil",
   "cmd": "Assinale a proposição equivalente.",
   "stem": [
    "\"Se o computador está ligado, então o sistema funciona.\""
   ],
   "alts": [
    "Se o sistema funciona, então o computador está ligado.",
    "Se o computador não está ligado, então o sistema não funciona.",
    "Se o sistema não funciona, então o computador não está ligado.",
    "O computador está ligado e o sistema funciona.",
    "Se o sistema não funciona, então o computador está ligado."
   ],
   "ans": "C",
   "comment": "Contrapositiva: inverte a ordem e nega as duas partes.",
   "trap": "A é a recíproca e B é a inversa: nenhuma das duas é equivalente.",
   "n": 13
  },
  {
   "sec": "Condicional",
   "nivel": "Fácil",
   "cmd": "É equivalente a <span class=\"m\">p → q</span>:",
   "stem": [],
   "alts": [
    "<span class=\"m\">¬q → ¬p</span>",
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">¬p → ¬q</span>",
    "<span class=\"m\">p ∧ ¬q</span>",
    "<span class=\"m\">p ∨ ¬q</span>"
   ],
   "ans": "A",
   "comment": "É a contrapositiva. B e C trocam só a ordem ou só os sinais, e isso muda o valor.",
   "trap": "D é a negação.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p → q",
     "¬p",
     "¬q"
    ]
   },
   "n": 14
  },
  {
   "sec": "Condicional",
   "nivel": "Fácil",
   "cmd": "É equivalente a <span class=\"m\">p → q</span>:",
   "stem": [],
   "alts": [
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">p ∨ ¬q</span>",
    "<span class=\"m\">¬p ∧ q</span>",
    "<span class=\"m\">¬p ∨ ¬q</span>",
    "<span class=\"m\">¬p ∨ q</span>"
   ],
   "ans": "E",
   "comment": "Nega a primeira parte, mantém a segunda e troca por \"ou\". Os dois só são falsos na linha p V e q F.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p → q",
     "¬p",
     "¬q"
    ]
   },
   "n": 15
  },
  {
   "sec": "Condicional",
   "nivel": "Fácil",
   "cmd": "A proposição <span class=\"m\">p ↔ q</span> é equivalente a:",
   "stem": [],
   "alts": [
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">(p → q) ∨ (q → p)</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">(p → q) ∧ (q → p)</span>",
    "<span class=\"m\">p ⊻ q</span>"
   ],
   "ans": "D",
   "comment": "O \"se e somente se\" é a ida e a volta ao mesmo tempo, ligadas por \"e\".",
   "trap": "B usa \"ou\": basta uma das setas, e isso é sempre verdadeiro.",
   "n": 16
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "cmd": "Assinale a proposição equivalente.",
   "stem": [
    "\"Se a bibliotecária não está, então o balcão fecha.\""
   ],
   "alts": [
    "A bibliotecária não está ou o balcão fecha.",
    "A bibliotecária está ou o balcão fecha.",
    "A bibliotecária não está e o balcão fecha.",
    "A bibliotecária está e o balcão não fecha.",
    "Se a bibliotecária está, então o balcão não fecha."
   ],
   "ans": "B",
   "comment": "A frase é <span class=\"m\">¬p → q</span>. Negando a primeira parte e trocando por \"ou\": <span class=\"m\">¬¬p ∨ q ≡ p ∨ q</span>.",
   "trap": "A esquece de negar a primeira parte: \"não está\" negado vira \"está\".",
   "n": 17
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "cmd": "Assinale a proposição equivalente.",
   "stem": [
    "\"O usuário devolve o livro ou paga multa.\""
   ],
   "alts": [
    "Se o usuário devolve o livro, então não paga multa.",
    "Se o usuário não devolve o livro, então não paga multa.",
    "Se o usuário paga multa, então não devolve o livro.",
    "Se o usuário não paga multa, então devolve o livro.",
    "O usuário não devolve o livro e paga multa."
   ],
   "ans": "D",
   "comment": "<span class=\"m\">p ∨ q</span> também pode virar condicional começando pela segunda parte: <span class=\"m\">¬q → p</span>. Se uma das coisas não acontece, a outra acontece.",
   "trap": "A e C pressupõem que as duas não podem acontecer juntas, o que o \"ou\" não diz.",
   "n": 18
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "cmd": "Assinale a proposição equivalente.",
   "stem": [
    "\"Ou a reunião é de manhã, ou é à tarde.\""
   ],
   "alts": [
    "A reunião é de manhã se, e somente se, não é à tarde.",
    "A reunião é de manhã se, e somente se, é à tarde.",
    "A reunião é de manhã e à tarde.",
    "Se a reunião é de manhã, então é à tarde.",
    "A reunião não é de manhã se, e somente se, não é à tarde."
   ],
   "ans": "A",
   "comment": "\"Ou… ou\" é o contrário do \"se e somente se\". Negar um dos lados do ↔ dá o mesmo efeito: <span class=\"m\">p ⊻ q ≡ p ↔ ¬q</span>.",
   "trap": "E nega os dois lados: <span class=\"m\">¬p ↔ ¬q</span> tem o mesmo valor de <span class=\"m\">p ↔ q</span>, o oposto do pedido.",
   "n": 19
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "cmd": "Assinale a proposição equivalente.",
   "stem": [
    "\"Se o sistema cai, então não há empréstimos.\""
   ],
   "alts": [
    "O sistema cai ou não há empréstimos.",
    "O sistema não cai ou há empréstimos.",
    "O sistema não cai ou não há empréstimos.",
    "O sistema cai e há empréstimos.",
    "Se há empréstimos, então o sistema cai."
   ],
   "ans": "C",
   "comment": "<span class=\"m\">p → ¬q ≡ ¬p ∨ ¬q</span>: nega a primeira parte, mantém a segunda (que já tem \"não\") e troca por \"ou\".",
   "trap": "B nega a segunda parte, que deveria ficar como está.",
   "n": 20
  },
  {
   "sec": "Condicional",
   "nivel": "Difícil",
   "cmd": "Assinale a proposição equivalente.",
   "stem": [
    "\"Se o leitor tem carteirinha e está em dia, então retira livros.\""
   ],
   "alts": [
    "Se o leitor não retira livros, então não tem carteirinha e não está em dia.",
    "Se o leitor retira livros, então tem carteirinha e está em dia.",
    "Se o leitor não tem carteirinha ou não está em dia, então não retira livros.",
    "O leitor tem carteirinha, está em dia e não retira livros.",
    "Se o leitor não retira livros, então não tem carteirinha ou não está em dia."
   ],
   "ans": "E",
   "comment": "Contrapositiva: <span class=\"m\">(p ∧ q) → r ≡ ¬r → ¬(p ∧ q)</span>. Pela regra do \"e\", <span class=\"m\">¬(p ∧ q) ≡ ¬p ∨ ¬q</span>.",
   "trap": "A nega a primeira parte mas mantém o \"e\". B é a recíproca e C é a inversa.",
   "n": 21
  },
  {
   "sec": "Condicional",
   "nivel": "Difícil",
   "cmd": "Assinale a proposição equivalente.",
   "stem": [
    "\"Se a sala está cheia, então a palestra é transmitida e gravada.\""
   ],
   "alts": [
    "Se a sala está cheia, a palestra é transmitida, ou, se a sala está cheia, a palestra é gravada.",
    "Se a sala está cheia, a palestra é transmitida, e, se a sala está cheia, a palestra é gravada.",
    "Se a palestra é transmitida e gravada, então a sala está cheia.",
    "Se a sala não está cheia, então a palestra não é transmitida nem gravada.",
    "A sala está cheia e a palestra é transmitida e gravada."
   ],
   "ans": "B",
   "comment": "Mesma condição para duas consequências: <span class=\"m\">p → (q ∧ r) ≡ (p → q) ∧ (p → r)</span>.",
   "trap": "A usa \"ou\" entre os condicionais: bastaria uma das consequências.",
   "n": 22
  },
  {
   "sec": "Condicional",
   "nivel": "Difícil",
   "cmd": "Assinale a proposição equivalente.",
   "stem": [
    "\"Se o livro está rasgado, vai ao restauro, e, se está molhado, vai ao restauro.\""
   ],
   "alts": [
    "Se o livro está rasgado ou molhado, então vai ao restauro.",
    "Se o livro está rasgado e molhado, então vai ao restauro.",
    "Se o livro vai ao restauro, então está rasgado ou molhado.",
    "O livro está rasgado ou molhado, e vai ao restauro.",
    "Se o livro não está rasgado e não está molhado, então não vai ao restauro."
   ],
   "ans": "A",
   "comment": "Mesma consequência para duas condições: <span class=\"m\">(p → r) ∧ (q → r) ≡ (p ∨ q) → r</span>. Qualquer uma das condições já leva ao restauro.",
   "trap": "B exige as duas condições juntas, o que a frase não pede.",
   "n": 23
  },
  {
   "sec": "Condicional",
   "nivel": "Difícil",
   "cmd": "Assinale a proposição que NÃO é equivalente a <span class=\"m\">p ⊻ q</span>.",
   "stem": [],
   "alts": [
    "<span class=\"m\">¬(p ↔ q)</span>",
    "<span class=\"m\">p ↔ ¬q</span>",
    "<span class=\"m\">¬p ↔ q</span>",
    "<span class=\"m\">¬p ↔ ¬q</span>",
    "<span class=\"m\">(p ∨ q) ∧ ¬(p ∧ q)</span>"
   ],
   "ans": "D",
   "comment": "Negar os dois lados do ↔ não muda nada: <span class=\"m\">¬p ↔ ¬q ≡ p ↔ q</span>, que é o oposto de <span class=\"m\">p ⊻ q</span>. As outras descrevem \"exatamente uma verdadeira\".",
   "trap": "Conte as negações: uma negação no ↔ vira \"ou… ou\"; duas voltam ao ↔.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p ⊻ q",
     "¬p",
     "¬q"
    ]
   },
   "n": 24
  },
  {
   "sec": "Equivalência",
   "nivel": "Fácil",
   "cmd": "Duas proposições são equivalentes quando:",
   "stem": [],
   "alts": [
    "têm as mesmas letras.",
    "têm o mesmo conectivo.",
    "têm o mesmo valor lógico em todas as linhas da tabela-verdade.",
    "uma é a negação da outra.",
    "são verdadeiras em pelo menos uma linha."
   ],
   "ans": "C",
   "comment": "Equivalência é ter a mesma última coluna na tabela-verdade, linha por linha.",
   "trap": "D é justamente o caso em que as colunas são opostas em todas as linhas.",
   "n": 25
  },
  {
   "sec": "Equivalência",
   "nivel": "Fácil",
   "cmd": "A frase equivale a:",
   "stem": [
    "\"Não é verdade que o livro não foi devolvido.\""
   ],
   "alts": [
    "O livro foi devolvido.",
    "O livro não foi devolvido.",
    "Não se sabe se o livro foi devolvido.",
    "O livro foi devolvido e não foi devolvido.",
    "É falso que o livro foi devolvido."
   ],
   "ans": "A",
   "comment": "Duas negações se cancelam: \"não é verdade que não foi devolvido\" = \"foi devolvido\".",
   "trap": "",
   "n": 26
  },
  {
   "sec": "Equivalência",
   "nivel": "Fácil",
   "cmd": "Em qual par a troca de ordem MUDA o valor lógico?",
   "stem": [],
   "alts": [
    "<span class=\"m\">p ∧ q</span>  e  <span class=\"m\">q ∧ p</span>",
    "<span class=\"m\">p ∨ q</span>  e  <span class=\"m\">q ∨ p</span>",
    "<span class=\"m\">p ↔ q</span>  e  <span class=\"m\">q ↔ p</span>",
    "<span class=\"m\">p ⊻ q</span>  e  <span class=\"m\">q ⊻ p</span>",
    "<span class=\"m\">p → q</span>  e  <span class=\"m\">q → p</span>"
   ],
   "ans": "E",
   "comment": "O condicional é o único conectivo em que a ordem importa.",
   "trap": "<span class=\"m\">q → p</span> é a recíproca de <span class=\"m\">p → q</span>.",
   "n": 27
  },
  {
   "sec": "Equivalência",
   "nivel": "Fácil",
   "cmd": "A proposição <span class=\"m\">p ∨ p</span> é equivalente a:",
   "stem": [],
   "alts": [
    "<span class=\"m\">¬p</span>",
    "uma tautologia.",
    "uma contradição.",
    "<span class=\"m\">p</span>",
    "<span class=\"m\">p ∧ ¬p</span>"
   ],
   "ans": "D",
   "comment": "Repetir a mesma proposição com \"ou\" (ou com \"e\") não muda o valor: é a idempotência.",
   "trap": "",
   "tabela": {
    "vars": [
     "p"
    ],
    "cols": [
     "p ∨ p"
    ]
   },
   "n": 28
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "cmd": "A proposição <span class=\"m\">p ∧ (p ∨ q)</span> é equivalente a:",
   "stem": [],
   "alts": [
    "<span class=\"m\">q</span>",
    "<span class=\"m\">p</span>",
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">¬p</span>"
   ],
   "ans": "B",
   "comment": "Absorção: se p é V, p ∨ q também é V e o \"e\" dá V; se p é F, o \"e\" dá F. O resultado acompanha p.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p ∨ q",
     "p ∧ (p ∨ q)"
    ]
   },
   "n": 29
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "cmd": "A proposição <span class=\"m\">p ∨ (q ∧ r)</span> é equivalente a:",
   "stem": [],
   "alts": [
    "<span class=\"m\">(p ∨ q) ∧ r</span>",
    "<span class=\"m\">(p ∧ q) ∨ (p ∧ r)</span>",
    "<span class=\"m\">p ∧ (q ∨ r)</span>",
    "<span class=\"m\">(p ∨ q) ∧ (p ∨ r)</span>",
    "<span class=\"m\">(p ∨ q) ∨ r</span>"
   ],
   "ans": "D",
   "comment": "Distributiva: o \"ou p\" se distribui pelas duas partes do \"e\".",
   "trap": "B é a distributiva com os conectivos trocados.",
   "n": 30
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "cmd": "A frase equivale a:",
   "stem": [
    "\"O curso é gratuito, ou é gratuito e tem certificado.\""
   ],
   "alts": [
    "O curso é gratuito.",
    "O curso tem certificado.",
    "O curso é gratuito e tem certificado.",
    "O curso é gratuito ou tem certificado.",
    "O curso não tem certificado."
   ],
   "ans": "A",
   "comment": "É <span class=\"m\">p ∨ (p ∧ q)</span>. Se o curso é gratuito, a frase é V; se não é, as duas partes são F. O valor acompanha p (absorção).",
   "trap": "O certificado não muda o valor da frase.",
   "n": 31
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "cmd": "Quais proposições são equivalentes a <span class=\"m\">¬(p ∨ q)</span>?",
   "stem": [
    "I. <span class=\"m\">¬p ∧ ¬q</span>",
    "II. <span class=\"m\">¬p ∨ ¬q</span>",
    "III. <span class=\"m\">¬(q ∨ p)</span>"
   ],
   "alts": [
    "Apenas I.",
    "Apenas II.",
    "Apenas I e III.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "I é a regra de De Morgan. III só troca a ordem dentro do \"ou\". II é a negação de <span class=\"m\">p ∧ q</span>, outra proposição.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "¬(p ∨ q)",
     "¬p ∧ ¬q",
     "¬p ∨ ¬q"
    ]
   },
   "n": 32
  },
  {
   "sec": "Equivalência",
   "nivel": "Difícil",
   "cmd": "A proposição <span class=\"m\">(p ∨ ¬p) ∧ q</span> é equivalente a:",
   "stem": [],
   "alts": [
    "<span class=\"m\">p</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">q</span>",
    "uma tautologia.",
    "uma contradição."
   ],
   "ans": "C",
   "comment": "<span class=\"m\">p ∨ ¬p</span> é sempre V. \"Sempre V e q\" tem o valor de q (identidade).",
   "trap": "D esquece que o \"e\" ainda depende de q.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p ∨ ¬p",
     "(p ∨ ¬p) ∧ q"
    ]
   },
   "n": 33
  },
  {
   "sec": "Equivalência",
   "nivel": "Difícil",
   "cmd": "A proposição <span class=\"m\">¬(p ∧ ¬q)</span> é equivalente a:",
   "stem": [],
   "alts": [
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">¬p ∧ q</span>",
    "<span class=\"m\">p ∧ ¬q</span>",
    "<span class=\"m\">¬p → ¬q</span>",
    "<span class=\"m\">p → q</span>"
   ],
   "ans": "E",
   "comment": "De Morgan: <span class=\"m\">¬(p ∧ ¬q) ≡ ¬p ∨ q</span>, que é a forma \"ou\" de <span class=\"m\">p → q</span>.",
   "trap": "C é a própria proposição sem a negação de fora.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p ∧ ¬q",
     "¬(p ∧ ¬q)"
    ]
   },
   "n": 34
  },
  {
   "sec": "Equivalência",
   "nivel": "Difícil",
   "cmd": "Assinale a equivalência INCORRETA.",
   "stem": [],
   "alts": [
    "<span class=\"m\">p ∨ q ≡ q ∨ p</span>",
    "<span class=\"m\">¬(p ∧ q) ≡ ¬p ∧ ¬q</span>",
    "<span class=\"m\">¬(p → q) ≡ p ∧ ¬q</span>",
    "<span class=\"m\">p → q ≡ ¬p ∨ q</span>",
    "<span class=\"m\">p ↔ q ≡ ¬p ↔ ¬q</span>"
   ],
   "ans": "B",
   "comment": "A negação do \"e\" troca o conectivo: <span class=\"m\">¬(p ∧ q) ≡ ¬p ∨ ¬q</span>. As demais estão corretas.",
   "trap": "E parece errada, mas negar os dois lados do ↔ não muda o valor.",
   "n": 35
  },
  {
   "sec": "Equivalência",
   "nivel": "Difícil",
   "cmd": "A proposição é:",
   "stem": [
    "<span class=\"m\">(p → q) ↔ (¬q → ¬p)</span>"
   ],
   "alts": [
    "uma tautologia.",
    "uma contradição.",
    "uma contingência, falsa só na linha VF.",
    "uma contingência, verdadeira só na linha VV.",
    "uma contingência, falsa só na linha FF."
   ],
   "ans": "A",
   "comment": "As duas partes são equivalentes (contrapositiva), então têm sempre o mesmo valor. O bicondicional entre proposições equivalentes é V em todas as linhas.",
   "trap": "Bicondicional entre equivalentes é tautologia; entre uma proposição e sua negação, contradição.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p → q",
     "¬q → ¬p",
     "(p → q) ↔ (¬q → ¬p)"
    ]
   },
   "n": 36
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Fácil",
   "cmd": "Sabe-se que <span class=\"m\">p ∨ q</span> é FALSA. Então:",
   "stem": [],
   "alts": [
    "p e q são verdadeiras.",
    "p é verdadeira e q é falsa.",
    "p e q são falsas.",
    "p é falsa e q é verdadeira.",
    "não é possível saber os valores."
   ],
   "ans": "C",
   "comment": "O \"ou\" só é falso quando as duas partes são falsas.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p ∨ q"
    ]
   },
   "n": 37
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Fácil",
   "cmd": "Sabe-se que a proposição é VERDADEIRA. Assinale a afirmação FALSA.",
   "stem": [
    "\"A sala está aberta e o ar-condicionado está ligado.\""
   ],
   "alts": [
    "A sala não está aberta.",
    "A sala está aberta.",
    "O ar-condicionado está ligado.",
    "A sala está aberta ou o ar-condicionado está desligado.",
    "Se a sala está aberta, então o ar-condicionado está ligado."
   ],
   "ans": "A",
   "comment": "O \"e\" verdadeiro garante as duas partes verdadeiras. Então \"a sala não está aberta\" é F; as outras são V.",
   "trap": "",
   "n": 38
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Fácil",
   "cmd": "Sabendo que p é verdadeira e q é falsa, os valores de <span class=\"m\">¬(p ∨ q)</span> e <span class=\"m\">¬(p → q)</span> são, nessa ordem:",
   "stem": [],
   "alts": [
    "V e V",
    "V e F",
    "F e V",
    "F e F",
    "impossíveis de calcular"
   ],
   "ans": "C",
   "comment": "<span class=\"m\">p ∨ q</span> = V ∨ F = V, então a negação é F. <span class=\"m\">p → q</span> = V → F = F, então a negação é V.",
   "trap": "",
   "n": 39
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Fácil",
   "cmd": "Sabe-se que a proposição é VERDADEIRA e que o livro é raro. Então:",
   "stem": [
    "\"Se o livro é raro, então fica no cofre.\""
   ],
   "alts": [
    "o livro não fica no cofre.",
    "o livro não é raro.",
    "nada se pode concluir.",
    "o livro é raro e não fica no cofre.",
    "o livro fica no cofre."
   ],
   "ans": "E",
   "comment": "Condicional verdadeiro com a primeira parte V obriga a segunda parte a ser V.",
   "trap": "",
   "n": 40
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Médio",
   "cmd": "Sabe-se que a proposição é VERDADEIRA e que o livro não está emprestado. Então:",
   "stem": [
    "\"O livro está emprestado ou está no restauro.\""
   ],
   "alts": [
    "o livro está emprestado.",
    "o livro não está no restauro.",
    "o livro está emprestado e no restauro.",
    "o livro está no restauro.",
    "nada se pode concluir."
   ],
   "ans": "D",
   "comment": "O \"ou\" verdadeiro precisa de pelo menos uma parte V. Como \"está emprestado\" é F, \"está no restauro\" tem que ser V.",
   "trap": "",
   "n": 41
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Médio",
   "cmd": "Sabendo que p é verdadeira, q é falsa e r é verdadeira, assinale a proposição VERDADEIRA.",
   "stem": [
    "p: V    q: F    r: V"
   ],
   "alts": [
    "<span class=\"m\">¬(p ∧ r)</span>",
    "<span class=\"m\">¬(q ∨ ¬r)</span>",
    "<span class=\"m\">(p → q) ∨ ¬r</span>",
    "<span class=\"m\">¬p ↔ r</span>",
    "<span class=\"m\">(q ∨ ¬p) ∧ r</span>"
   ],
   "ans": "B",
   "comment": "<span class=\"m\">¬r</span> é F e q é F, então <span class=\"m\">q ∨ ¬r</span> é F e a negação é V. As outras dão F.",
   "trap": "",
   "n": 42
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Médio",
   "cmd": "Sabe-se que a NEGAÇÃO da proposição é verdadeira. Então:",
   "stem": [
    "\"Se o servidor faltou, então foi descontado.\""
   ],
   "alts": [
    "o servidor não faltou.",
    "o servidor faltou e foi descontado.",
    "o servidor não faltou e foi descontado.",
    "o servidor faltou e não foi descontado.",
    "nada se pode concluir."
   ],
   "ans": "D",
   "comment": "Se a negação é V, a proposição original é F. Condicional falso: primeira parte V e segunda F.",
   "trap": "Leia com atenção: o dado é sobre a negação, não sobre a frase.",
   "n": 43
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Médio",
   "cmd": "Considere verdadeiras as afirmações abaixo. É correto concluir que:",
   "stem": [
    "I. Se Bruno estuda, então Carla viaja.",
    "II. Carla não viaja.",
    "III. Bruno estuda ou Dani trabalha."
   ],
   "alts": [
    "Bruno não estuda e Dani trabalha.",
    "Bruno estuda e Dani trabalha.",
    "Bruno estuda e Dani não trabalha.",
    "Carla viaja.",
    "nada se pode concluir sobre Dani."
   ],
   "ans": "A",
   "comment": "Porta de entrada: II (Carla não viaja). Em I, a segunda parte é F, então Bruno não estuda. Em III, como Bruno não estuda, Dani trabalha.",
   "trap": "",
   "n": 44
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Difícil",
   "cmd": "Considere verdadeiras as afirmações abaixo. É correto concluir que:",
   "stem": [
    "I. Se a biblioteca abre, então há monitor.",
    "II. Se há monitor, então a sala de leitura funciona.",
    "III. A sala de leitura não funciona.",
    "IV. A biblioteca abre ou o evento é on-line."
   ],
   "alts": [
    "a biblioteca abre e o evento não é on-line.",
    "há monitor.",
    "a biblioteca não abre e o evento é on-line.",
    "a biblioteca não abre e o evento não é on-line.",
    "nada se pode concluir sobre o evento."
   ],
   "ans": "C",
   "comment": "Comece por III: a sala não funciona. Em II, então não há monitor. Em I, então a biblioteca não abre. Em IV, então o evento é on-line.",
   "trap": "O caminho volta de trás para a frente pelos condicionais: segunda parte F, primeira parte F.",
   "n": 45
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Difícil",
   "cmd": "Considere verdadeiras as afirmações abaixo. É correto concluir que:",
   "stem": [
    "I. Se Ana vai à palestra, então Beto vai.",
    "II. Se Beto vai à palestra, então Ana não vai.",
    "III. Ana vai à palestra ou Beto vai."
   ],
   "alts": [
    "Ana não vai e Beto vai.",
    "Ana e Beto vão.",
    "Ana vai e Beto não vai.",
    "nenhum dos dois vai.",
    "nada se pode concluir."
   ],
   "ans": "A",
   "comment": "Não há porta de entrada: teste uma hipótese. Se Ana vai, por I Beto vai e por II Ana não vai: contradição. Então Ana não vai, e por III Beto vai. Conferindo: I (F → V) e II (V → V) ficam verdadeiras.",
   "trap": "Hipótese que leva a contradição é descartada; fica o outro valor.",
   "n": 46
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Difícil",
   "cmd": "Sabe-se que <span class=\"m\">p → q</span> é FALSA e que <span class=\"m\">q ∨ r</span> é VERDADEIRA. Assinale a proposição VERDADEIRA.",
   "stem": [],
   "alts": [
    "<span class=\"m\">q</span>",
    "<span class=\"m\">p ∧ r</span>",
    "<span class=\"m\">¬r</span>",
    "<span class=\"m\">¬p ∨ q</span>",
    "<span class=\"m\">r → q</span>"
   ],
   "ans": "B",
   "comment": "Condicional falso: p é V e q é F. Com q F, o \"ou\" verdadeiro obriga r a ser V. Então <span class=\"m\">p ∧ r</span> é V.",
   "trap": "",
   "n": 47
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Difícil",
   "cmd": "Sabe-se que a proposição é FALSA. Então é verdadeira a afirmação:",
   "stem": [
    "\"Se o acervo foi digitalizado, então o site está no ar ou o catálogo foi atualizado.\""
   ],
   "alts": [
    "O acervo foi digitalizado e o site não está no ar.",
    "O site está no ar.",
    "O catálogo foi atualizado.",
    "O acervo não foi digitalizado.",
    "O site está no ar ou o catálogo foi atualizado."
   ],
   "ans": "A",
   "comment": "Condicional falso: a primeira parte é V (o acervo foi digitalizado) e a segunda é F. Um \"ou\" falso tem as duas partes F: o site não está no ar e o catálogo não foi atualizado.",
   "trap": "",
   "n": 48
  }
 ]
});
