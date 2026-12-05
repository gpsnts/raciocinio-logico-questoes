// Questões da Aula 1. Para criar outra aula, copie este arquivo e registre-o em index.html.
window.AULAS = window.AULAS || [];
window.AULAS.push({
 "id": "aula1",
 "titulo": "Aula 1 · Proposições, conectivos e tabela-verdade",
 "blocos": [
  "Proposições",
  "Conectivos",
  "Tradução",
  "Tabela-verdade"
 ],
 "questoes": [
  {
   "n": 1,
   "sec": "Proposições",
   "cmd": "Assinale a alternativa que apresenta uma sentença aberta.",
   "stem": [],
   "alts": [
    "7 + 3 = 11",
    "Existem livros raros no acervo.",
    "Ninguém devolveu o livro no prazo.",
    "x + 2 = 9",
    "0 · x = 4"
   ],
   "ans": "D",
   "comment": "Em D, o valor lógico depende de x. A e E são proposições falsas (E vira 0 = 4). B e C são proposições: \"existem\" e \"ninguém\" são quantificadores.",
   "trap": "A alternativa E tem x, mas qualquer valor de x dá 0 = 4: é uma proposição falsa."
  },
  {
   "n": 2,
   "sec": "Proposições",
   "cmd": "Assinale a alternativa que contém uma proposição.",
   "stem": [],
   "alts": [
    "Que acervo bem organizado!",
    "Devolva o livro até sexta-feira.",
    "O acervo da biblioteca possui mais de 5.000 títulos.",
    "Quantos livros foram emprestados hoje?",
    "Ele devolveu o livro no prazo."
   ],
   "ans": "C",
   "comment": "Só a alternativa C é uma frase declarativa que pode ser julgada como V ou F. A é exclamação, B é ordem, D é pergunta e E é sentença aberta: não sabemos quem é \"ele\".",
   "trap": "A alternativa E parece proposição, mas tem um sujeito indefinido."
  },
  {
   "n": 3,
   "sec": "Proposições",
   "cmd": "Quais frases são proposições simples?",
   "stem": [
    "I. A biblioteca abre aos sábados.",
    "II. O livro está na estante e está catalogado.",
    "III. Se chover, a feira do livro será adiada.",
    "IV. Porto Alegre é a capital do Rio Grande do Sul."
   ],
   "alts": [
    "Apenas I.",
    "Apenas I e IV.",
    "Apenas II e III.",
    "Apenas I, II e IV.",
    "I, II, III e IV."
   ],
   "ans": "B",
   "comment": "I e IV têm uma ideia só. II liga duas ideias com \"e\" (conjunção) e III liga duas ideias com \"se… então\" (condicional), então são compostas.",
   "trap": "Frase longa não é composta. O que define é o conectivo ligando duas ideias."
  },
  {
   "n": 4,
   "sec": "Proposições",
   "cmd": "Assinale a negação da proposição.",
   "stem": [
    "\"A temperatura do acervo está acima de 20 °C.\""
   ],
   "alts": [
    "A temperatura do acervo está abaixo de 20 °C.",
    "A temperatura do acervo não está acima de 20 °C.",
    "A temperatura do acervo é igual a 20 °C.",
    "A temperatura do acervo está acima de 25 °C.",
    "A temperatura do acervo não está abaixo de 20 °C."
   ],
   "ans": "B",
   "comment": "A negação só precisa tornar falso o que foi afirmado: \"não está acima de 20 °C\". Isso inclui estar abaixo e também estar exatamente em 20 °C.",
   "trap": "A alternativa A usa o \"antônimo\" e esquece o caso de ser exatamente 20 °C."
  },
  {
   "n": 5,
   "sec": "Proposições",
   "cmd": "Assinale a negação da proposição.",
   "stem": [
    "\"A bibliotecária afirmou que o livro foi devolvido.\""
   ],
   "alts": [
    "A bibliotecária afirmou que o livro não foi devolvido.",
    "A bibliotecária não afirmou que o livro foi devolvido.",
    "A bibliotecária negou que o livro foi devolvido.",
    "O livro não foi devolvido.",
    "A bibliotecária não afirmou que o livro não foi devolvido."
   ],
   "ans": "B",
   "comment": "Em frase com \"que\", nega-se o verbo principal (\"afirmou\"). Ela pode simplesmente não ter dito nada: por isso \"não afirmou\" é a negação.",
   "trap": "A alternativa A nega o verbo errado (o da oração com \"que\"). C troca por um antônimo."
  },
  {
   "n": 6,
   "sec": "Conectivos",
   "cmd": "Qual é o valor lógico de p ∧ q, ¬p ∧ q e p ∧ ¬q, nessa ordem?",
   "stem": [
    "p: \"o livro está na estante\" é <b>verdadeira</b>.",
    "q: \"o livro está catalogado\" é <b>falsa</b>."
   ],
   "alts": [
    "V, F, F",
    "F, F, V",
    "F, V, F",
    "V, V, F",
    "F, F, F"
   ],
   "ans": "B",
   "comment": "<span class=\"m\">p ∧ q</span> é F, porque q é falsa. <span class=\"m\">¬p ∧ q</span> é F, porque ¬p e q são falsas. <span class=\"m\">p ∧ ¬q</span> é V, porque p e ¬q são verdadeiras.",
   "trap": "Negue cada letra antes de aplicar o \"e\": ¬q é verdadeira."
  },
  {
   "n": 7,
   "sec": "Conectivos",
   "cmd": "Nessa situação, a proposição é:",
   "stem": [
    "\"Ou o usuário renova o empréstimo, ou devolve o livro.\"",
    "O usuário renovou o empréstimo e também devolveu o livro."
   ],
   "alts": [
    "verdadeira, pois ao menos uma das partes é verdadeira.",
    "falsa, pois as duas partes são verdadeiras.",
    "verdadeira, pois as duas partes são verdadeiras.",
    "falsa, pois as duas partes são falsas.",
    "impossível de avaliar."
   ],
   "ans": "B",
   "comment": "\"Ou… ou\" é disjunção exclusiva: só é verdadeira quando exatamente uma parte é verdadeira. Como o usuário renovou e devolveu, as duas partes são verdadeiras, então a proposição é falsa.",
   "trap": "A alternativa A seria a resposta para o \"ou\" simples (inclusivo)."
  },
  {
   "n": 8,
   "sec": "Conectivos",
   "cmd": "Essa proposição é FALSA quando:",
   "stem": [
    "\"Se o livro é raro, então ele não pode ser emprestado.\""
   ],
   "alts": [
    "o livro não é raro e pode ser emprestado.",
    "o livro não é raro e não pode ser emprestado.",
    "o livro é raro e não pode ser emprestado.",
    "o livro é raro e pode ser emprestado.",
    "em nenhum caso."
   ],
   "ans": "D",
   "comment": "O condicional só é falso quando a primeira parte é verdadeira e a segunda é falsa. Primeira parte V: o livro é raro. Segunda parte F: ele pode ser emprestado.",
   "trap": "As alternativas A e B têm o antecedente falso: nesse caso o condicional é sempre verdadeiro."
  },
  {
   "n": 9,
   "sec": "Conectivos",
   "cmd": "Sabendo que a proposição é FALSA, é correto afirmar que:",
   "stem": [
    "\"Se o usuário pagou a multa, então não está bloqueado.\""
   ],
   "alts": [
    "O usuário não pagou a multa.",
    "O usuário não está bloqueado.",
    "O usuário pagou a multa e está bloqueado.",
    "O usuário não pagou a multa e está bloqueado.",
    "O usuário não pagou a multa e não está bloqueado."
   ],
   "ans": "C",
   "comment": "Condicional falso só tem um caso: primeira parte V e segunda parte F. Então \"pagou a multa\" é V e \"não está bloqueado\" é F, ou seja, o usuário está bloqueado.",
   "trap": "Negar a segunda parte: \"não está bloqueado\" falso significa \"está bloqueado\"."
  },
  {
   "n": 10,
   "sec": "Conectivos",
   "cmd": "Assinale a proposição verdadeira.",
   "stem": [
    "p é <b>verdadeira</b> e q é <b>falsa</b>."
   ],
   "alts": [
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">p ↔ q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">¬p ∨ q</span>"
   ],
   "ans": "D",
   "comment": "<span class=\"m\">q → p</span> tem antecedente falso (q é F), então é verdadeira. As outras dão F: <span class=\"m\">p → q</span> é V → F; <span class=\"m\">p ↔ q</span> tem valores diferentes; <span class=\"m\">p ∧ q</span> tem uma parte F; <span class=\"m\">¬p ∨ q</span> é F ∨ F.",
   "trap": "p → q e q → p não são a mesma coisa: a ordem muda o resultado."
  },
  {
   "n": 11,
   "sec": "Tradução",
   "cmd": "A proposição ¬p ∧ ¬q corresponde a:",
   "stem": [
    "p: O usuário devolveu o livro.",
    "q: O usuário pagou a multa."
   ],
   "alts": [
    "O usuário não devolveu o livro ou não pagou a multa.",
    "O usuário não devolveu o livro e não pagou a multa.",
    "Não é verdade que o usuário devolveu o livro e pagou a multa.",
    "Se o usuário não devolveu o livro, então não pagou a multa.",
    "O usuário devolveu o livro ou pagou a multa."
   ],
   "ans": "B",
   "comment": "<span class=\"m\">¬p</span> = \"não devolveu o livro\", <span class=\"m\">¬q</span> = \"não pagou a multa\", e <span class=\"m\">∧</span> = \"e\". A alternativa C é <span class=\"m\">¬(p ∧ q)</span>, que é outra proposição.",
   "trap": "Negar cada parte (B) é diferente de negar a frase inteira (C)."
  },
  {
   "n": 12,
   "sec": "Tradução",
   "cmd": "A frase equivale a:",
   "stem": [
    "\"Ter carteirinha é condição necessária para o usuário retirar livros.\""
   ],
   "alts": [
    "Se o usuário tem carteirinha, então retira livros.",
    "Se o usuário retira livros, então tem carteirinha.",
    "O usuário retira livros se, e somente se, tem carteirinha.",
    "O usuário tem carteirinha e retira livros.",
    "Se o usuário não retira livros, então não tem carteirinha."
   ],
   "ans": "B",
   "comment": "A condição necessária fica depois da seta. Ter carteirinha é necessário, então: retira livros → tem carteirinha.",
   "trap": "A alternativa A inverte a seta: ela trata a carteirinha como condição suficiente."
  },
  {
   "n": 13,
   "sec": "Tradução",
   "cmd": "A frase é representada por:",
   "stem": [
    "p: A biblioteca empresta o livro.",
    "q: O usuário apresenta a carteirinha.",
    "\"A biblioteca empresta o livro somente se o usuário apresenta a carteirinha.\""
   ],
   "alts": [
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">p ↔ q</span>",
    "<span class=\"m\">p ∨ q</span>"
   ],
   "ans": "C",
   "comment": "\"p somente se q\" é condicional: se a biblioteca empresta, então o usuário apresentou a carteirinha. A ordem é p → q.",
   "trap": "A alternativa D usa ↔, mas a frase não tem \"se, e somente se\"."
  },
  {
   "n": 14,
   "sec": "Tradução",
   "cmd": "Sem parênteses, a proposição p ∧ q → r deve ser lida como:",
   "stem": [],
   "alts": [
    "<span class=\"m\">p ∧ (q → r)</span>",
    "<span class=\"m\">(p ∧ q) → r</span>",
    "<span class=\"m\">p → (q ∧ r)</span>",
    "<span class=\"m\">¬(p ∧ q) → r</span>",
    "<span class=\"m\">(p → r) ∧ q</span>"
   ],
   "ans": "B",
   "comment": "O \"e\" tem prioridade sobre o \"se… então\". Por isso <span class=\"m\">p ∧ q</span> se forma primeiro, e o resultado é o antecedente do condicional.",
   "trap": "A alternativa A aplica a seta primeiro, contrariando a ordem."
  },
  {
   "n": 15,
   "sec": "Tradução",
   "cmd": "A frase é representada por:",
   "stem": [
    "p: Chove.   q: A feira é adiada.   r: O museu fecha.",
    "\"Se chove, então a feira é adiada, e o museu fecha.\""
   ],
   "alts": [
    "<span class=\"m\">p → (q ∧ r)</span>",
    "<span class=\"m\">(p → q) ∧ r</span>",
    "<span class=\"m\">p ∧ (q → r)</span>",
    "<span class=\"m\">(p ∧ q) → r</span>",
    "<span class=\"m\">p → (q ∨ r)</span>"
   ],
   "ans": "B",
   "comment": "A vírgula antes de \"e o museu fecha\" fecha o bloco do condicional. Primeiro se monta p → q; depois ele se liga a r pelo \"e\".",
   "trap": "Sem a vírgula, a ordem de precedência daria p → (q ∧ r), a alternativa A."
  },
  {
   "n": 16,
   "sec": "Tradução",
   "cmd": "Assinale a representação correta da frase.",
   "stem": [
    "p: Hoje é feriado.",
    "q: A biblioteca abre.",
    "\"A biblioteca não abre se, e somente se, hoje é feriado.\""
   ],
   "alts": [
    "<span class=\"m\">¬q → p</span>",
    "<span class=\"m\">p ↔ ¬q</span>",
    "<span class=\"m\">p → ¬q</span>",
    "<span class=\"m\">¬q ∧ p</span>",
    "<span class=\"m\">q ↔ p</span>"
   ],
   "ans": "B",
   "comment": "\"A biblioteca não abre\" é <span class=\"m\">¬q</span> e \"se, e somente se\" é <span class=\"m\">↔</span>. A frase é <span class=\"m\">¬q ↔ p</span>, que é o mesmo que <span class=\"m\">p ↔ ¬q</span>: no bicondicional, a ordem não muda o valor.",
   "trap": "A e C usam →, mas a frase pede ↔. E esquece a negação."
  },
  {
   "n": 17,
   "sec": "Tabela-verdade",
   "cmd": "Quantas linhas tem a tabela-verdade dessa proposição?",
   "stem": [
    "<span class=\"m\">[(p ∧ q) → r] ∨ (p → ¬q)</span>"
   ],
   "alts": [
    "4",
    "6",
    "8",
    "16",
    "32"
   ],
   "ans": "C",
   "comment": "As letras diferentes são p, q e r: n = 3. Então são 2³ = 8 linhas. Não importa que p e q apareçam mais de uma vez.",
   "trap": "Contar 5 ocorrências de letras levaria a 32 linhas."
  },
  {
   "n": 18,
   "sec": "Tabela-verdade",
   "cmd": "A sequência da última coluna, de cima para baixo, é:",
   "stem": [
    "Monte a tabela-verdade de <span class=\"m\">p → ¬q</span>, com as linhas na ordem VV, VF, FV, FF."
   ],
   "alts": [
    "V – V – V – F",
    "F – V – V – V",
    "V – F – V – V",
    "F – F – V – V",
    "V – F – F – V"
   ],
   "ans": "B",
   "comment": "<span class=\"m\">¬q</span> vale F, V, F, V. O condicional só é falso com antecedente V e consequente F: isso só acontece na 1ª linha (p = V, <span class=\"m\">¬q</span> = F). As outras dão V.",
   "trap": ""
  },
  {
   "n": 19,
   "sec": "Tabela-verdade",
   "cmd": "Assinale a proposição que é uma tautologia.",
   "stem": [],
   "alts": [
    "<span class=\"m\">p ∧ ¬p</span>",
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">p ∨ ¬p</span>",
    "<span class=\"m\">p ↔ ¬p</span>",
    "<span class=\"m\">p ∧ q</span>"
   ],
   "ans": "C",
   "comment": "<span class=\"m\">p ∨ ¬p</span> é sempre V: ou p é verdadeira, ou ¬p é. A e D são contradições (sempre F). B e E são contingências.",
   "trap": "A e D também têm resultado fixo, mas sempre F: são contradições."
  }
 ]
});
