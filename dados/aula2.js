// Questões da Aula 2 no formato da Fundação La Salle (texto-base primeiro, comando por último), nos mesmos blocos da apresentação.
// Campo opcional "tabela" cria uma tabela-verdade digitável.
window.AULAS = window.AULAS || [];
window.AULAS.push({
 "id": "aula2",
 "titulo": "Aula 2 · Negações, equivalências e valores lógicos",
 "formato": "banca",
 "blocos": [
  "Equivalência",
  "Negação",
  "Condicional",
  "Propriedades",
  "Valores lógicos"
 ],
 "questoes": [
  {
   "sec": "Equivalência",
   "nivel": "Fácil",
   "cmd": "Na lógica proposicional, duas proposições são logicamente equivalentes quando:",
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
   "n": 1
  },
  {
   "sec": "Equivalência",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma frase logicamente equivalente a essa:",
   "stem": [
    "Considere a frase: \"Não é verdade que o livro não foi devolvido.\""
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
   "n": 2
  },
  {
   "sec": "Equivalência",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta um par de proposições em que a troca de ordem das partes MUDA o valor lógico:",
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
   "n": 3
  },
  {
   "sec": "Equivalência",
   "nivel": "Fácil",
   "cmd": "Esse símbolo indica que as duas proposições:",
   "stem": [
    "Na lógica proposicional, o símbolo ≡ pode ser colocado entre duas proposições."
   ],
   "alts": [
    "têm valores opostos em todas as linhas.",
    "são tautologias.",
    "usam as mesmas letras.",
    "têm o mesmo valor lógico em todas as linhas.",
    "são verdadeiras juntas em pelo menos uma linha."
   ],
   "ans": "D",
   "comment": "<span class=\"m\">≡</span> se lê \"é equivalente a\": mesma última coluna na tabela-verdade, linha por linha.",
   "trap": "A descreve a negação, não a equivalência.",
   "n": 4
  },
  {
   "sec": "Equivalência",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"A biblioteca abre e o museu fecha.\""
   ],
   "alts": [
    "O museu fecha ou a biblioteca abre.",
    "O museu fecha e a biblioteca abre.",
    "Se a biblioteca abre, então o museu fecha.",
    "A biblioteca não abre e o museu não fecha.",
    "O museu não fecha e a biblioteca abre."
   ],
   "ans": "B",
   "comment": "No \"e\", trocar a ordem das partes não muda o valor lógico.",
   "trap": "",
   "n": 5
  },
  {
   "sec": "Equivalência",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, as duas proposições são:",
   "stem": [
    "As últimas colunas das tabelas-verdade de duas proposições compostas são:",
    "1ª proposição: V – F – F – V",
    "2ª proposição: V – F – F – V"
   ],
   "alts": [
    "uma a negação da outra.",
    "tautologias.",
    "contradições.",
    "equivalentes.",
    "impossíveis de comparar."
   ],
   "ans": "D",
   "comment": "Mesma última coluna, linha por linha, é exatamente a definição de equivalência.",
   "trap": "",
   "n": 6
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "cmd": "São logicamente equivalentes a essa proposição:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∧ q</span> e analise as proposições a seguir:",
    "I. <span class=\"m\">q ∧ p</span>",
    "II. <span class=\"m\">p ∨ q</span>",
    "III. <span class=\"m\">¬¬(p ∧ q)</span>"
   ],
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em I e III.",
    "Apenas em II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "I só troca a ordem do \"e\", o que não muda o valor. III tem duas negações, que se cancelam. II é diferente: na linha VF, p ∨ q é V e p ∧ q é F.",
   "trap": "Uma linha diferente já basta para não ser equivalente.",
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
   "n": 7
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "cmd": "Comparando essas colunas, é correto concluir que:",
   "stem": [
    "As últimas colunas das tabelas-verdade de duas proposições compostas são:",
    "1ª proposição: V – V – F – V",
    "2ª proposição: F – F – V – F"
   ],
   "alts": [
    "a 2ª proposição é a negação da 1ª.",
    "as duas proposições são equivalentes.",
    "a 1ª proposição é uma tautologia.",
    "a 2ª proposição é uma contradição.",
    "as duas são contingências equivalentes."
   ],
   "ans": "A",
   "comment": "Em todas as linhas, a 2ª proposição tem o valor oposto ao da 1ª. Isso é a negação.",
   "trap": "A 2ª proposição tem um V, então não é contradição.",
   "n": 8
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "cmd": "São logicamente equivalentes a p:",
   "stem": [
    "Considere a proposição <span class=\"m\">p</span> e analise as proposições a seguir:",
    "I. <span class=\"m\">¬¬p</span>",
    "II. <span class=\"m\">¬¬¬p</span>",
    "III. <span class=\"m\">¬(¬p)</span>"
   ],
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em I e III.",
    "Apenas em II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "Número par de negações volta a p (I e III). Três negações (II) dão <span class=\"m\">¬p</span>.",
   "trap": "Conte as negações: par volta ao original, ímpar inverte.",
   "n": 9
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma frase logicamente equivalente a essa:",
   "stem": [
    "Considere a frase: \"É falso que a sala não está reservada.\""
   ],
   "alts": [
    "A sala não está reservada.",
    "A sala está livre e reservada.",
    "A sala está reservada.",
    "É verdade que a sala não está reservada.",
    "Não se sabe se a sala está reservada."
   ],
   "ans": "C",
   "comment": "\"É falso que\" nega e \"não está\" nega de novo: duas negações se cancelam.",
   "trap": "",
   "n": 10
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"O livro sai se, e somente se, está registrado.\""
   ],
   "alts": [
    "Se o livro sai, então está registrado.",
    "Se o livro está registrado, então sai.",
    "O livro sai ou está registrado.",
    "Ou o livro sai, ou está registrado.",
    "O livro está registrado se, e somente se, sai."
   ],
   "ans": "E",
   "comment": "No \"se e somente se\", a ordem das partes não muda o valor.",
   "trap": "A e B têm só metade do bicondicional.",
   "n": 11
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta um par de proposições que NÃO são equivalentes:",
   "stem": [],
   "alts": [
    "<span class=\"m\">p ∨ q</span>  e  <span class=\"m\">q ∨ p</span>",
    "<span class=\"m\">p → ¬q</span>  e  <span class=\"m\">¬q → p</span>",
    "<span class=\"m\">¬¬q</span>  e  <span class=\"m\">q</span>",
    "<span class=\"m\">p ↔ q</span>  e  <span class=\"m\">q ↔ p</span>",
    "<span class=\"m\">p ⊻ q</span>  e  <span class=\"m\">q ⊻ p</span>"
   ],
   "ans": "B",
   "comment": "Trocar a ordem do condicional muda o valor. As outras trocas (e a dupla negação) mantêm.",
   "trap": "O sinal de negação não muda nada: continua sendo um condicional com a ordem trocada.",
   "n": 12
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "cmd": "Montando a tabela-verdade, conclui-se que essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p → ¬p</span>."
   ],
   "alts": [
    "<span class=\"m\">¬p</span>",
    "<span class=\"m\">p</span>",
    "uma tautologia.",
    "uma contradição.",
    "<span class=\"m\">p ∧ ¬p</span>"
   ],
   "ans": "A",
   "comment": "Com p V: V → F = F. Com p F: F → V = V. A coluna é F, V, igual à de <span class=\"m\">¬p</span>.",
   "trap": "",
   "tabela": {
    "vars": [
     "p"
    ],
    "cols": [
     "¬p",
     "p → ¬p"
    ]
   },
   "n": 13
  },
  {
   "sec": "Equivalência",
   "nivel": "Médio",
   "stem": [
    "Analise os itens a seguir:",
    "I. Duas proposições são equivalentes quando a última coluna de suas tabelas-verdade é igual.",
    "II. As proposições <span class=\"m\">p ∧ q</span> e <span class=\"m\">q ∧ p</span> são equivalentes.",
    "III. A proposição <span class=\"m\">p ∧ ¬p</span> é equivalente a <span class=\"m\">p</span>."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em I e II.",
    "Apenas em II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "O item I é a própria definição de equivalência. O item II está certo: no \"e\", trocar a ordem não muda nada. O item III está errado: p ∧ ¬p é sempre falsa (contradição), enquanto p pode ser verdadeira.",
   "trap": "Uma contradição só é equivalente a outra contradição.",
   "n": 14
  },
  {
   "sec": "Equivalência",
   "nivel": "Difícil",
   "cmd": "Montando a tabela-verdade, conclui-se que essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p ∧ q) ∨ (p ∧ ¬q)</span>."
   ],
   "alts": [
    "<span class=\"m\">q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">p</span>",
    "<span class=\"m\">¬q</span>"
   ],
   "ans": "D",
   "comment": "Linha a linha: VV dá V (p ∧ q é V); VF dá V (p ∧ ¬q é V); FV e FF dão F (p é F nas duas partes). A coluna é V, V, F, F, igual à de p.",
   "trap": "O valor de q não importa: quando p é V, uma das duas partes sempre é V.",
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
   "n": 15
  },
  {
   "sec": "Equivalência",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma equivalência INCORRETA:",
   "stem": [],
   "alts": [
    "<span class=\"m\">p ∧ q ≡ q ∧ p</span>",
    "<span class=\"m\">p → q ≡ q → p</span>",
    "<span class=\"m\">¬¬(p ∨ q) ≡ q ∨ p</span>",
    "<span class=\"m\">p ↔ q ≡ q ↔ p</span>",
    "<span class=\"m\">p → ¬p ≡ ¬p</span>"
   ],
   "ans": "B",
   "comment": "No condicional, trocar a ordem muda o valor (linhas VF e FV). As demais estão corretas: A e D só trocam a ordem; em C, duas negações se cancelam e o \"ou\" aceita a troca; em E, a tabela de p → ¬p dá F, V, igual à de ¬p.",
   "trap": "Para conferir E, monte a tabela: com p V, V → F = F; com p F, F → V = V.",
   "n": 16
  },
  {
   "sec": "Equivalência",
   "nivel": "Difícil",
   "cmd": "Com base na tabela-verdade, essa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p ∧ q) ↔ (q ∧ p)</span>."
   ],
   "alts": [
    "uma contradição.",
    "uma contingência, falsa só na linha VF.",
    "uma contingência, verdadeira só na linha VV.",
    "uma contingência, falsa só na linha FF.",
    "uma tautologia."
   ],
   "ans": "E",
   "comment": "p ∧ q e q ∧ p são equivalentes (trocar a ordem do \"e\" não muda nada), então têm sempre o mesmo valor. O bicondicional entre elas é V em todas as linhas.",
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
   "n": 17
  },
  {
   "sec": "Equivalência",
   "nivel": "Difícil",
   "cmd": "Montando a tabela-verdade, conclui-se que essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p ∨ q) ∧ ¬(p ∧ q)</span>."
   ],
   "alts": [
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">p ⊻ q</span>",
    "<span class=\"m\">p ↔ q</span>",
    "<span class=\"m\">¬p ∨ ¬q</span>"
   ],
   "ans": "C",
   "comment": "É V quando pelo menos uma é V, mas não as duas: exatamente uma verdadeira, que é o \"ou… ou\".",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p ∨ q",
     "p ∧ q",
     "¬(p ∧ q)",
     "(p ∨ q) ∧ ¬(p ∧ q)"
    ]
   },
   "n": 18
  },
  {
   "sec": "Equivalência",
   "nivel": "Difícil",
   "cmd": "Com base na tabela-verdade, essa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ↔ ¬p</span>."
   ],
   "alts": [
    "uma contradição.",
    "uma tautologia.",
    "uma contingência, verdadeira só quando p é V.",
    "uma contingência, verdadeira só quando p é F.",
    "equivalente a <span class=\"m\">p</span>."
   ],
   "ans": "A",
   "comment": "p e ¬p nunca têm o mesmo valor, então o bicondicional é F nas duas linhas.",
   "trap": "Bicondicional entre uma proposição e sua negação é sempre contradição.",
   "tabela": {
    "vars": [
     "p"
    ],
    "cols": [
     "¬p",
     "p ↔ ¬p"
    ]
   },
   "n": 19
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"O livro está na estante e está catalogado.\""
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
   "n": 20
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∨ q</span>."
   ],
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
   "n": 21
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Se o aluno estuda, então é aprovado.\""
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
   "n": 22
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p → q</span>."
   ],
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
   "n": 23
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∧ q</span>."
   ],
   "alts": [
    "<span class=\"m\">¬p ∧ ¬q</span>",
    "<span class=\"m\">¬p ∨ ¬q</span>",
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">¬p ∧ q</span>",
    "<span class=\"m\">p ∧ ¬q</span>"
   ],
   "ans": "B",
   "comment": "Nega as duas partes e troca \"e\" por \"ou\".",
   "trap": "A mantém o \"e\".",
   "n": 24
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"O usuário tem carteirinha ou é visitante.\""
   ],
   "alts": [
    "O usuário não tem carteirinha ou não é visitante.",
    "O usuário tem carteirinha e é visitante.",
    "O usuário não tem carteirinha e é visitante.",
    "O usuário não tem carteirinha e não é visitante.",
    "Ou o usuário tem carteirinha, ou é visitante."
   ],
   "ans": "D",
   "comment": "Negação do \"ou\": nega as duas partes e troca por \"e\".",
   "trap": "",
   "n": 25
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma afirmação logicamente equivalente a essa:",
   "stem": [
    "Considere a afirmação: \"Não é verdade que a biblioteca abre cedo ou fecha tarde.\""
   ],
   "alts": [
    "A biblioteca não abre cedo e não fecha tarde.",
    "A biblioteca não abre cedo ou não fecha tarde.",
    "A biblioteca abre cedo e fecha tarde.",
    "A biblioteca abre cedo ou não fecha tarde.",
    "A biblioteca não abre cedo e fecha tarde."
   ],
   "ans": "A",
   "comment": "\"Não é verdade que (p ou q)\" é a negação do \"ou\": não p e não q.",
   "trap": "\"Não é verdade que…\" nega a frase composta inteira, não só a primeira parte.",
   "n": 26
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Ou o evento é presencial, ou é on-line.\""
   ],
   "alts": [
    "O evento não é presencial e não é on-line.",
    "O evento é presencial e é on-line.",
    "O evento é presencial se, e somente se, é on-line.",
    "Ou o evento não é presencial, ou não é on-line.",
    "Se o evento é presencial, então é on-line."
   ],
   "ans": "C",
   "comment": "\"Ou… ou\" é V quando as partes são diferentes. A negação é V quando as partes são iguais: o \"se e somente se\".",
   "trap": "B cobre só um dos casos (as duas V). Falta o caso em que as duas são F.",
   "n": 27
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"A bibliotecária não chegou e a sala está fechada.\""
   ],
   "alts": [
    "A bibliotecária chegou e a sala não está fechada.",
    "A bibliotecária não chegou ou a sala está fechada.",
    "A bibliotecária chegou ou a sala está fechada.",
    "A bibliotecária não chegou e a sala não está fechada.",
    "A bibliotecária chegou ou a sala não está fechada."
   ],
   "ans": "E",
   "comment": "A frase é <span class=\"m\">¬p ∧ q</span>. Negação: <span class=\"m\">¬¬p ∨ ¬q</span>, ou seja, <span class=\"m\">p ∨ ¬q</span>: \"chegou ou a sala não está fechada\".",
   "trap": "Negar \"não chegou\" é \"chegou\": as duas negações se cancelam.",
   "n": 28
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Se a sala não tem ar-condicionado, então a palestra é transferida.\""
   ],
   "alts": [
    "A sala tem ar-condicionado e a palestra não é transferida.",
    "A sala não tem ar-condicionado e a palestra não é transferida.",
    "Se a sala tem ar-condicionado, então a palestra não é transferida.",
    "A sala não tem ar-condicionado ou a palestra é transferida.",
    "A sala tem ar-condicionado e a palestra é transferida."
   ],
   "ans": "B",
   "comment": "Mantém a primeira parte como está (\"não tem ar-condicionado\"), nega a segunda (\"não é transferida\") e liga com \"e\".",
   "trap": "A primeira parte é mantida exatamente como está, com o \"não\".",
   "n": 29
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Se a obra é rara, então não sai da biblioteca.\""
   ],
   "alts": [
    "A obra é rara e sai da biblioteca.",
    "A obra não é rara e sai da biblioteca.",
    "Se a obra não é rara, então sai da biblioteca.",
    "A obra é rara e não sai da biblioteca.",
    "A obra não é rara ou não sai da biblioteca."
   ],
   "ans": "A",
   "comment": "Mantém \"a obra é rara\", nega \"não sai\" (vira \"sai\") e liga com \"e\".",
   "trap": "D repete a segunda parte sem negar.",
   "n": 30
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "A negação lógica dessa proposição também pode ser escrita como:",
   "stem": [
    "Considere a proposição: \"A palestra é gratuita se, e somente se, é on-line.\""
   ],
   "alts": [
    "A palestra não é gratuita se, e somente se, não é on-line.",
    "A palestra é gratuita e é on-line.",
    "Se a palestra é gratuita, então não é on-line.",
    "A palestra é gratuita se, e somente se, não é on-line.",
    "A palestra não é gratuita e não é on-line."
   ],
   "ans": "D",
   "comment": "Para negar o bicondicional, basta negar um dos lados: <span class=\"m\">¬(p ↔ q) ≡ p ↔ ¬q</span>.",
   "trap": "A nega os dois lados e volta a ter o mesmo valor da frase.",
   "n": 31
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma frase logicamente equivalente a essa:",
   "stem": [
    "Considere a frase: \"Não é verdade que, se o leitor atrasa, então paga multa.\""
   ],
   "alts": [
    "Se o leitor não atrasa, então não paga multa.",
    "O leitor atrasa e não paga multa.",
    "O leitor não atrasa e paga multa.",
    "Se o leitor atrasa, então não paga multa.",
    "O leitor não atrasa ou paga multa."
   ],
   "ans": "B",
   "comment": "\"Não é verdade que (se p, então q)\" é a negação do condicional: p e não q.",
   "trap": "E é equivalente à frase sem o \"não é verdade que\".",
   "n": 32
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"O leitor paga a multa ou, se atrasa, perde o cadastro.\""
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
   "n": 33
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Se o acervo cresce, então a biblioteca contrata ou amplia o espaço.\""
   ],
   "alts": [
    "O acervo cresce, e a biblioteca não contrata ou não amplia o espaço.",
    "Se o acervo não cresce, então a biblioteca não contrata e não amplia o espaço.",
    "O acervo cresce, e a biblioteca não contrata e não amplia o espaço.",
    "Se o acervo cresce, então a biblioteca não contrata e não amplia o espaço.",
    "O acervo não cresce, e a biblioteca contrata ou amplia o espaço."
   ],
   "ans": "C",
   "comment": "<span class=\"m\">¬[p → (q ∨ r)] ≡ p ∧ ¬(q ∨ r) ≡ p ∧ ¬q ∧ ¬r</span>. Mantém \"o acervo cresce\" e nega o \"ou\" de dentro com De Morgan.",
   "trap": "A nega as partes de dentro, mas esquece de trocar o \"ou\" por \"e\".",
   "n": 34
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p ∧ ¬q) → r</span>."
   ],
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
   "n": 35
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"O livro é antigo e não está restaurado.\""
   ],
   "alts": [
    "O livro não é antigo e está restaurado.",
    "O livro não é antigo ou não está restaurado.",
    "O livro é antigo ou está restaurado.",
    "O livro não é antigo ou está restaurado.",
    "O livro não é antigo e não está restaurado."
   ],
   "ans": "D",
   "comment": "A frase é p ∧ ¬q. Pela regra do \"e\", nega as duas partes e troca por \"ou\": ¬p ∨ q. Negar \"não está restaurado\" é tirar o \"não\": \"está restaurado\".",
   "trap": "B esquece de negar a segunda parte: o \"não\" que já estava lá precisa sair.",
   "n": 36
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p ∨ q) ∧ ¬r</span>."
   ],
   "alts": [
    "<span class=\"m\">(¬p ∨ ¬q) ∨ r</span>",
    "<span class=\"m\">(¬p ∧ ¬q) ∨ r</span>",
    "<span class=\"m\">(¬p ∧ ¬q) ∧ r</span>",
    "<span class=\"m\">¬p ∧ ¬q ∧ ¬r</span>",
    "<span class=\"m\">(p ∨ q) → ¬r</span>"
   ],
   "ans": "B",
   "comment": "O conectivo principal é o \"e\": nega as partes e troca por \"ou\". <span class=\"m\">¬(p ∨ q)</span> vira <span class=\"m\">¬p ∧ ¬q</span> e <span class=\"m\">¬¬r</span> vira r.",
   "trap": "A esquece de trocar o \"ou\" de dentro.",
   "n": 37
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "stem": [
    "Analise os itens a seguir:",
    "I. A negação de \"A biblioteca abre e o café funciona\" é \"A biblioteca não abre ou o café não funciona\".",
    "II. A negação de \"Se chove, então a sala fecha\" é \"Se não chove, então a sala não fecha\".",
    "III. A negação de \"Ou a aula é presencial, ou é on-line\" é \"A aula é presencial e é on-line\"."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em III.",
    "Apenas em I e III.",
    "I, II e III."
   ],
   "ans": "A",
   "comment": "O item I aplica De Morgan: nega as partes e troca \"e\" por \"ou\". O item II está errado: a negação do condicional é \"chove e a sala não fecha\". O item III está errado: a negação do \"ou… ou\" é o bicondicional, \"a aula é presencial se, e somente se, é on-line\".",
   "trap": "Negar o condicional nunca dá outro condicional.",
   "n": 38
  },
  {
   "sec": "Condicional",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Se o computador está ligado, então o sistema funciona.\""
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
   "n": 39
  },
  {
   "sec": "Condicional",
   "nivel": "Fácil",
   "cmd": "Essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p → q</span>."
   ],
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
   "n": 40
  },
  {
   "sec": "Condicional",
   "nivel": "Fácil",
   "cmd": "Essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p → q</span>."
   ],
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
   "n": 41
  },
  {
   "sec": "Condicional",
   "nivel": "Fácil",
   "cmd": "Essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ↔ q</span>."
   ],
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
   "n": 42
  },
  {
   "sec": "Condicional",
   "nivel": "Fácil",
   "cmd": "A contrapositiva dessa proposição é:",
   "stem": [
    "Considere a proposição: \"Se o livro tem código, então está no sistema.\""
   ],
   "alts": [
    "Se o livro está no sistema, então tem código.",
    "Se o livro não está no sistema, então não tem código.",
    "Se o livro não tem código, então não está no sistema.",
    "O livro tem código e está no sistema.",
    "Se o livro não está no sistema, então tem código."
   ],
   "ans": "B",
   "comment": "Contrapositiva: inverte a ordem e nega as duas partes.",
   "trap": "A é a recíproca e C é a inversa.",
   "n": 43
  },
  {
   "sec": "Condicional",
   "nivel": "Fácil",
   "cmd": "A recíproca dessa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p → q</span>."
   ],
   "alts": [
    "<span class=\"m\">¬q → ¬p</span>",
    "<span class=\"m\">¬p → ¬q</span>",
    "<span class=\"m\">p ∧ ¬q</span>",
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">¬p ∨ q</span>"
   ],
   "ans": "D",
   "comment": "Recíproca: só troca a ordem, sem negar. Ela não é equivalente ao original.",
   "trap": "A é a contrapositiva e B é a inversa.",
   "n": 44
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Se a bibliotecária não está, então o balcão fecha.\""
   ],
   "alts": [
    "A bibliotecária está ou o balcão fecha.",
    "A bibliotecária não está ou o balcão fecha.",
    "A bibliotecária não está e o balcão fecha.",
    "A bibliotecária está e o balcão não fecha.",
    "Se a bibliotecária está, então o balcão não fecha."
   ],
   "ans": "A",
   "comment": "A frase é <span class=\"m\">¬p → q</span>. Negando a primeira parte e trocando por \"ou\": <span class=\"m\">¬¬p ∨ q ≡ p ∨ q</span>.",
   "trap": "B esquece de negar a primeira parte: \"não está\" negado vira \"está\".",
   "n": 45
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"O usuário devolve o livro ou paga multa.\""
   ],
   "alts": [
    "Se o usuário devolve o livro, então não paga multa.",
    "Se o usuário não devolve o livro, então não paga multa.",
    "Se o usuário não paga multa, então devolve o livro.",
    "Se o usuário paga multa, então não devolve o livro.",
    "O usuário não devolve o livro e paga multa."
   ],
   "ans": "C",
   "comment": "<span class=\"m\">p ∨ q</span> também pode virar condicional começando pela segunda parte: <span class=\"m\">¬q → p</span>. Se uma das coisas não acontece, a outra acontece.",
   "trap": "A e D pressupõem que as duas não podem acontecer juntas, o que o \"ou\" não diz.",
   "n": 46
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Ou a reunião é de manhã, ou é à tarde.\""
   ],
   "alts": [
    "A reunião é de manhã se, e somente se, é à tarde.",
    "A reunião é de manhã e à tarde.",
    "Se a reunião é de manhã, então é à tarde.",
    "A reunião não é de manhã se, e somente se, não é à tarde.",
    "A reunião é de manhã se, e somente se, não é à tarde."
   ],
   "ans": "E",
   "comment": "\"Ou… ou\" é o contrário do \"se e somente se\". Negar um dos lados do ↔ dá o mesmo efeito: <span class=\"m\">p ⊻ q ≡ p ↔ ¬q</span>.",
   "trap": "D nega os dois lados: <span class=\"m\">¬p ↔ ¬q</span> tem o mesmo valor de <span class=\"m\">p ↔ q</span>, o oposto do pedido.",
   "n": 47
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Se o sistema cai, então não há empréstimos.\""
   ],
   "alts": [
    "O sistema cai ou não há empréstimos.",
    "O sistema não cai ou não há empréstimos.",
    "O sistema não cai ou há empréstimos.",
    "O sistema cai e há empréstimos.",
    "Se há empréstimos, então o sistema cai."
   ],
   "ans": "B",
   "comment": "<span class=\"m\">p → ¬q ≡ ¬p ∨ ¬q</span>: nega a primeira parte, mantém a segunda (que já tem \"não\") e troca por \"ou\".",
   "trap": "C nega a segunda parte, que deveria ficar como está.",
   "n": 48
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Se não chove, então o jogo acontece.\""
   ],
   "alts": [
    "Se o jogo não acontece, então chove.",
    "Se chove, então o jogo não acontece.",
    "Se o jogo acontece, então não chove.",
    "Se não chove, então o jogo não acontece.",
    "Chove e o jogo acontece."
   ],
   "ans": "A",
   "comment": "Contrapositiva: inverte e nega as duas partes. \"Não chove\" negado vira \"chove\".",
   "trap": "D nega só a segunda parte.",
   "n": 49
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"O curso é on-line ou presencial.\""
   ],
   "alts": [
    "Se o curso é on-line, então é presencial.",
    "Se o curso não é on-line, então não é presencial.",
    "Se o curso é presencial, então é on-line.",
    "Se o curso não é on-line, então é presencial.",
    "O curso não é on-line e é presencial."
   ],
   "ans": "D",
   "comment": "<span class=\"m\">p ∨ q ≡ ¬p → q</span>: se não for uma, é a outra.",
   "trap": "",
   "n": 50
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "cmd": "Além da contrapositiva, essa proposição também é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p → q</span>.",
    "Sabe-se que essa proposição é equivalente à sua contrapositiva, <span class=\"m\">¬q → ¬p</span>."
   ],
   "alts": [
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">¬p ∨ q</span>",
    "<span class=\"m\">p ∨ ¬q</span>",
    "<span class=\"m\">¬p → ¬q</span>",
    "<span class=\"m\">p ∧ ¬q</span>"
   ],
   "ans": "B",
   "comment": "Nega a primeira parte, mantém a segunda e usa \"ou\".",
   "trap": "E é a negação.",
   "n": 51
  },
  {
   "sec": "Condicional",
   "nivel": "Médio",
   "stem": [
    "Analise os itens a seguir:",
    "I. <span class=\"m\">p → q</span> é equivalente a <span class=\"m\">¬q → ¬p</span>.",
    "II. <span class=\"m\">p → q</span> é equivalente a <span class=\"m\">¬p ∨ q</span>.",
    "III. <span class=\"m\">p → q</span> é equivalente a <span class=\"m\">¬p → ¬q</span>."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em III.",
    "Apenas em I e III.",
    "Apenas em I e II.",
    "I, II e III."
   ],
   "ans": "D",
   "comment": "O item I é a contrapositiva (volta negando). O item II é a troca do \"se… então\" por \"não… ou\". O item III está errado: negar as duas partes sem inverter a ordem não preserva o valor (é a inversa).",
   "trap": "Na contrapositiva, além de negar, é preciso inverter a ordem.",
   "n": 52
  },
  {
   "sec": "Condicional",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Se o leitor tem carteirinha e está em dia, então retira livros.\""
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
   "n": 53
  },
  {
   "sec": "Condicional",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição que NÃO é equivalente a essa:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ⊻ q</span>."
   ],
   "alts": [
    "<span class=\"m\">¬(p ↔ q)</span>",
    "<span class=\"m\">p ↔ ¬q</span>",
    "<span class=\"m\">¬p ↔ ¬q</span>",
    "<span class=\"m\">¬p ↔ q</span>",
    "<span class=\"m\">(p ∨ q) ∧ ¬(p ∧ q)</span>"
   ],
   "ans": "C",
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
   "n": 54
  },
  {
   "sec": "Condicional",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Se o aluno não estuda, então não passa e não viaja.\""
   ],
   "alts": [
    "Se o aluno passa ou viaja, então estuda.",
    "Se o aluno passa e viaja, então estuda.",
    "Se o aluno estuda, então passa ou viaja.",
    "O aluno não estuda, e passa ou viaja.",
    "Se o aluno não passa e não viaja, então não estuda."
   ],
   "ans": "A",
   "comment": "Contrapositiva: <span class=\"m\">¬p → (¬q ∧ ¬r) ≡ ¬(¬q ∧ ¬r) → p</span>. Pela regra do \"e\", <span class=\"m\">¬(¬q ∧ ¬r) ≡ q ∨ r</span>.",
   "trap": "B esquece de trocar o \"e\" por \"ou\" ao negar.",
   "n": 55
  },
  {
   "sec": "Condicional",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Ou a feira é no sábado, ou é no domingo.\""
   ],
   "alts": [
    "A feira é no sábado se, e somente se, é no domingo.",
    "Se a feira não é no sábado, então é no domingo.",
    "A feira não é no sábado se, e somente se, não é no domingo.",
    "A feira não é no sábado se, e somente se, é no domingo.",
    "A feira é no sábado e no domingo."
   ],
   "ans": "D",
   "comment": "\"Ou… ou\" equivale a um bicondicional com um lado negado: <span class=\"m\">p ⊻ q ≡ ¬p ↔ q</span>.",
   "trap": "B é só metade: não impede que a feira seja nos dois dias.",
   "n": 56
  },
  {
   "sec": "Condicional",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição que NÃO é equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Se o servidor é efetivo, então tem estabilidade.\""
   ],
   "alts": [
    "Se o servidor não tem estabilidade, então não é efetivo.",
    "Se o servidor não é efetivo, então não tem estabilidade.",
    "O servidor não é efetivo ou tem estabilidade.",
    "Não é verdade que o servidor é efetivo e não tem estabilidade.",
    "O servidor tem estabilidade ou não é efetivo."
   ],
   "ans": "B",
   "comment": "B é a inversa (nega sem inverter a ordem). As outras são a contrapositiva, a forma com \"ou\" (em duas ordens) e a negação da negação.",
   "trap": "D parece estranha, mas negar \"p e não q\" volta ao condicional original.",
   "n": 57
  },
  {
   "sec": "Propriedades",
   "nivel": "Fácil",
   "cmd": "Essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∨ p</span>."
   ],
   "alts": [
    "<span class=\"m\">¬p</span>",
    "uma tautologia.",
    "<span class=\"m\">p</span>",
    "uma contradição.",
    "<span class=\"m\">p ∧ ¬p</span>"
   ],
   "ans": "C",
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
   "n": 58
  },
  {
   "sec": "Propriedades",
   "nivel": "Fácil",
   "cmd": "Essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∧ p</span>."
   ],
   "alts": [
    "<span class=\"m\">p</span>",
    "<span class=\"m\">¬p</span>",
    "uma tautologia.",
    "uma contradição.",
    "<span class=\"m\">q</span>"
   ],
   "ans": "A",
   "comment": "Idempotência: repetir a mesma proposição com \"e\" não muda o valor.",
   "trap": "",
   "tabela": {
    "vars": [
     "p"
    ],
    "cols": [
     "p ∧ p"
    ]
   },
   "n": 59
  },
  {
   "sec": "Propriedades",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"O leitor estuda ou lê jornal.\""
   ],
   "alts": [
    "O leitor lê jornal e estuda.",
    "Se o leitor lê jornal, então estuda.",
    "Ou o leitor lê jornal, ou estuda.",
    "O leitor não lê jornal ou estuda.",
    "O leitor lê jornal ou estuda."
   ],
   "ans": "E",
   "comment": "Comutativa: no \"ou\", a ordem das partes não importa.",
   "trap": "C é o \"ou… ou\", que exclui as duas juntas.",
   "n": 60
  },
  {
   "sec": "Propriedades",
   "nivel": "Fácil",
   "cmd": "Essa propriedade NÃO vale para o conectivo:",
   "stem": [
    "A propriedade comutativa permite trocar a ordem das partes de uma proposição composta sem alterar seu valor lógico."
   ],
   "alts": [
    "<span class=\"m\">∧</span> (e)",
    "<span class=\"m\">∨</span> (ou)",
    "<span class=\"m\">⊻</span> (ou… ou)",
    "<span class=\"m\">→</span> (se… então)",
    "<span class=\"m\">↔</span> (se e somente se)"
   ],
   "ans": "D",
   "comment": "<span class=\"m\">p → q</span> e <span class=\"m\">q → p</span> têm valores diferentes nas linhas VF e FV.",
   "trap": "",
   "n": 61
  },
  {
   "sec": "Propriedades",
   "nivel": "Fácil",
   "cmd": "Essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p ∧ q) ∧ r</span>."
   ],
   "alts": [
    "<span class=\"m\">p ∨ (q ∧ r)</span>",
    "<span class=\"m\">p ∧ (q ∧ r)</span>",
    "<span class=\"m\">(p ∨ q) ∧ r</span>",
    "<span class=\"m\">p ∧ (q ∨ r)</span>",
    "<span class=\"m\">(p → q) ∧ r</span>"
   ],
   "ans": "B",
   "comment": "Associativa: com o mesmo conectivo (\"e\" com \"e\"), os parênteses podem mudar de lugar.",
   "trap": "",
   "n": 62
  },
  {
   "sec": "Propriedades",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma frase logicamente equivalente a essa:",
   "stem": [
    "Considere a frase: \"A sala é ampla e é ampla.\""
   ],
   "alts": [
    "A sala não é ampla.",
    "A sala é ampla ou não é ampla.",
    "Nada se pode concluir.",
    "A sala é ampla.",
    "A sala é ampla e não é ampla."
   ],
   "ans": "D",
   "comment": "Idempotência: \"p e p\" tem o mesmo valor de p.",
   "trap": "",
   "n": 63
  },
  {
   "sec": "Propriedades",
   "nivel": "Médio",
   "cmd": "Essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∧ (p ∨ q)</span>."
   ],
   "alts": [
    "<span class=\"m\">p</span>",
    "<span class=\"m\">q</span>",
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">¬p</span>"
   ],
   "ans": "A",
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
   "n": 64
  },
  {
   "sec": "Propriedades",
   "nivel": "Médio",
   "cmd": "Essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∨ (q ∧ r)</span>."
   ],
   "alts": [
    "<span class=\"m\">(p ∨ q) ∧ r</span>",
    "<span class=\"m\">(p ∧ q) ∨ (p ∧ r)</span>",
    "<span class=\"m\">(p ∨ q) ∧ (p ∨ r)</span>",
    "<span class=\"m\">p ∧ (q ∨ r)</span>",
    "<span class=\"m\">(p ∨ q) ∨ r</span>"
   ],
   "ans": "C",
   "comment": "Distributiva: o \"ou p\" se distribui pelas duas partes do \"e\".",
   "trap": "B é a distributiva com os conectivos trocados.",
   "n": 65
  },
  {
   "sec": "Propriedades",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma frase logicamente equivalente a essa:",
   "stem": [
    "Considere a frase: \"O curso é gratuito, ou é gratuito e tem certificado.\""
   ],
   "alts": [
    "O curso tem certificado.",
    "O curso é gratuito e tem certificado.",
    "O curso é gratuito ou tem certificado.",
    "O curso não tem certificado.",
    "O curso é gratuito."
   ],
   "ans": "E",
   "comment": "É <span class=\"m\">p ∨ (p ∧ q)</span>. Se o curso é gratuito, a frase é V; se não é, as duas partes são F. O valor acompanha p (absorção).",
   "trap": "O certificado não muda o valor da frase.",
   "n": 66
  },
  {
   "sec": "Propriedades",
   "nivel": "Médio",
   "cmd": "Com base na tabela-verdade, essa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∨ (q ∨ ¬q)</span>."
   ],
   "alts": [
    "<span class=\"m\">p</span>",
    "uma tautologia.",
    "<span class=\"m\">q</span>",
    "uma contradição.",
    "<span class=\"m\">p ∨ q</span>"
   ],
   "ans": "B",
   "comment": "<span class=\"m\">q ∨ ¬q</span> é sempre V, e \"p ou V\" é sempre V (identidade).",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "q ∨ ¬q",
     "p ∨ (q ∨ ¬q)"
    ]
   },
   "n": 67
  },
  {
   "sec": "Propriedades",
   "nivel": "Médio",
   "cmd": "Com base na tabela-verdade, essa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∧ (q ∧ ¬q)</span>."
   ],
   "alts": [
    "uma contradição.",
    "<span class=\"m\">p</span>",
    "<span class=\"m\">q</span>",
    "uma tautologia.",
    "<span class=\"m\">p ∧ q</span>"
   ],
   "ans": "A",
   "comment": "<span class=\"m\">q ∧ ¬q</span> é sempre F, e \"p e F\" é sempre F (identidade).",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "q ∧ ¬q",
     "p ∧ (q ∧ ¬q)"
    ]
   },
   "n": 68
  },
  {
   "sec": "Propriedades",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"O leitor estuda, ou lê e faz resumo.\""
   ],
   "alts": [
    "O leitor estuda ou lê, e faz resumo.",
    "O leitor estuda e lê, ou estuda e faz resumo.",
    "O leitor estuda, e lê ou faz resumo.",
    "O leitor estuda ou lê, e estuda ou faz resumo.",
    "O leitor estuda, lê ou faz resumo."
   ],
   "ans": "D",
   "comment": "Distributiva: <span class=\"m\">p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)</span>. O \"estuda ou\" vale para as duas partes.",
   "trap": "B é a distributiva com os conectivos trocados.",
   "n": 69
  },
  {
   "sec": "Propriedades",
   "nivel": "Médio",
   "cmd": "Essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∧ (q ∨ p)</span>."
   ],
   "alts": [
    "<span class=\"m\">q</span>",
    "<span class=\"m\">p</span>",
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">q ∨ p</span>"
   ],
   "ans": "B",
   "comment": "Absorção: <span class=\"m\">q ∨ p</span> é o mesmo que <span class=\"m\">p ∨ q</span>, e <span class=\"m\">p ∧ (p ∨ q) ≡ p</span>.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "q ∨ p",
     "p ∧ (q ∨ p)"
    ]
   },
   "n": 70
  },
  {
   "sec": "Propriedades",
   "nivel": "Médio",
   "stem": [
    "Analise os itens a seguir:",
    "I. <span class=\"m\">p ∨ p</span> é equivalente a <span class=\"m\">p</span>.",
    "II. <span class=\"m\">p ∧ (p ∨ q)</span> é equivalente a <span class=\"m\">p</span>.",
    "III. <span class=\"m\">p ∨ (q ∧ r)</span> é equivalente a <span class=\"m\">(p ∨ q) ∧ (p ∨ r)</span>."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em I e II.",
    "Apenas em II e III.",
    "I, II e III."
   ],
   "ans": "E",
   "comment": "O item I é a idempotência. O item II é a absorção: p ∧ (p ∨ q) tem sempre o valor de p. O item III é a distributiva do \"ou\" sobre o \"e\". Os três estão certos.",
   "trap": "Na distributiva, o p vai para as duas partes.",
   "n": 71
  },
  {
   "sec": "Propriedades",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Se a sala está cheia, então a palestra é transmitida e gravada.\""
   ],
   "alts": [
    "Se a sala está cheia, a palestra é transmitida, ou, se a sala está cheia, a palestra é gravada.",
    "Se a palestra é transmitida e gravada, então a sala está cheia.",
    "Se a sala não está cheia, então a palestra não é transmitida nem gravada.",
    "A sala está cheia e a palestra é transmitida e gravada.",
    "Se a sala está cheia, a palestra é transmitida, e, se a sala está cheia, a palestra é gravada."
   ],
   "ans": "E",
   "comment": "Mesma condição para duas consequências: <span class=\"m\">p → (q ∧ r) ≡ (p → q) ∧ (p → r)</span>.",
   "trap": "A usa \"ou\" entre os condicionais: bastaria uma das consequências.",
   "n": 72
  },
  {
   "sec": "Propriedades",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Se o livro está rasgado, vai ao restauro, e, se está molhado, vai ao restauro.\""
   ],
   "alts": [
    "Se o livro está rasgado e molhado, então vai ao restauro.",
    "Se o livro vai ao restauro, então está rasgado ou molhado.",
    "Se o livro está rasgado ou molhado, então vai ao restauro.",
    "O livro está rasgado ou molhado, e vai ao restauro.",
    "Se o livro não está rasgado e não está molhado, então não vai ao restauro."
   ],
   "ans": "C",
   "comment": "Mesma consequência para duas condições: <span class=\"m\">(p → r) ∧ (q → r) ≡ (p ∨ q) → r</span>. Qualquer uma das condições já leva ao restauro.",
   "trap": "A exige as duas condições juntas, o que a frase não pede.",
   "n": 73
  },
  {
   "sec": "Propriedades",
   "nivel": "Difícil",
   "cmd": "Essa proposição é logicamente equivalente a:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p ∨ ¬p) ∧ q</span>."
   ],
   "alts": [
    "<span class=\"m\">q</span>",
    "<span class=\"m\">p</span>",
    "<span class=\"m\">p ∧ q</span>",
    "uma tautologia.",
    "uma contradição."
   ],
   "ans": "A",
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
   "n": 74
  },
  {
   "sec": "Propriedades",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma equivalência CORRETA:",
   "stem": [],
   "alts": [
    "<span class=\"m\">p → q ≡ q → p</span>",
    "<span class=\"m\">p ∨ (q ∧ r) ≡ (p ∨ q) ∧ r</span>",
    "<span class=\"m\">(p → q) → r ≡ p → (q → r)</span>",
    "<span class=\"m\">p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)</span>",
    "<span class=\"m\">p ∨ (p ∧ q) ≡ q</span>"
   ],
   "ans": "D",
   "comment": "Só a distributiva está correta. As demais erram: trocam a ordem do condicional, distribuem só pela metade, mudam os parênteses do condicional (o que não é permitido) ou erram a absorção (o resultado seria p).",
   "trap": "A associativa só vale com \"e\" ou com \"ou\", não com \"se… então\".",
   "n": 75
  },
  {
   "sec": "Propriedades",
   "nivel": "Difícil",
   "cmd": "Simplificando essa proposição, obtém-se:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">¬(¬p ∨ ¬q) ∨ p</span>."
   ],
   "alts": [
    "<span class=\"m\">q</span>",
    "<span class=\"m\">p</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">¬p</span>"
   ],
   "ans": "B",
   "comment": "De Morgan: <span class=\"m\">¬(¬p ∨ ¬q) ≡ p ∧ q</span>. Depois, absorção: <span class=\"m\">(p ∧ q) ∨ p ≡ p</span>.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "¬p ∨ ¬q",
     "¬(¬p ∨ ¬q)",
     "¬(¬p ∨ ¬q) ∨ p"
    ]
   },
   "n": 76
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Fácil",
   "cmd": "Com base nessa informação, é correto afirmar que:",
   "stem": [
    "Considere as proposições p e q, sabendo que <span class=\"m\">p ∨ q</span> é falsa."
   ],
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
   "n": 77
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma afirmação FALSA:",
   "stem": [
    "Considere a proposição: \"A sala está aberta e o ar-condicionado está ligado.\"",
    "Sabe-se que essa proposição é verdadeira."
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
   "n": 78
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Fácil",
   "cmd": "Os valores lógicos de <span class=\"m\">¬(p ∨ q)</span> e <span class=\"m\">¬(p → q)</span> são, respectivamente:",
   "stem": [
    "Considere que p é uma proposição verdadeira e q é uma proposição falsa."
   ],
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
   "n": 79
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, é correto afirmar que:",
   "stem": [
    "Considere a proposição: \"Se o livro é raro, então fica no cofre.\"",
    "Sabe-se que essa proposição é verdadeira e que o livro é raro."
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
   "n": 80
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Fácil",
   "cmd": "Com base nessa informação, é correto afirmar que:",
   "stem": [
    "Considere as proposições p e q, sabendo que <span class=\"m\">p ∧ q</span> é verdadeira."
   ],
   "alts": [
    "p é V e q é F.",
    "p é F e q é V.",
    "p e q são falsas.",
    "p e q são verdadeiras.",
    "nada se pode concluir."
   ],
   "ans": "D",
   "comment": "O \"e\" só é verdadeiro quando as duas partes são verdadeiras.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p ∧ q"
    ]
   },
   "n": 81
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Fácil",
   "cmd": "Com base nessa informação, é correto afirmar que:",
   "stem": [
    "Considere a proposição: \"Se o evento é on-line, então é gravado.\"",
    "Sabe-se que essa proposição é falsa."
   ],
   "alts": [
    "o evento não é on-line.",
    "o evento é on-line e não é gravado.",
    "o evento é on-line e é gravado.",
    "o evento não é on-line e não é gravado.",
    "nada se pode concluir."
   ],
   "ans": "B",
   "comment": "Condicional falso só tem um caso: primeira parte V e segunda F.",
   "trap": "",
   "n": 82
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, é correto afirmar que:",
   "stem": [
    "Considere a proposição: \"O livro está emprestado ou está no restauro.\"",
    "Sabe-se que essa proposição é verdadeira e que o livro não está emprestado."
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
   "n": 83
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição verdadeira:",
   "stem": [
    "Considere que p é verdadeira, q é falsa e r é verdadeira."
   ],
   "alts": [
    "<span class=\"m\">¬(q ∨ ¬r)</span>",
    "<span class=\"m\">¬(p ∧ r)</span>",
    "<span class=\"m\">(p → q) ∨ ¬r</span>",
    "<span class=\"m\">¬p ↔ r</span>",
    "<span class=\"m\">(q ∨ ¬p) ∧ r</span>"
   ],
   "ans": "A",
   "comment": "<span class=\"m\">¬r</span> é F e q é F, então <span class=\"m\">q ∨ ¬r</span> é F e a negação é V. As outras dão F.",
   "trap": "",
   "n": 84
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Médio",
   "cmd": "Com base nessa informação, é correto afirmar que:",
   "stem": [
    "Considere a proposição: \"Se o servidor faltou, então foi descontado.\"",
    "Sabe-se que a negação dessa proposição é verdadeira."
   ],
   "alts": [
    "o servidor não faltou.",
    "o servidor faltou e foi descontado.",
    "o servidor faltou e não foi descontado.",
    "o servidor não faltou e foi descontado.",
    "nada se pode concluir."
   ],
   "ans": "C",
   "comment": "Se a negação é V, a proposição original é F. Condicional falso: primeira parte V e segunda F.",
   "trap": "Leia com atenção: o dado é sobre a negação, não sobre a frase.",
   "n": 85
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Médio",
   "cmd": "Com base nessas afirmações, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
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
   "n": 86
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição falsa:",
   "stem": [
    "Considere que p é falsa, q é verdadeira e r é falsa."
   ],
   "alts": [
    "<span class=\"m\">¬p ∧ q</span>",
    "<span class=\"m\">q → r</span>",
    "<span class=\"m\">q ∨ r</span>",
    "<span class=\"m\">p → r</span>",
    "<span class=\"m\">¬(p ∨ r)</span>"
   ],
   "ans": "B",
   "comment": "<span class=\"m\">q → r</span> é V → F, ou seja, F. As outras são verdadeiras: V ∧ V; V ∨ F; F → F; ¬(F ∨ F).",
   "trap": "Em <span class=\"m\">p → r</span> a primeira parte é F, então o condicional é V.",
   "n": 87
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Médio",
   "cmd": "Com base nessas afirmações, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "I. O curso é on-line ou a turma é pequena.",
    "II. A turma não é pequena.",
    "III. Se o curso é on-line, então há gravação."
   ],
   "alts": [
    "há gravação.",
    "o curso não é on-line.",
    "a turma é pequena.",
    "não há gravação.",
    "nada se pode concluir sobre a gravação."
   ],
   "ans": "A",
   "comment": "Porta de entrada: II (a turma não é pequena). Em I, então o curso é on-line. Em III, com a primeira parte V, há gravação.",
   "trap": "",
   "n": 88
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, é correto afirmar que:",
   "stem": [
    "Considere a proposição: \"A sala de estudos abre se, e somente se, há monitor.\"",
    "Sabe-se que essa proposição é verdadeira e que não há monitor."
   ],
   "alts": [
    "a sala de estudos abre.",
    "há monitor.",
    "a sala de estudos abre e não há monitor.",
    "a sala de estudos não abre.",
    "nada se pode concluir."
   ],
   "ans": "D",
   "comment": "Bicondicional verdadeiro: as duas partes têm o mesmo valor. \"Há monitor\" é F, então \"a sala de estudos abre\" também é F.",
   "trap": "Com \"se… então\" não daria para concluir; com \"se e somente se\", dá.",
   "n": 89
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Difícil",
   "cmd": "Com base nessas afirmações, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "I. Se a biblioteca abre, então há monitor.",
    "II. Se há monitor, então a sala de leitura funciona.",
    "III. A sala de leitura não funciona.",
    "IV. A biblioteca abre ou o evento é on-line."
   ],
   "alts": [
    "a biblioteca abre e o evento não é on-line.",
    "a biblioteca não abre e o evento é on-line.",
    "há monitor.",
    "a biblioteca não abre e o evento não é on-line.",
    "nada se pode concluir sobre o evento."
   ],
   "ans": "B",
   "comment": "Comece por III: a sala não funciona. Em II, então não há monitor. Em I, então a biblioteca não abre. Em IV, então o evento é on-line.",
   "trap": "O caminho volta de trás para a frente pelos condicionais: segunda parte F, primeira parte F.",
   "n": 90
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Difícil",
   "cmd": "Com base nessas afirmações, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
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
   "n": 91
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição verdadeira:",
   "stem": [
    "Considere as proposições p, q e r, sabendo que <span class=\"m\">p → q</span> é falsa e que <span class=\"m\">q ∨ r</span> é verdadeira."
   ],
   "alts": [
    "<span class=\"m\">q</span>",
    "<span class=\"m\">¬r</span>",
    "<span class=\"m\">p ∧ r</span>",
    "<span class=\"m\">¬p ∨ q</span>",
    "<span class=\"m\">r → q</span>"
   ],
   "ans": "C",
   "comment": "Condicional falso: p é V e q é F. Com q F, o \"ou\" verdadeiro obriga r a ser V. Então <span class=\"m\">p ∧ r</span> é V.",
   "trap": "",
   "n": 92
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Difícil",
   "cmd": "Com base nessa informação, é verdadeira a afirmação:",
   "stem": [
    "Considere a proposição: \"Se o acervo foi digitalizado, então o site está no ar ou o catálogo foi atualizado.\"",
    "Sabe-se que essa proposição é falsa."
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
   "n": 93
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição verdadeira:",
   "stem": [
    "Considere as proposições p, q e r, sabendo que <span class=\"m\">p → q</span> e <span class=\"m\">q → r</span> são verdadeiras e que r é falsa."
   ],
   "alts": [
    "<span class=\"m\">p</span>",
    "<span class=\"m\">q</span>",
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">¬p ∧ ¬q</span>",
    "<span class=\"m\">¬r → p</span>"
   ],
   "ans": "D",
   "comment": "r F e <span class=\"m\">q → r</span> V obrigam q a ser F. Com q F, <span class=\"m\">p → q</span> V obriga p a ser F. Então <span class=\"m\">¬p ∧ ¬q</span> é V.",
   "trap": "E tem a primeira parte V (<span class=\"m\">¬r</span>) e a segunda F (p): é falsa.",
   "n": 94
  },
  {
   "sec": "Valores lógicos",
   "nivel": "Difícil",
   "stem": [
    "Considere que p é verdadeira, q é falsa e r é falsa, e analise os itens a seguir:",
    "I. <span class=\"m\">p ∧ ¬q</span> é verdadeira.",
    "II. <span class=\"m\">q → r</span> é falsa.",
    "III. <span class=\"m\">(p ∨ q) ↔ ¬r</span> é verdadeira."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em I e III.",
    "Apenas em II.",
    "Apenas em II e III.",
    "I, II e III."
   ],
   "ans": "B",
   "comment": "I: V ∧ V = V, certo. II: F → F = V, então o item está errado. III: p ∨ q é V e ¬r é V; V ↔ V = V, certo.",
   "trap": "Condicional com a primeira parte falsa é sempre verdadeiro.",
   "n": 95
  }
 ]
});
