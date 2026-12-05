// Questões da Aula 1. Para criar outra aula, copie este arquivo e registre-o em index.html.
// Campo opcional "tabela": {vars: ['p','q'], cols: ['¬q', 'p → ¬q'], legenda: '...'} cria uma tabela-verdade digitável.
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
   "sec": "Proposições",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que NÃO apresenta uma proposição.",
   "stem": [],
   "alts": [
    "A biblioteca fecha às 18 horas.",
    "2 + 2 = 5",
    "Feche a porta da sala de leitura.",
    "Porto Alegre fica no Rio Grande do Sul.",
    "O livro não está na estante."
   ],
   "ans": "C",
   "comment": "C é uma ordem (frase imperativa): não dá para dizer se é verdadeira ou falsa. As demais são declarativas e têm valor lógico.",
   "trap": "B é falsa, mas continua sendo proposição. Proposição não precisa ser verdadeira.",
   "n": 1
  },
  {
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
   "trap": "A alternativa E parece proposição, mas tem um sujeito indefinido.",
   "nivel": "Fácil",
   "n": 2
  },
  {
   "sec": "Proposições",
   "nivel": "Fácil",
   "cmd": "Assinale a negação da proposição.",
   "stem": [
    "\"O livro está na estante.\""
   ],
   "alts": [
    "O livro está em outra estante.",
    "Não é verdade que o livro está na estante.",
    "O livro está na biblioteca.",
    "O livro nunca esteve na estante.",
    "O livro está emprestado."
   ],
   "ans": "B",
   "comment": "Negar é inverter o valor lógico da frase inteira. \"Não é verdade que…\" faz isso sem acrescentar informação.",
   "trap": "A, D e E acrescentam informação nova. A negação só diz que a frase original é falsa.",
   "n": 3
  },
  {
   "sec": "Proposições",
   "nivel": "Fácil",
   "cmd": "O princípio segundo o qual uma proposição não pode ser verdadeira e falsa ao mesmo tempo é o princípio:",
   "stem": [],
   "alts": [
    "da identidade.",
    "da não contradição.",
    "do terceiro excluído.",
    "da equivalência.",
    "da dupla negação."
   ],
   "ans": "B",
   "comment": "Não contradição: nada é V e F ao mesmo tempo. Identidade: o que é V continua V. Terceiro excluído: ou é V, ou é F, sem terceira opção.",
   "trap": "Terceiro excluído fala em \"não existe um terceiro valor\". Não confundir com \"não ser V e F juntos\".",
   "n": 4
  },
  {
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
   "trap": "A alternativa E tem x, mas qualquer valor de x dá 0 = 4: é uma proposição falsa.",
   "nivel": "Médio",
   "n": 5
  },
  {
   "sec": "Proposições",
   "nivel": "Médio",
   "cmd": "Quantas das frases abaixo são proposições?",
   "stem": [
    "I. Que livro interessante!",
    "II. x é maior que 10.",
    "III. Todo livro do acervo tem código.",
    "IV. Ela emprestou o livro.",
    "V. 7 é um número par."
   ],
   "alts": [
    "1",
    "2",
    "3",
    "4",
    "5"
   ],
   "ans": "B",
   "comment": "Só III e V. III é proposição porque o \"todo\" fecha a sentença. V é proposição falsa. I é exclamação, II depende de x e IV depende de quem é \"ela\".",
   "trap": "Pronome sem referência (\"ela\") funciona como variável: a frase vira sentença aberta.",
   "n": 6
  },
  {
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
   "trap": "Frase longa não é composta. O que define é o conectivo ligando duas ideias.",
   "nivel": "Médio",
   "n": 7
  },
  {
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
   "trap": "A alternativa A usa o \"antônimo\" e esquece o caso de ser exatamente 20 °C.",
   "nivel": "Médio",
   "n": 8
  },
  {
   "sec": "Proposições",
   "nivel": "Médio",
   "cmd": "Considere p: \"O acervo foi catalogado.\" A proposição <span class=\"m\">¬¬¬p</span> tem sempre o mesmo valor lógico de:",
   "stem": [],
   "alts": [
    "<span class=\"m\">p</span>",
    "<span class=\"m\">¬p</span>",
    "uma proposição sempre verdadeira.",
    "uma proposição sempre falsa.",
    "nenhuma das anteriores, pois depende de outra proposição."
   ],
   "ans": "B",
   "comment": "Cada negação inverte o valor. Três negações (número ímpar) equivalem a uma: <span class=\"m\">¬¬¬p</span> tem o valor de <span class=\"m\">¬p</span>.",
   "trap": "Número par de negações volta ao original; número ímpar vira a negação.",
   "n": 9
  },
  {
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
   "trap": "A alternativa A nega o verbo errado (o da oração com \"que\"). C troca por um antônimo.",
   "nivel": "Difícil",
   "n": 10
  },
  {
   "sec": "Proposições",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa em que as DUAS frases são proposições.",
   "stem": [],
   "alts": [
    "\"Leia o edital.\" / \"O edital saiu.\"",
    "\"x + 1 = 5\" / \"Ninguém faltou à aula.\"",
    "\"O acervo tem 3.000 livros.\" / \"Existe livro sem código no acervo.\"",
    "\"Esta frase é falsa.\" / \"A biblioteca abre aos domingos.\"",
    "\"Que prova difícil!\" / \"A prova tem 40 questões.\""
   ],
   "ans": "C",
   "comment": "Em C, as duas são declarativas e têm valor lógico. \"Existe\" é quantificador e fecha a sentença. Em A há uma ordem, em B uma sentença aberta, em D um paradoxo e em E uma exclamação.",
   "trap": "O paradoxo \"Esta frase é falsa\" não pode ser V nem F, então não é proposição.",
   "n": 11
  },
  {
   "sec": "Proposições",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição COMPOSTA.",
   "stem": [],
   "alts": [
    "A sala de leitura e estudo fica no térreo.",
    "A biblioteca abre cedo e fecha tarde.",
    "O catálogo de livros raros foi atualizado ontem à tarde.",
    "Não é permitido comer no acervo.",
    "O leitor que devolveu o livro pagou a multa."
   ],
   "ans": "B",
   "comment": "Em B, o \"e\" liga duas ideias completas: \"a biblioteca abre cedo\" e \"a biblioteca fecha tarde\". Em A, o \"e\" só junta nomes de uma mesma sala: é uma ideia só.",
   "trap": "\"Não\" é negação, não é conectivo: D continua simples. E frase longa (C e E) não vira composta.",
   "n": 12
  },
  {
   "sec": "Conectivos",
   "nivel": "Fácil",
   "cmd": "A proposição <span class=\"m\">p ∧ q</span> é verdadeira quando:",
   "stem": [],
   "alts": [
    "pelo menos uma das partes é verdadeira.",
    "as duas partes são verdadeiras.",
    "as duas partes são falsas.",
    "p é verdadeira e q é falsa.",
    "as partes têm valores diferentes."
   ],
   "ans": "B",
   "comment": "A conjunção (\"e\") exige tudo: só é V quando p e q são V.",
   "trap": "A descreve o \"ou\", e E descreve o \"ou… ou\".",
   "n": 13
  },
  {
   "sec": "Conectivos",
   "nivel": "Fácil",
   "cmd": "A proposição <span class=\"m\">p ∨ q</span> é falsa somente quando:",
   "stem": [],
   "alts": [
    "p e q são verdadeiras.",
    "p é verdadeira e q é falsa.",
    "p é falsa e q é verdadeira.",
    "p e q são falsas.",
    "nunca, pois é sempre verdadeira."
   ],
   "ans": "D",
   "comment": "Para o \"ou\" basta uma parte V. Ele só é F quando nenhuma parte é V.",
   "trap": "Na linha VV o \"ou\" inclusivo é V. O exclusivo é que seria F.",
   "n": 14
  },
  {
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
   "trap": "Negue cada letra antes de aplicar o \"e\": ¬q é verdadeira.",
   "nivel": "Fácil",
   "n": 15
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "cmd": "Sabe-se que a proposição abaixo é FALSA. Então:",
   "stem": [
    "\"O livro está emprestado ou está na estante.\""
   ],
   "alts": [
    "o livro está emprestado.",
    "o livro está na estante.",
    "o livro não está emprestado e não está na estante.",
    "o livro está emprestado e está na estante.",
    "o livro não está emprestado, mas está na estante."
   ],
   "ans": "C",
   "comment": "O \"ou\" só é falso quando as duas partes são falsas. Então \"está emprestado\" é F e \"está na estante\" é F.",
   "trap": "",
   "n": 16
  },
  {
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
   "trap": "A alternativa A seria a resposta para o \"ou\" simples (inclusivo).",
   "nivel": "Médio",
   "n": 17
  },
  {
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
   "trap": "As alternativas A e B têm o antecedente falso: nesse caso o condicional é sempre verdadeiro.",
   "nivel": "Médio",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "¬q",
     "p → ¬q"
    ],
    "legenda": "p: o livro é raro.   q: o livro pode ser emprestado.   A frase é p → ¬q."
   },
   "n": 18
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "cmd": "Hoje é terça-feira e a biblioteca está fechada. Então a proposição é:",
   "stem": [
    "\"Se hoje é domingo, então a biblioteca está fechada.\""
   ],
   "alts": [
    "falsa, pois hoje não é domingo.",
    "verdadeira, pois a primeira parte é falsa.",
    "falsa, pois a biblioteca deveria estar aberta.",
    "verdadeira, pois as duas partes são verdadeiras.",
    "impossível de avaliar."
   ],
   "ans": "B",
   "comment": "A primeira parte (\"hoje é domingo\") é F. Condicional com a primeira parte falsa é sempre verdadeiro: a promessa não foi quebrada.",
   "trap": "A é o erro mais comum: achar que a primeira parte falsa torna o condicional falso.",
   "n": 19
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "cmd": "A biblioteca não abriu, mas havia funcionário. Então a proposição é:",
   "stem": [
    "\"A biblioteca abre se, e somente se, há funcionário.\""
   ],
   "alts": [
    "verdadeira, pois uma das partes é falsa.",
    "falsa, pois as partes têm valores diferentes.",
    "verdadeira, pois as partes têm valores diferentes.",
    "falsa, pois as duas partes são falsas.",
    "verdadeira, pois o bicondicional é sempre verdadeiro."
   ],
   "ans": "B",
   "comment": "\"Abre\" é F e \"há funcionário\" é V. O bicondicional só é V quando as partes têm o mesmo valor, então aqui é F.",
   "trap": "",
   "n": 20
  },
  {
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
   "trap": "p → q e q → p não são a mesma coisa: a ordem muda o resultado.",
   "nivel": "Médio",
   "n": 21
  },
  {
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
   "trap": "Negar a segunda parte: \"não está bloqueado\" falso significa \"está bloqueado\".",
   "nivel": "Difícil",
   "n": 22
  },
  {
   "sec": "Conectivos",
   "nivel": "Difícil",
   "cmd": "Quantas das proposições abaixo são verdadeiras?",
   "stem": [
    "p é <b>verdadeira</b>, q é <b>falsa</b> e r é <b>verdadeira</b>.",
    "I. <span class=\"m\">p ∧ r</span>",
    "II. <span class=\"m\">q ∨ r</span>",
    "III. <span class=\"m\">p → q</span>",
    "IV. <span class=\"m\">q → r</span>",
    "V. <span class=\"m\">p ↔ q</span>"
   ],
   "alts": [
    "1",
    "2",
    "3",
    "4",
    "5"
   ],
   "ans": "C",
   "comment": "I: V ∧ V = V. II: F ∨ V = V. III: V → F = F. IV: F → V = V. V: V ↔ F = F. São três verdadeiras: I, II e IV.",
   "trap": "Em IV a primeira parte (q) é falsa, então o condicional é verdadeiro.",
   "n": 23
  },
  {
   "sec": "Conectivos",
   "nivel": "Difícil",
   "cmd": "Sabe-se que as duas proposições abaixo têm os valores indicados. Então, necessariamente:",
   "stem": [
    "<span class=\"m\">p ∧ q</span> é <b>falsa</b>.",
    "<span class=\"m\">p ∨ q</span> é <b>verdadeira</b>."
   ],
   "alts": [
    "p e q são verdadeiras.",
    "p e q são falsas.",
    "p e q têm valores lógicos diferentes.",
    "p é verdadeira.",
    "q é verdadeira."
   ],
   "ans": "C",
   "comment": "<span class=\"m\">p ∨ q</span> V exclui a linha FF. <span class=\"m\">p ∧ q</span> F exclui a linha VV. Sobram VF e FV: as partes têm valores diferentes, mas não dá para saber qual é a verdadeira.",
   "trap": "D e E podem acontecer, mas não necessariamente. A tabela mostra as duas linhas possíveis.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p ∧ q",
     "p ∨ q"
    ]
   },
   "n": 24
  },
  {
   "sec": "Tradução",
   "nivel": "Fácil",
   "cmd": "Considere p: \"A biblioteca está aberta\" e q: \"O leitor estuda\". A proposição <span class=\"m\">p ∧ q</span> corresponde a:",
   "stem": [],
   "alts": [
    "Se a biblioteca está aberta, então o leitor estuda.",
    "A biblioteca está aberta e o leitor estuda.",
    "A biblioteca está aberta ou o leitor estuda.",
    "A biblioteca está aberta se, e somente se, o leitor estuda.",
    "A biblioteca não está aberta e o leitor estuda."
   ],
   "ans": "B",
   "comment": "<span class=\"m\">∧</span> é o \"e\". Basta trocar as letras pelas frases.",
   "trap": "",
   "n": 25
  },
  {
   "sec": "Tradução",
   "nivel": "Fácil",
   "cmd": "A frase é representada por:",
   "stem": [
    "p: O leitor estuda.   q: O leitor leva o livro.",
    "\"O leitor estuda, mas não leva o livro.\""
   ],
   "alts": [
    "<span class=\"m\">p ∨ ¬q</span>",
    "<span class=\"m\">p ∧ ¬q</span>",
    "<span class=\"m\">p → ¬q</span>",
    "<span class=\"m\">¬p ∧ q</span>",
    "<span class=\"m\">p ↔ ¬q</span>"
   ],
   "ans": "B",
   "comment": "\"Mas\" tem o mesmo valor lógico do \"e\". A segunda parte é negativa: ¬q.",
   "trap": "\"Mas\", \"porém\", \"contudo\" e \"embora\" são conjunção.",
   "n": 26
  },
  {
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
   "trap": "Negar cada parte (B) é diferente de negar a frase inteira (C).",
   "nivel": "Fácil",
   "n": 27
  },
  {
   "sec": "Tradução",
   "nivel": "Fácil",
   "cmd": "A frase é representada por:",
   "stem": [
    "p: Chove.   q: A feira do livro é adiada.",
    "\"Quando chove, a feira do livro é adiada.\""
   ],
   "alts": [
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">p ↔ q</span>",
    "<span class=\"m\">¬p → ¬q</span>"
   ],
   "ans": "C",
   "comment": "\"Quando p, q\" é um condicional disfarçado: p → q. A condição (chover) vem primeiro.",
   "trap": "",
   "n": 28
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "A frase é representada por:",
   "stem": [
    "p: O usuário paga multa.   q: O usuário perde a carteirinha.",
    "\"O usuário não paga multa nem perde a carteirinha.\""
   ],
   "alts": [
    "<span class=\"m\">¬p ∨ ¬q</span>",
    "<span class=\"m\">¬p ∧ ¬q</span>",
    "<span class=\"m\">¬(p ∧ q)</span>",
    "<span class=\"m\">¬p → ¬q</span>",
    "<span class=\"m\">¬p ∧ q</span>"
   ],
   "ans": "B",
   "comment": "\"Nem\" quer dizer \"e não\". A frase diz duas coisas: não paga multa (¬p) e não perde a carteirinha (¬q).",
   "trap": "<span class=\"m\">¬(p ∧ q)</span> é \"não é verdade que paga multa e perde a carteirinha\", que é outra frase.",
   "n": 29
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "A frase é representada por:",
   "stem": [
    "p: O livro é emprestado.   q: O usuário tem carteirinha.",
    "\"O livro é emprestado, pois o usuário tem carteirinha.\""
   ],
   "alts": [
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">p ↔ q</span>",
    "<span class=\"m\">¬q → ¬p</span>"
   ],
   "ans": "B",
   "comment": "\"A, pois B\" é condicional com a causa depois: B → A. Aqui a condição é ter carteirinha (q), então fica q → p.",
   "trap": "Com \"pois\" e \"porque\", a condição aparece depois na frase, mas vem primeiro no símbolo.",
   "n": 30
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "A frase é representada por:",
   "stem": [
    "p: O candidato é aprovado.   q: O candidato é nomeado.",
    "\"Ser aprovado é condição suficiente para o candidato ser nomeado.\""
   ],
   "alts": [
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">p ↔ q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">¬p → ¬q</span>"
   ],
   "ans": "B",
   "comment": "\"p é condição suficiente para q\" é p → q. Lembre: o SE aponta para o Suficiente.",
   "trap": "",
   "n": 31
  },
  {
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
   "trap": "A alternativa A inverte a seta: ela trata a carteirinha como condição suficiente.",
   "nivel": "Médio",
   "n": 32
  },
  {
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
   "trap": "A alternativa D usa ↔, mas a frase não tem \"se, e somente se\".",
   "nivel": "Médio",
   "n": 33
  },
  {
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
   "trap": "A e C usam →, mas a frase pede ↔. E esquece a negação.",
   "nivel": "Médio",
   "n": 34
  },
  {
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
   "trap": "A alternativa A aplica a seta primeiro, contrariando a ordem.",
   "nivel": "Médio",
   "n": 35
  },
  {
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
   "trap": "Sem a vírgula, a ordem de precedência daria p → (q ∧ r), a alternativa A.",
   "nivel": "Difícil",
   "n": 36
  },
  {
   "sec": "Tradução",
   "nivel": "Difícil",
   "cmd": "Considere p: \"O leitor tem carteirinha\", q: \"O leitor retira livros\" e r: \"O leitor paga multa\". A proposição <span class=\"m\">¬p ∨ q → r</span> corresponde a:",
   "stem": [],
   "alts": [
    "Se o leitor não tem carteirinha ou retira livros, então paga multa.",
    "O leitor não tem carteirinha, ou, se retira livros, então paga multa.",
    "Não é verdade que, se o leitor tem carteirinha ou retira livros, então paga multa.",
    "Se o leitor não tem carteirinha, então retira livros ou paga multa.",
    "O leitor não tem carteirinha ou retira livros, e paga multa."
   ],
   "ans": "A",
   "comment": "Pela precedência, o ¬ vale só para p, o ∨ vem antes do →. A leitura é <span class=\"m\">(¬p ∨ q) → r</span>: \"se (não tem carteirinha ou retira livros), então paga multa\".",
   "trap": "O ¬ não alcança a frase toda: C nega tudo e está errada.",
   "n": 37
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Fácil",
   "cmd": "Quantas linhas tem a tabela-verdade de <span class=\"m\">p ∧ q</span>?",
   "stem": [],
   "alts": [
    "2",
    "4",
    "6",
    "8",
    "16"
   ],
   "ans": "B",
   "comment": "São 2 letras diferentes: 2² = 4 linhas.",
   "trap": "",
   "n": 38
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Fácil",
   "cmd": "Quantas linhas tem a tabela-verdade dessa proposição?",
   "stem": [
    "<span class=\"m\">¬p ∨ (q → ¬p)</span>"
   ],
   "alts": [
    "2",
    "3",
    "4",
    "6",
    "8"
   ],
   "ans": "C",
   "comment": "Contam só as letras diferentes: p e q. Então 2² = 4 linhas, mesmo com p aparecendo duas vezes.",
   "trap": "A negação e a repetição de p não aumentam o número de linhas.",
   "n": 39
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Fácil",
   "cmd": "Na tabela-verdade de p, q e r montada na ordem usual, a coluna de q, de cima para baixo, é:",
   "stem": [],
   "alts": [
    "V V V V F F F F",
    "V V F F V V F F",
    "V F V F V F V F",
    "V F F V V F F V",
    "V V V F F F V V"
   ],
   "ans": "B",
   "comment": "Com 8 linhas: p alterna de 4 em 4, q de 2 em 2 e r de 1 em 1.",
   "trap": "A é a coluna de p e C é a coluna de r.",
   "n": 40
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Médio",
   "cmd": "A sequência da última coluna, de cima para baixo, é:",
   "stem": [
    "Monte a tabela-verdade de <span class=\"m\">p ∨ ¬q</span>, com as linhas na ordem VV, VF, FV, FF."
   ],
   "alts": [
    "V – V – F – V",
    "V – F – V – V",
    "F – V – V – V",
    "V – V – V – F",
    "F – F – V – F"
   ],
   "ans": "A",
   "comment": "Monte a coluna de ¬q (F, V, F, V) e faça o \"ou\" com p. Só dá F quando p e ¬q são F, na linha FV.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "¬q",
     "p ∨ ¬q"
    ]
   },
   "n": 41
  },
  {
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
   "trap": "",
   "nivel": "Médio",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "¬q",
     "p → ¬q"
    ]
   },
   "n": 42
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Médio",
   "cmd": "A sequência da última coluna, de cima para baixo, é:",
   "stem": [
    "Monte a tabela-verdade de <span class=\"m\">¬p ↔ q</span>, com as linhas na ordem VV, VF, FV, FF."
   ],
   "alts": [
    "V – F – F – V",
    "F – V – V – F",
    "F – F – V – V",
    "V – V – F – F",
    "F – V – F – V"
   ],
   "ans": "B",
   "comment": "¬p é F, F, V, V. O bicondicional é V quando ¬p e q são iguais: linhas VF (F e F) e FV (V e V).",
   "trap": "A seria a resposta de p ↔ q, sem a negação.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "¬p",
     "¬p ↔ q"
    ]
   },
   "n": 43
  },
  {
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
   "trap": "Contar 5 ocorrências de letras levaria a 32 linhas.",
   "nivel": "Médio",
   "n": 44
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Médio",
   "cmd": "Assinale a proposição que é uma contradição.",
   "stem": [],
   "alts": [
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">p ↔ p</span>",
    "<span class=\"m\">¬p ∧ p</span>",
    "<span class=\"m\">p → ¬p</span>",
    "<span class=\"m\">q ∨ ¬q</span>"
   ],
   "ans": "C",
   "comment": "Contradição é falsa em todas as linhas. Em ¬p ∧ p, as partes nunca são V juntas.",
   "trap": "p → ¬p é contingência: é V quando p é F.",
   "tabela": {
    "vars": [
     "p"
    ],
    "cols": [
     "¬p",
     "¬p ∧ p"
    ]
   },
   "n": 45
  },
  {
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
   "trap": "A e D também têm resultado fixo, mas sempre F: são contradições.",
   "nivel": "Médio",
   "n": 46
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Difícil",
   "cmd": "Em quantas linhas da tabela-verdade dessa proposição ela é FALSA?",
   "stem": [
    "<span class=\"m\">(p ∧ q) → r</span>"
   ],
   "alts": [
    "0",
    "1",
    "2",
    "3",
    "4"
   ],
   "ans": "B",
   "comment": "O condicional só é F quando a primeira parte é V e a segunda é F. p ∧ q só é V na linha em que p e q são V, e é preciso r F: só a linha VVF.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q",
     "r"
    ],
    "cols": [
     "p ∧ q",
     "(p ∧ q) → r"
    ]
   },
   "n": 47
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Difícil",
   "cmd": "A proposição é:",
   "stem": [
    "<span class=\"m\">(p ∧ q) → p</span>"
   ],
   "alts": [
    "uma tautologia.",
    "uma contradição.",
    "uma contingência, falsa só quando p é falsa.",
    "uma contingência, falsa só quando q é falsa.",
    "uma contingência, verdadeira só quando p e q são verdadeiras."
   ],
   "ans": "A",
   "comment": "Sempre que p ∧ q é V, p também é V, então o condicional nunca quebra a promessa. É V em todas as linhas.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p ∧ q",
     "(p ∧ q) → p"
    ]
   },
   "n": 48
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Difícil",
   "cmd": "A proposição é:",
   "stem": [
    "<span class=\"m\">(p → q) ∧ (p ∧ ¬q)</span>"
   ],
   "alts": [
    "uma tautologia.",
    "uma contradição.",
    "uma contingência, verdadeira só na linha VV.",
    "uma contingência, verdadeira só na linha VF.",
    "uma contingência, falsa só na linha VF."
   ],
   "ans": "B",
   "comment": "p → q só é F na linha VF. p ∧ ¬q só é V na linha VF. Para o \"e\" ser V, as duas teriam que ser V na mesma linha, o que nunca acontece.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p → q",
     "¬q",
     "p ∧ ¬q",
     "(p → q) ∧ (p ∧ ¬q)"
    ]
   },
   "n": 49
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Difícil",
   "cmd": "A sequência da última coluna, de cima para baixo (VVV, VVF, …, FFF), é:",
   "stem": [
    "Monte a tabela-verdade de <span class=\"m\">p ∨ q → r</span>."
   ],
   "alts": [
    "V F V F V F V V",
    "V F V F V F F F",
    "V V V F V F V V",
    "F V F V F V V V",
    "V F V F V F V F"
   ],
   "ans": "A",
   "comment": "Pela precedência, é (p ∨ q) → r. p ∨ q só é F nas duas últimas linhas, e ali o condicional é V. Nas outras, o resultado copia r: V, F, V, F, V, F.",
   "trap": "E esquece que, nas linhas FFV e FFF, a primeira parte é F e o condicional é V.",
   "tabela": {
    "vars": [
     "p",
     "q",
     "r"
    ],
    "cols": [
     "p ∨ q",
     "p ∨ q → r"
    ]
   },
   "n": 50
  }
 ]
});
