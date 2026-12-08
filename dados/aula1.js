// Questões da Aula 1 no formato da Fundação La Salle: texto-base primeiro, comando por último.
// "formato": "banca" faz o site mostrar o texto antes do comando.
window.AULAS = window.AULAS || [];
window.AULAS.push({
 "id": "aula1",
 "titulo": "Aula 1 · Proposições, conectivos e tabela-verdade",
 "formato": "banca",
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
   "cmd": "Com base nessa definição, assinale a alternativa que NÃO apresenta uma proposição:",
   "stem": [
    "Na lógica proposicional, proposição é toda sentença declarativa que pode ser classificada como verdadeira ou falsa, mas não como ambas."
   ],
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
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma proposição:",
   "stem": [],
   "alts": [
    "Como se chama o novo bibliotecário?",
    "Organize os livros por assunto.",
    "A biblioteca municipal tem duas salas de leitura.",
    "Que silêncio agradável!",
    "Ele trabalha no turno da noite."
   ],
   "ans": "C",
   "comment": "Só C é declarativa e pode ser julgada como V ou F. A é pergunta, B é ordem, D é exclamação e E é sentença aberta: não sabemos quem é \"ele\".",
   "trap": "E parece proposição, mas o sujeito \"ele\" é indefinido.",
   "n": 2
  },
  {
   "sec": "Proposições",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"O livro está na estante.\""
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
   "cmd": "Entre os princípios fundamentais da lógica clássica, aquele segundo o qual uma proposição não pode ser verdadeira e falsa ao mesmo tempo é o princípio:",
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
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma proposição:",
   "stem": [],
   "alts": [
    "Quantos livros há no acervo?",
    "Devolva o livro amanhã.",
    "O acervo possui livros em braile.",
    "Que bela coleção!",
    "Tomara que a biblioteca abra no feriado."
   ],
   "ans": "C",
   "comment": "Só C é declarativa e pode ser julgada V ou F. A é pergunta, B é ordem, D é exclamação e E expressa um desejo.",
   "trap": "Frases de desejo (\"tomara que…\") também não são proposições.",
   "n": 5
  },
  {
   "sec": "Proposições",
   "nivel": "Fácil",
   "cmd": "Entre os princípios fundamentais da lógica clássica, aquele segundo o qual toda proposição é verdadeira ou falsa, não havendo uma terceira possibilidade, é o princípio:",
   "stem": [],
   "alts": [
    "da identidade.",
    "da não contradição.",
    "do terceiro excluído.",
    "da dupla negação.",
    "da equivalência."
   ],
   "ans": "C",
   "comment": "Terceiro excluído: só existem dois valores, V ou F. Não há um \"meio-termo\".",
   "trap": "Não contradição é outra ideia: não ser V e F ao mesmo tempo.",
   "n": 6
  },
  {
   "sec": "Proposições",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma sentença aberta:",
   "stem": [],
   "alts": [
    "10 − 4 = 6",
    "Algum leitor pediu o livro de volta.",
    "y − 3 = 12",
    "Nenhum livro está rasgado.",
    "x + 1 = x + 2"
   ],
   "ans": "C",
   "comment": "Em C, o valor lógico depende de y. A é proposição verdadeira e E é proposição falsa (vira 1 = 2 para qualquer x). B e D são proposições: \"algum\" e \"nenhum\" são quantificadores.",
   "trap": "E tem x, mas o resultado não muda com x: é sempre falsa, então é proposição.",
   "n": 7
  },
  {
   "sec": "Proposições",
   "nivel": "Médio",
   "cmd": "O número de frases que são proposições é:",
   "stem": [
    "Analise as frases a seguir:",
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
   "n": 8
  },
  {
   "sec": "Proposições",
   "nivel": "Médio",
   "cmd": "São proposições compostas:",
   "stem": [
    "Analise as proposições a seguir:",
    "I. O acervo foi digitalizado.",
    "II. Se o sistema cair, os empréstimos são suspensos.",
    "III. A sala de estudos é ampla e bem iluminada.",
    "IV. O livro mais antigo do acervo é de 1890."
   ],
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em II e III.",
    "Apenas em I e IV.",
    "II, III e IV."
   ],
   "ans": "C",
   "comment": "II liga duas ideias com \"se… então\" e III liga duas ideias com \"e\" (a sala é ampla; a sala é bem iluminada). I e IV têm uma ideia só.",
   "trap": "IV tem data e detalhe, mas é uma ideia só. O que define composta é o conectivo ligando ideias.",
   "n": 9
  },
  {
   "sec": "Proposições",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"O empréstimo dura mais de 7 dias.\""
   ],
   "alts": [
    "O empréstimo dura menos de 7 dias.",
    "O empréstimo dura exatamente 7 dias.",
    "O empréstimo não dura mais de 7 dias.",
    "O empréstimo dura mais de 14 dias.",
    "O empréstimo dura menos de 7 dias ou mais de 14 dias."
   ],
   "ans": "C",
   "comment": "A negação precisa cobrir todos os casos em que a frase original é falsa: 7 dias ou menos. \"Não dura mais de 7 dias\" faz exatamente isso.",
   "trap": "A esquece o caso \"exatamente 7 dias\". Negar com o oposto (menos) quase sempre está errado.",
   "n": 10
  },
  {
   "sec": "Proposições",
   "nivel": "Médio",
   "cmd": "A proposição <span class=\"m\">¬¬¬p</span> tem sempre o mesmo valor lógico de:",
   "stem": [
    "Considere a proposição p: \"O acervo foi catalogado.\""
   ],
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
   "n": 11
  },
  {
   "sec": "Proposições",
   "nivel": "Médio",
   "cmd": "Com base nessa informação, assinale a alternativa correta:",
   "stem": [
    "Considere a proposição p: \"O catálogo está atualizado\", cujo valor lógico é falso."
   ],
   "alts": [
    "<span class=\"m\">p</span> é verdadeira.",
    "<span class=\"m\">¬p</span> é falsa.",
    "<span class=\"m\">¬¬p</span> é verdadeira.",
    "<span class=\"m\">¬p</span> é verdadeira.",
    "<span class=\"m\">¬¬¬p</span> é falsa."
   ],
   "ans": "D",
   "comment": "Cada negação inverte o valor. p é F, então ¬p é V, ¬¬p volta a F e ¬¬¬p é V.",
   "trap": "Conte as negações: número par volta ao valor de p; número ímpar inverte.",
   "n": 12
  },
  {
   "sec": "Proposições",
   "nivel": "Médio",
   "cmd": "O número de sentenças abertas entre essas frases é:",
   "stem": [
    "Analise as frases a seguir:",
    "I. Ele chegou atrasado.",
    "II. Todo número par é divisível por 2.",
    "III. z + 5 = 8",
    "IV. Existe um livro sem capa no acervo.",
    "V. Esse aluno estuda muito."
   ],
   "alts": [
    "1",
    "2",
    "3",
    "4",
    "5"
   ],
   "ans": "C",
   "comment": "I, III e V são abertas: dependem de quem é \"ele\", do valor de z e de qual é \"esse aluno\". II e IV são proposições, porque \"todo\" e \"existe\" fecham a sentença.",
   "trap": "Pronomes sem referência (\"ele\", \"esse aluno\") funcionam como variáveis.",
   "n": 13
  },
  {
   "sec": "Proposições",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"O diretor garantiu que a obra foi restaurada.\""
   ],
   "alts": [
    "O diretor garantiu que a obra não foi restaurada.",
    "O diretor não garantiu que a obra foi restaurada.",
    "O diretor negou que a obra foi restaurada.",
    "A obra não foi restaurada.",
    "O diretor não garantiu que a obra não foi restaurada."
   ],
   "ans": "B",
   "comment": "A frase afirma o que o diretor garantiu. Para negar, nega-se o verbo principal (\"garantiu\"), mantendo o resto igual.",
   "trap": "A nega só a parte de dentro. C troca por um verbo com outro sentido (negar não é o mesmo que \"não garantir\").",
   "n": 14
  },
  {
   "sec": "Proposições",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa em que as DUAS frases são proposições:",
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
   "n": 15
  },
  {
   "sec": "Proposições",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição COMPOSTA:",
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
   "n": 16
  },
  {
   "sec": "Proposições",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"A biblioteca não está fechada.\""
   ],
   "alts": [
    "A biblioteca está aberta.",
    "A biblioteca está fechada.",
    "A biblioteca não está fechada hoje.",
    "A biblioteca não está fechada nem aberta.",
    "A biblioteca nunca fecha."
   ],
   "ans": "B",
   "comment": "Negar \"não está fechada\" é tirar o \"não\": \"está fechada\". Duas negações voltam à afirmação.",
   "trap": "A diz a mesma coisa que a frase original (não fechada = aberta), então não é a negação.",
   "n": 17
  },
  {
   "sec": "Proposições",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição SIMPLES:",
   "stem": [],
   "alts": [
    "Se chover, o evento será cancelado.",
    "O livro está na estante ou na mesa do balcão.",
    "Não é verdade que o acervo foi doado.",
    "O livro está na estante e o leitor está na sala.",
    "Ana estuda, mas não trabalha."
   ],
   "ans": "C",
   "comment": "Em C há uma ideia só (\"o acervo foi doado\") com uma negação. A negação não liga ideias, então a proposição continua simples. As outras ligam duas ideias com \"se… então\", \"ou\", \"e\" e \"mas\".",
   "trap": "\"Não é verdade que…\" parece longo, mas só nega uma proposição.",
   "n": 18
  },
  {
   "sec": "Proposições",
   "nivel": "Difícil",
   "stem": [
    "Analise os itens a seguir:",
    "I. \"Feche a porta da sala de leitura\" é uma proposição.",
    "II. \"x + 3 = 10\" é uma sentença aberta.",
    "III. \"A biblioteca abre cedo e fecha tarde\" é uma proposição composta."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em III.",
    "Apenas em I e II.",
    "Apenas em II e III."
   ],
   "ans": "E",
   "comment": "I está errado: uma ordem não pode ser julgada V ou F. II está certo: o valor depende de x. III está certo: o \"e\" liga duas ideias completas.",
   "trap": "Nesse formato, avalie cada item separadamente antes de olhar as alternativas.",
   "n": 19
  },
  {
   "sec": "Conectivos",
   "nivel": "Fácil",
   "cmd": "De acordo com a tabela-verdade da conjunção, essa proposição é verdadeira quando:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∧ q</span>."
   ],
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
   "n": 20
  },
  {
   "sec": "Conectivos",
   "nivel": "Fácil",
   "cmd": "De acordo com a tabela-verdade da disjunção, essa proposição é falsa somente quando:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∨ q</span>."
   ],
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
   "n": 21
  },
  {
   "sec": "Conectivos",
   "nivel": "Fácil",
   "cmd": "Os valores lógicos de <span class=\"m\">p ∧ q</span>, <span class=\"m\">¬p ∧ q</span> e <span class=\"m\">p ∧ ¬q</span> são, respectivamente:",
   "stem": [
    "Considere as proposições:",
    "p: \"A sala de leitura está aberta\", cujo valor lógico é falso;",
    "q: \"O ar-condicionado está ligado\", cujo valor lógico é verdadeiro."
   ],
   "alts": [
    "V, F, F",
    "F, V, F",
    "F, F, V",
    "V, V, F",
    "F, F, F"
   ],
   "ans": "B",
   "comment": "<span class=\"m\">p ∧ q</span> é F, porque p é falsa. <span class=\"m\">¬p ∧ q</span> é V, porque ¬p e q são verdadeiras. <span class=\"m\">p ∧ ¬q</span> é F, porque as duas partes são falsas.",
   "trap": "Negue cada letra antes de aplicar o \"e\": ¬p é verdadeira.",
   "n": 22
  },
  {
   "sec": "Conectivos",
   "nivel": "Fácil",
   "cmd": "De acordo com a tabela-verdade do bicondicional, essa proposição é verdadeira quando:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ↔ q</span>."
   ],
   "alts": [
    "p é verdadeira e q é falsa.",
    "p e q são verdadeiras, apenas.",
    "p e q têm o mesmo valor lógico.",
    "p é falsa e q é verdadeira.",
    "em todos os casos."
   ],
   "ans": "C",
   "comment": "O bicondicional é V quando as partes \"combinam\": as duas V ou as duas F.",
   "trap": "B esquece a linha FF, em que o bicondicional também é V.",
   "n": 23
  },
  {
   "sec": "Conectivos",
   "nivel": "Fácil",
   "cmd": "De acordo com a tabela-verdade do condicional, essa proposição é falsa somente quando:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p → q</span>."
   ],
   "alts": [
    "p é falsa e q é verdadeira.",
    "p é verdadeira e q é falsa.",
    "p e q são falsas.",
    "p e q são verdadeiras.",
    "nunca, pois é sempre verdadeira."
   ],
   "ans": "B",
   "comment": "O condicional só é F quando a promessa é quebrada: a primeira parte acontece (V) e a segunda não (F).",
   "trap": "",
   "n": 24
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "cmd": "Com base nessa informação, é correto afirmar que:",
   "stem": [
    "Considere a proposição: \"O livro está emprestado ou está na estante.\"",
    "Sabe-se que essa proposição é falsa."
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
   "n": 25
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "cmd": "Os valores lógicos de <span class=\"m\">p ⊻ q</span>, <span class=\"m\">p ∧ q</span> e <span class=\"m\">p ↔ q</span> são, respectivamente:",
   "stem": [
    "Considere as proposições:",
    "p: \"A palestra é presencial.\"",
    "q: \"A palestra é on-line.\"",
    "Sabe-se que p é verdadeira e q é falsa."
   ],
   "alts": [
    "F, F e V",
    "V, V e F",
    "V, F e F",
    "F, F e F",
    "V, F e V"
   ],
   "ans": "C",
   "comment": "<span class=\"m\">p ⊻ q</span>: as partes têm valores diferentes, então é V. <span class=\"m\">p ∧ q</span>: uma parte é F, então é F. <span class=\"m\">p ↔ q</span>: valores diferentes, então é F.",
   "trap": "O \"ou… ou\" e o \"se, e somente se\" sempre têm valores opostos.",
   "n": 26
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "cmd": "Com base na tabela-verdade do condicional, essa proposição será falsa quando:",
   "stem": [
    "Considere a proposição: \"Se o livro está danificado, então não volta para a estante.\""
   ],
   "alts": [
    "o livro não está danificado e volta para a estante.",
    "o livro não está danificado e não volta para a estante.",
    "o livro está danificado e volta para a estante.",
    "o livro está danificado e não volta para a estante.",
    "em nenhum caso."
   ],
   "ans": "C",
   "comment": "O condicional só é falso quando a primeira parte é V e a segunda é F. Primeira parte V: o livro está danificado. Segunda parte F: ele volta para a estante.",
   "trap": "A e B têm a primeira parte falsa: nesse caso o condicional é sempre verdadeiro.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "¬q",
     "p → ¬q"
    ],
    "legenda": "p: o livro está danificado.   q: o livro volta para a estante.   A frase é p → ¬q."
   },
   "n": 27
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "cmd": "Os valores lógicos de <span class=\"m\">p → q</span>, <span class=\"m\">q → p</span> e <span class=\"m\">p ∧ q</span> são, respectivamente:",
   "stem": [
    "Considere as proposições:",
    "p: \"Hoje é domingo.\"",
    "q: \"A biblioteca está fechada.\"",
    "Sabe-se que p é falsa e q é verdadeira."
   ],
   "alts": [
    "V, F e F",
    "F, V e F",
    "F, F e F",
    "V, V e F",
    "V, F e V"
   ],
   "ans": "A",
   "comment": "<span class=\"m\">p → q</span> é F → V, que dá V: o condicional só é falso em V → F. <span class=\"m\">q → p</span> é V → F, então é F. <span class=\"m\">p ∧ q</span> tem uma parte falsa, então é F.",
   "trap": "Condicional com a primeira parte falsa é sempre verdadeiro; a ordem importa.",
   "n": 28
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "cmd": "Os valores lógicos de <span class=\"m\">p ↔ q</span>, <span class=\"m\">p ∨ q</span> e <span class=\"m\">¬p ↔ q</span> são, respectivamente:",
   "stem": [
    "Considere as proposições:",
    "p: \"A biblioteca abre.\"",
    "q: \"Há funcionário.\"",
    "Sabe-se que p é falsa e q é verdadeira."
   ],
   "alts": [
    "V, V e V",
    "F, V e F",
    "V, F e V",
    "F, V e V",
    "F, F e V"
   ],
   "ans": "D",
   "comment": "<span class=\"m\">p ↔ q</span>: valores diferentes, então é F. <span class=\"m\">p ∨ q</span>: uma parte é V, então é V. <span class=\"m\">¬p ↔ q</span>: ¬p é V e q é V; valores iguais, então é V.",
   "trap": "No bicondicional, compare os valores: iguais dão V, diferentes dão F.",
   "n": 29
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição verdadeira:",
   "stem": [
    "Considere que p é uma proposição falsa e q é uma proposição verdadeira."
   ],
   "alts": [
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">p ↔ q</span>",
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">¬q ∨ p</span>"
   ],
   "ans": "D",
   "comment": "<span class=\"m\">p → q</span> tem a primeira parte falsa (p é F), então é verdadeira. As outras dão F: <span class=\"m\">p ∧ q</span> tem uma parte F; <span class=\"m\">p ↔ q</span> tem valores diferentes; <span class=\"m\">q → p</span> é V → F; <span class=\"m\">¬q ∨ p</span> é F ∨ F.",
   "trap": "p → q e q → p não são a mesma coisa: a ordem muda o resultado.",
   "n": 30
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, é correto afirmar que:",
   "stem": [
    "Considere a proposição: \"Ou o curso é à noite, ou é aos sábados.\"",
    "Sabe-se que essa proposição é verdadeira e que o curso é à noite."
   ],
   "alts": [
    "o curso também é aos sábados.",
    "o curso não é aos sábados.",
    "o curso não é à noite.",
    "nada se pode concluir sobre os sábados.",
    "a proposição é falsa."
   ],
   "ans": "B",
   "comment": "\"Ou… ou\" verdadeiro exige exatamente uma parte V. Como \"à noite\" é V, \"aos sábados\" tem que ser F.",
   "trap": "Com o \"ou\" simples, D estaria certa. No \"ou… ou\", as duas não podem ser V.",
   "n": 31
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição falsa:",
   "stem": [
    "Considere que p e q são proposições verdadeiras."
   ],
   "alts": [
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">p ⊻ q</span>",
    "<span class=\"m\">p ↔ q</span>"
   ],
   "ans": "D",
   "comment": "A disjunção exclusiva é F quando as duas partes são V. Todas as outras dão V na linha VV.",
   "trap": "",
   "n": 32
  },
  {
   "sec": "Conectivos",
   "nivel": "Médio",
   "stem": [
    "Analise os itens a seguir:",
    "I. Se p é falsa, então <span class=\"m\">p → q</span> é verdadeira, qualquer que seja o valor de q.",
    "II. <span class=\"m\">p ∨ q</span> é falsa quando apenas uma das proposições é falsa.",
    "III. <span class=\"m\">p ↔ q</span> é verdadeira quando p e q são ambas falsas."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em I e II.",
    "Apenas em I e III.",
    "Apenas em II e III."
   ],
   "ans": "D",
   "comment": "I está certo: condicional com a primeira parte falsa é sempre V. II está errado: o \"ou\" só é falso quando as duas partes são falsas. III está certo: no bicondicional, valores iguais dão V.",
   "trap": "O item II descreve o \"e\", não o \"ou\".",
   "n": 33
  },
  {
   "sec": "Conectivos",
   "nivel": "Difícil",
   "cmd": "Com base nessa informação, é correto afirmar que:",
   "stem": [
    "Considere a proposição: \"Se a aluna entregou o trabalho, então não perdeu ponto.\"",
    "Sabe-se que essa proposição é falsa."
   ],
   "alts": [
    "A aluna não entregou o trabalho.",
    "A aluna não perdeu ponto.",
    "A aluna não entregou o trabalho e perdeu ponto.",
    "A aluna entregou o trabalho e perdeu ponto.",
    "A aluna não entregou o trabalho e não perdeu ponto."
   ],
   "ans": "D",
   "comment": "Condicional falso só tem um caso: primeira parte V e segunda parte F. Então \"entregou o trabalho\" é V e \"não perdeu ponto\" é F, ou seja, ela perdeu ponto.",
   "trap": "Negar a segunda parte: \"não perdeu ponto\" falso significa \"perdeu ponto\".",
   "n": 34
  },
  {
   "sec": "Conectivos",
   "nivel": "Difícil",
   "cmd": "O número de proposições verdadeiras é:",
   "stem": [
    "Considere que p é verdadeira, q é falsa e r é verdadeira, e analise as proposições a seguir:",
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
   "n": 35
  },
  {
   "sec": "Conectivos",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, é necessariamente correto afirmar que:",
   "stem": [
    "Considere as proposições p e q, sabendo que:",
    "<span class=\"m\">p ∧ q</span> é falsa;",
    "<span class=\"m\">p ∨ q</span> é verdadeira."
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
   "n": 36
  },
  {
   "sec": "Conectivos",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, é correto afirmar que:",
   "stem": [
    "Considere a proposição: \"Se Lúcia é bibliotecária, então trabalha no arquivo.\"",
    "Sabe-se que essa proposição é verdadeira e que Lúcia não trabalha no arquivo."
   ],
   "alts": [
    "Lúcia é bibliotecária.",
    "Lúcia não é bibliotecária.",
    "Lúcia trabalha no arquivo.",
    "nada se pode concluir sobre Lúcia.",
    "a proposição é falsa."
   ],
   "ans": "B",
   "comment": "Na tabela do condicional, procure as linhas em que p → q é V e q é F. Só sobra a linha FF, então p é F: Lúcia não é bibliotecária.",
   "trap": "Se p fosse V, o condicional seria V → F, ou seja, falso.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p → q"
    ],
    "legenda": "p: Lúcia é bibliotecária.   q: Lúcia trabalha no arquivo."
   },
   "n": 37
  },
  {
   "sec": "Conectivos",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição falsa:",
   "stem": [
    "Considere que <span class=\"m\">p ∧ q</span> é verdadeira e que r é falsa."
   ],
   "alts": [
    "<span class=\"m\">p ∨ r</span>",
    "<span class=\"m\">q → r</span>",
    "<span class=\"m\">r → p</span>",
    "<span class=\"m\">p ↔ q</span>",
    "<span class=\"m\">¬r</span>"
   ],
   "ans": "B",
   "comment": "<span class=\"m\">p ∧ q</span> V garante p e q verdadeiras. Então <span class=\"m\">q → r</span> é V → F, ou seja, F. As demais: V ∨ F = V; F → V = V; V ↔ V = V; ¬F = V.",
   "trap": "",
   "n": 38
  },
  {
   "sec": "Tradução",
   "nivel": "Fácil",
   "cmd": "A proposição composta <span class=\"m\">p ∧ q</span> pode ser corretamente traduzida para a linguagem corrente como:",
   "stem": [
    "Considere as proposições:",
    "p: \"A biblioteca está aberta.\"",
    "q: \"O leitor estuda.\""
   ],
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
   "n": 39
  },
  {
   "sec": "Tradução",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"O leitor estuda.\"",
    "q: \"O leitor leva o livro.\"",
    "e a frase: \"O leitor estuda, mas não leva o livro.\""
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
   "n": 40
  },
  {
   "sec": "Tradução",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que traduz corretamente essa proposição para a linguagem corrente:",
   "stem": [
    "Considere as proposições:",
    "p: \"O leitor reservou a sala.\"",
    "q: \"O leitor compareceu.\"",
    "Analise a proposição composta: <span class=\"m\">p ∧ ¬q</span>"
   ],
   "alts": [
    "O leitor reservou a sala e compareceu.",
    "O leitor reservou a sala e não compareceu.",
    "O leitor não reservou a sala e compareceu.",
    "Se o leitor reservou a sala, então não compareceu.",
    "O leitor reservou a sala ou não compareceu."
   ],
   "ans": "B",
   "comment": "<span class=\"m\">∧</span> é o \"e\" e a negação vale só para q: \"reservou\" e \"não compareceu\".",
   "trap": "",
   "n": 41
  },
  {
   "sec": "Tradução",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"Chove.\"",
    "q: \"A feira do livro é adiada.\"",
    "e a frase: \"Quando chove, a feira do livro é adiada.\""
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
   "n": 42
  },
  {
   "sec": "Tradução",
   "nivel": "Fácil",
   "cmd": "A proposição composta <span class=\"m\">p ∨ q</span> pode ser corretamente traduzida para a linguagem corrente como:",
   "stem": [
    "Considere as proposições:",
    "p: \"O leitor usa o computador.\"",
    "q: \"O leitor lê jornal.\""
   ],
   "alts": [
    "O leitor usa o computador e lê jornal.",
    "O leitor usa o computador ou lê jornal.",
    "Se o leitor usa o computador, então lê jornal.",
    "Ou o leitor usa o computador, ou lê jornal.",
    "O leitor não usa o computador ou lê jornal."
   ],
   "ans": "B",
   "comment": "<span class=\"m\">∨</span> é o \"ou\" inclusivo: pode acontecer uma das coisas ou as duas.",
   "trap": "D é o \"ou… ou\", a disjunção exclusiva (⊻).",
   "n": 43
  },
  {
   "sec": "Tradução",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que traduz corretamente essa proposição para a linguagem corrente:",
   "stem": [
    "Considere as proposições:",
    "p: \"A biblioteca abre.\"",
    "q: \"O evento é on-line.\"",
    "Analise a proposição composta: <span class=\"m\">¬p → q</span>"
   ],
   "alts": [
    "Se a biblioteca não abre, então o evento é on-line.",
    "Se a biblioteca abre, então o evento não é on-line.",
    "A biblioteca não abre e o evento é on-line.",
    "Não é verdade que, se a biblioteca abre, o evento é on-line.",
    "Se o evento é on-line, então a biblioteca não abre."
   ],
   "ans": "A",
   "comment": "A negação vale só para p, e a seta é \"se… então\": \"se não p, então q\".",
   "trap": "D coloca a negação na frase inteira, que seria ¬(p → q).",
   "n": 44
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"O usuário paga multa.\"",
    "q: \"O usuário perde a carteirinha.\"",
    "e a frase: \"O usuário não paga multa nem perde a carteirinha.\""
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
   "n": 45
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"O livro é emprestado.\"",
    "q: \"O usuário tem carteirinha.\"",
    "e a frase: \"O livro é emprestado, pois o usuário tem carteirinha.\""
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
   "n": 46
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"O candidato é aprovado.\"",
    "q: \"O candidato é nomeado.\"",
    "e a frase: \"Ser aprovado é condição suficiente para o candidato ser nomeado.\""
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
   "n": 47
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que expressa corretamente essa frase na forma de condicional:",
   "stem": [
    "Considere a frase: \"Ser maior de idade é condição necessária para o usuário fazer o cadastro.\""
   ],
   "alts": [
    "Se o usuário é maior de idade, então faz o cadastro.",
    "Se o usuário faz o cadastro, então é maior de idade.",
    "O usuário faz o cadastro se, e somente se, é maior de idade.",
    "O usuário é maior de idade e faz o cadastro.",
    "Se o usuário não faz o cadastro, então não é maior de idade."
   ],
   "ans": "B",
   "comment": "\"q é condição necessária para p\" é p → q. Quem faz o cadastro com certeza é maior de idade; ser maior de idade, sozinho, não garante o cadastro.",
   "trap": "A inverte a ordem: trata a condição necessária como se fosse suficiente.",
   "n": 48
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"O usuário renova o empréstimo.\"",
    "q: \"O usuário está em dia com a biblioteca.\"",
    "e a frase: \"O usuário renova o empréstimo somente se está em dia com a biblioteca.\""
   ],
   "alts": [
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">p ↔ q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">p ∨ q</span>"
   ],
   "ans": "A",
   "comment": "\"p somente se q\" é p → q. A condição que vem depois do \"somente se\" é a necessária e fica à direita da seta.",
   "trap": "\"Somente se\" não é \"se e somente se\": falta a volta, então não é bicondicional.",
   "n": 49
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"A biblioteca recebe doações.\"",
    "q: \"O espaço está cheio.\"",
    "e a frase: \"A biblioteca recebe doações se, e somente se, o espaço não está cheio.\""
   ],
   "alts": [
    "<span class=\"m\">¬p ↔ q</span>",
    "<span class=\"m\">p ↔ ¬q</span>",
    "<span class=\"m\">p → ¬q</span>",
    "<span class=\"m\">¬q → p</span>",
    "<span class=\"m\">p ∧ ¬q</span>"
   ],
   "ans": "B",
   "comment": "\"Se, e somente se\" é o bicondicional. A negação está em q (\"não está cheio\"), então fica p ↔ ¬q.",
   "trap": "Veja em qual parte da frase está o \"não\": ele vai para a letra certa.",
   "n": 50
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "De acordo com a ordem de precedência dos conectivos, essa proposição deve ser lida como:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">¬p → q ∧ r</span>, escrita sem parênteses."
   ],
   "alts": [
    "<span class=\"m\">(¬p → q) ∧ r</span>",
    "<span class=\"m\">¬(p → q ∧ r)</span>",
    "<span class=\"m\">¬p → (q ∧ r)</span>",
    "<span class=\"m\">¬(p → q) ∧ r</span>",
    "<span class=\"m\">(¬p ∧ q) → r</span>"
   ],
   "ans": "C",
   "comment": "Pela ordem de precedência: primeiro o ¬ (só sobre p), depois o ∧ (q ∧ r) e por último o →.",
   "trap": "O ¬ sem parênteses alcança só a letra que vem logo depois.",
   "n": 51
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"Chove.\"",
    "q: \"A feira acontece.\"",
    "e a frase: \"Embora chova, a feira acontece.\""
   ],
   "alts": [
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">p ∨ q</span>",
    "<span class=\"m\">¬p ∧ q</span>",
    "<span class=\"m\">p → ¬q</span>"
   ],
   "ans": "B",
   "comment": "\"Embora\" tem valor de \"e\": a frase afirma as duas coisas (chove e a feira acontece).",
   "trap": "\"Embora\" dá ideia de contraste, mas logicamente é uma conjunção.",
   "n": 52
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"O sistema atualiza.\"",
    "q: \"O catálogo fica lento.\"",
    "e a frase: \"Toda vez que o sistema atualiza, o catálogo fica lento.\""
   ],
   "alts": [
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">p ↔ q</span>",
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">¬p → ¬q</span>"
   ],
   "ans": "D",
   "comment": "\"Toda vez que p, q\" é um condicional disfarçado: p → q.",
   "trap": "",
   "n": 53
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"O usuário tem carteirinha.\"",
    "q: \"O usuário retira livros.\"",
    "e a frase: \"Ter carteirinha é condição necessária e suficiente para retirar livros.\""
   ],
   "alts": [
    "<span class=\"m\">p → q</span>",
    "<span class=\"m\">q → p</span>",
    "<span class=\"m\">p ↔ q</span>",
    "<span class=\"m\">p ∧ q</span>",
    "<span class=\"m\">¬p → q</span>"
   ],
   "ans": "C",
   "comment": "\"Condição necessária e suficiente\" é o bicondicional: vale a ida (suficiente) e a volta (necessária).",
   "trap": "",
   "n": 54
  },
  {
   "sec": "Tradução",
   "nivel": "Médio",
   "stem": [
    "Analise os itens a seguir:",
    "I. Sendo p: \"O leitor estuda\" e q: \"O leitor leva o livro\", a frase \"O leitor estuda, mas não leva o livro\" é representada por <span class=\"m\">p ∧ ¬q</span>.",
    "II. A frase \"p somente se q\" é representada por <span class=\"m\">q → p</span>.",
    "III. A frase \"Nem p, nem q\" é representada por <span class=\"m\">¬p ∧ ¬q</span>."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em III.",
    "Apenas em I e II.",
    "Apenas em I e III.",
    "I, II e III."
   ],
   "ans": "D",
   "comment": "I está certo: \"mas\" tem valor de \"e\". II está errado: \"p somente se q\" é <span class=\"m\">p → q</span>. III está certo: \"nem… nem\" é \"não p e não q\".",
   "trap": "\"Somente se\" aponta para a condição necessária, que fica depois da seta.",
   "n": 55
  },
  {
   "sec": "Tradução",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"O leitor estuda.\"",
    "q: \"A biblioteca fecha.\"",
    "r: \"O leitor volta para casa.\"",
    "e a frase: \"O leitor estuda, ou, se a biblioteca fecha, ele volta para casa.\""
   ],
   "alts": [
    "<span class=\"m\">(p ∨ q) → r</span>",
    "<span class=\"m\">p ∨ (q → r)</span>",
    "<span class=\"m\">p → (q ∨ r)</span>",
    "<span class=\"m\">(p → q) ∨ r</span>",
    "<span class=\"m\">p ∧ (q → r)</span>"
   ],
   "ans": "B",
   "comment": "A vírgula separa os blocos: de um lado \"o leitor estuda\"; do outro, \"se a biblioteca fecha, ele volta para casa\". O \"ou\" liga os dois blocos.",
   "trap": "A vírgula antes do \"se\" separa o segundo bloco. A e D agrupam as partes de outro jeito e mudam o sentido da frase.",
   "n": 56
  },
  {
   "sec": "Tradução",
   "nivel": "Difícil",
   "cmd": "A proposição composta <span class=\"m\">¬p ∨ q → r</span> pode ser corretamente traduzida para a linguagem corrente como:",
   "stem": [
    "Considere as proposições:",
    "p: \"O leitor tem carteirinha.\"",
    "q: \"O leitor retira livros.\"",
    "r: \"O leitor paga multa.\""
   ],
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
   "n": 57
  },
  {
   "sec": "Tradução",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que representa corretamente essa frase em linguagem simbólica:",
   "stem": [
    "Considere as proposições:",
    "p: \"O leitor devolve o livro.\"",
    "q: \"O leitor paga multa.\"",
    "r: \"O leitor pode renovar.\"",
    "e a frase: \"Se o leitor não devolve o livro, então paga multa e não pode renovar.\""
   ],
   "alts": [
    "<span class=\"m\">(¬p → q) ∧ ¬r</span>",
    "<span class=\"m\">¬p → (q ∧ ¬r)</span>",
    "<span class=\"m\">¬(p → q) ∧ ¬r</span>",
    "<span class=\"m\">¬p ∧ q → ¬r</span>",
    "<span class=\"m\">¬p → (q ∨ ¬r)</span>"
   ],
   "ans": "B",
   "comment": "A condição é \"não devolve\" (¬p). Tudo o que vem depois do \"então\" é a consequência: \"paga multa e não pode renovar\" (q ∧ ¬r).",
   "trap": "Sem vírgula separando, o \"e\" fica dentro da consequência.",
   "n": 58
  },
  {
   "sec": "Tradução",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que expressa o mesmo condicional dessa frase:",
   "stem": [
    "Considere a frase: \"A sessão só começa se o palestrante chegar.\""
   ],
   "alts": [
    "Se o palestrante chega, então a sessão começa.",
    "Se a sessão começa, então o palestrante chegou.",
    "A sessão começa se, e somente se, o palestrante chega.",
    "O palestrante chega e a sessão começa.",
    "Se a sessão não começa, então o palestrante não chegou."
   ],
   "ans": "B",
   "comment": "\"Só… se\" é o mesmo que \"somente se\": p só se q é p → q. A sessão começar garante que o palestrante chegou.",
   "trap": "A inverte a ordem: o palestrante chegar não garante que a sessão comece.",
   "n": 59
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Fácil",
   "cmd": "O número de linhas da tabela-verdade dessa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∧ q</span>."
   ],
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
   "n": 60
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Fácil",
   "cmd": "O número de linhas da tabela-verdade dessa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">¬p ∨ (q → ¬p)</span>."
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
   "n": 61
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Fácil",
   "cmd": "Nessa tabela, a coluna de q, de cima para baixo, é:",
   "stem": [
    "Na tabela-verdade de uma proposição formada pelas proposições simples p, q e r, as linhas são organizadas na ordem usual."
   ],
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
   "n": 62
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Fácil",
   "cmd": "O número de linhas da tabela-verdade dessa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p ∨ q) ∧ r</span>."
   ],
   "alts": [
    "3",
    "4",
    "6",
    "8",
    "9"
   ],
   "ans": "D",
   "comment": "São 3 letras diferentes: 2³ = 8 linhas.",
   "trap": "Não se multiplica 3 por 2: a conta é 2 elevado a 3.",
   "n": 63
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Fácil",
   "cmd": "Nessa tabela, a coluna de p, de cima para baixo, é:",
   "stem": [
    "Na tabela-verdade de uma proposição formada pelas proposições simples p e q, as linhas são organizadas na ordem usual."
   ],
   "alts": [
    "V V F F",
    "V F V F",
    "F F V V",
    "V F F V",
    "F V F V"
   ],
   "ans": "A",
   "comment": "Com 4 linhas, a primeira letra alterna de 2 em 2 (V V F F) e a segunda de 1 em 1 (V F V F).",
   "trap": "B é a coluna de q.",
   "n": 64
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Médio",
   "cmd": "A sequência de valores lógicos da última coluna, de cima para baixo, é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∨ ¬q</span>, cuja tabela-verdade é montada com as linhas na ordem VV, VF, FV, FF."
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
   "n": 65
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Médio",
   "cmd": "A sequência de valores lógicos da última coluna, de cima para baixo, é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">¬p → q</span>, cuja tabela-verdade é montada com as linhas na ordem VV, VF, FV, FF."
   ],
   "alts": [
    "V – V – V – F",
    "F – V – V – V",
    "V – F – V – V",
    "V – V – F – V",
    "F – F – V – V"
   ],
   "ans": "A",
   "comment": "¬p é F, F, V, V. O condicional só é F quando a primeira parte (¬p) é V e a segunda (q) é F: a linha FF.",
   "trap": "Nas duas primeiras linhas ¬p é F, então o condicional é V sem precisar olhar q.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "¬p",
     "¬p → q"
    ]
   },
   "n": 66
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Médio",
   "cmd": "A sequência de valores lógicos da última coluna, de cima para baixo, é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">¬p ↔ q</span>, cuja tabela-verdade é montada com as linhas na ordem VV, VF, FV, FF."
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
   "n": 67
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Médio",
   "cmd": "O número de linhas da tabela-verdade dessa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p ↔ ¬r) ∨ [q ∧ (s → p)]</span>."
   ],
   "alts": [
    "4",
    "8",
    "12",
    "16",
    "32"
   ],
   "ans": "D",
   "comment": "Há 4 letras diferentes (p, q, r, s): 2⁴ = 16 linhas.",
   "trap": "p aparece duas vezes, mas conta uma só. Negação, colchetes e parênteses não mudam o número de linhas.",
   "n": 68
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma contradição:",
   "stem": [
    "Uma proposição composta é uma contradição quando é falsa em todas as linhas de sua tabela-verdade."
   ],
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
   "n": 69
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma tautologia:",
   "stem": [
    "Uma proposição composta é uma tautologia quando é verdadeira em todas as linhas de sua tabela-verdade."
   ],
   "alts": [
    "<span class=\"m\">p → ¬p</span>",
    "<span class=\"m\">q ∧ ¬q</span>",
    "<span class=\"m\">p ↔ ¬p</span>",
    "<span class=\"m\">q → q</span>",
    "<span class=\"m\">p ∨ q</span>"
   ],
   "ans": "D",
   "comment": "Em q → q as duas partes têm sempre o mesmo valor, então nunca acontece V → F: é V em todas as linhas.",
   "trap": "B e C são contradições. A e E são contingências.",
   "n": 70
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Médio",
   "cmd": "A sequência de valores lógicos da última coluna, de cima para baixo, é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∧ ¬q</span>, cuja tabela-verdade é montada com as linhas na ordem VV, VF, FV, FF."
   ],
   "alts": [
    "F – V – F – F",
    "V – F – F – F",
    "F – F – V – F",
    "F – V – V – F",
    "V – V – F – F"
   ],
   "ans": "A",
   "comment": "¬q é F, V, F, V. O \"e\" só é V quando p e ¬q são V: a linha VF.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "¬q",
     "p ∧ ¬q"
    ]
   },
   "n": 71
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Médio",
   "cmd": "O número de linhas da tabela-verdade em que essa proposição é verdadeira é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ↔ ¬q</span>."
   ],
   "alts": [
    "0",
    "1",
    "2",
    "3",
    "4"
   ],
   "ans": "C",
   "comment": "O bicondicional é V quando p e ¬q têm o mesmo valor: linhas VF e FV.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "¬q",
     "p ↔ ¬q"
    ]
   },
   "n": 72
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Difícil",
   "cmd": "O número de linhas da tabela-verdade em que essa proposição é falsa é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p ∧ q) → r</span>."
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
   "n": 73
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Difícil",
   "cmd": "Com base na tabela-verdade, essa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p ∧ q) → p</span>."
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
   "n": 74
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Difícil",
   "cmd": "Com base na tabela-verdade, essa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p → q) ∧ (p ∧ ¬q)</span>."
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
   "n": 75
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Difícil",
   "cmd": "A sequência de valores lógicos da última coluna, de cima para baixo, é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∨ q → r</span>, escrita sem parênteses, cuja tabela-verdade é montada na ordem usual (VVV, VVF, …, FFF)."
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
   "n": 76
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Difícil",
   "cmd": "Com base na tabela-verdade, essa proposição é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">(p → q) ∨ p</span>."
   ],
   "alts": [
    "uma tautologia.",
    "uma contradição.",
    "uma contingência, falsa só na linha VF.",
    "uma contingência, falsa só na linha FF.",
    "uma contingência, verdadeira só na linha VV."
   ],
   "ans": "A",
   "comment": "p → q só é F na linha VF, mas ali p é V, então o \"ou\" fica V. Em todas as linhas a proposição é V.",
   "trap": "C esquece que o \"ou\" ainda tem a parte p.",
   "tabela": {
    "vars": [
     "p",
     "q"
    ],
    "cols": [
     "p → q",
     "(p → q) ∨ p"
    ]
   },
   "n": 77
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Difícil",
   "cmd": "O número de linhas da tabela-verdade em que essa proposição é verdadeira é:",
   "stem": [
    "Considere a proposição composta <span class=\"m\">p ∧ (q ∨ r)</span>."
   ],
   "alts": [
    "1",
    "2",
    "3",
    "4",
    "5"
   ],
   "ans": "C",
   "comment": "Precisa de p V e de q ∨ r V. Com p V, a parte q ∨ r só é F na linha VFF. Sobram VVV, VVF e VFV: 3 linhas.",
   "trap": "",
   "tabela": {
    "vars": [
     "p",
     "q",
     "r"
    ],
    "cols": [
     "q ∨ r",
     "p ∧ (q ∨ r)"
    ]
   },
   "n": 78
  },
  {
   "sec": "Tabela-verdade",
   "nivel": "Difícil",
   "stem": [
    "Analise os itens a seguir:",
    "I. A tabela-verdade de <span class=\"m\">(p ∧ q) → r</span> tem 8 linhas.",
    "II. A proposição <span class=\"m\">p ∨ ¬p</span> é uma contradição.",
    "III. A proposição <span class=\"m\">p → q</span> é falsa em apenas uma linha de sua tabela-verdade."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em I e III.",
    "Apenas em II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "I está certo: 3 letras, 2³ = 8 linhas. II está errado: p ∨ ¬p é V em todas as linhas (tautologia). III está certo: só na linha VF.",
   "trap": "Tautologia é sempre V; contradição é sempre F.",
   "n": 79
  }
 ]
});
