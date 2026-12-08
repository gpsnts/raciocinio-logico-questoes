// Questões da Aula 3 no formato da Fundação La Salle (texto-base primeiro, comando por último), nos mesmos blocos da apresentação.
window.AULAS = window.AULAS || [];
window.AULAS.push({
 "id": "aula3",
 "titulo": "Aula 3 · Quantificadores e diagramas lógicos",
 "formato": "banca",
 "blocos": [
  "Quantificadores",
  "Categóricas",
  "Negação",
  "Diagramas"
 ],
 "questoes": [
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta um quantificador universal:",
   "stem": [],
   "alts": [
    "Algum aluno faltou à aula.",
    "Existe uma sala vazia.",
    "Qualquer leitor pode emprestar livros.",
    "Pelo menos uma bibliotecária chegou cedo.",
    "Há livros novos no acervo."
   ],
   "ans": "C",
   "comment": "\"Qualquer\" fala de todos os leitores: é universal. As outras usam existenciais (algum, existe, pelo menos um, há).",
   "trap": "",
   "n": 1
  },
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta um quantificador existencial:",
   "stem": [],
   "alts": [
    "Há salas sem projetor.",
    "Todo servidor é concursado.",
    "Nenhum aluno foi reprovado.",
    "Cada turma tem um monitor.",
    "Qualquer visitante pode entrar."
   ],
   "ans": "A",
   "comment": "\"Há\" quer dizer \"existe\": basta uma sala. \"Todo\", \"nenhum\", \"cada\" e \"qualquer\" são universais.",
   "trap": "\"Nenhum\" parece \"poucos\", mas fala de todos (todo… não).",
   "n": 2
  },
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma sentença aberta:",
   "stem": [],
   "alts": [
    "Todo número par é inteiro.",
    "Existe um número maior que 10.",
    "3 + 4 = 7",
    "Nenhum número é maior que ele mesmo.",
    "y + 2 = 7"
   ],
   "ans": "E",
   "comment": "Em \"y + 2 = 7\" o valor lógico depende de y. As demais têm quantificador ou não têm variável.",
   "trap": "",
   "n": 3
  },
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "O quantificador \"nenhum\" é classificado como:",
   "stem": [
    "Na lógica, os quantificadores são classificados em universais e existenciais."
   ],
   "alts": [
    "existencial.",
    "particular afirmativo.",
    "não é quantificador.",
    "universal.",
    "condicional."
   ],
   "ans": "D",
   "comment": "\"Nenhum A é B\" = \"Todo A não é B\": fala de todos os elementos de A.",
   "trap": "",
   "n": 4
  },
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que expressa essa mesma afirmação com outro quantificador:",
   "stem": [
    "Considere a afirmação: \"Pelo menos um leitor reservou a sala.\""
   ],
   "alts": [
    "Todo leitor reservou a sala.",
    "Algum leitor reservou a sala.",
    "Nenhum leitor reservou a sala.",
    "Exatamente um leitor reservou a sala.",
    "Cada leitor reservou a sala."
   ],
   "ans": "B",
   "comment": "\"Pelo menos um\" e \"algum\" são o mesmo quantificador existencial. \"Exatamente um\" diz mais: exclui o caso de dois ou mais leitores.",
   "trap": "Na lógica, \"algum\" não quer dizer \"só um\".",
   "n": 5
  },
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma frase que NÃO é proposição:",
   "stem": [],
   "alts": [
    "Algum livro é raro.",
    "Todo aluno estudou.",
    "Nenhuma sala está aberta.",
    "Ela trouxe o livro.",
    "Existe um número par."
   ],
   "ans": "D",
   "comment": "\"Ela\" não tem referência: funciona como variável, e a frase vira sentença aberta.",
   "trap": "Quantificadores fecham a sentença; pronome sem referência abre.",
   "n": 6
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma proposição verdadeira nesse conjunto:",
   "stem": [
    "Considere o conjunto dos números naturais (0, 1, 2, 3, …)."
   ],
   "alts": [
    "Para todo x, x · 1 = x.",
    "Para todo x, x > 5.",
    "Existe x tal que x + 1 = 0.",
    "Para todo x, x é par.",
    "Existe x tal que x < 0."
   ],
   "ans": "A",
   "comment": "Multiplicar por 1 não muda nenhum número. As outras falham: há naturais menores que 5 e ímpares, e nenhum natural é negativo.",
   "trap": "",
   "n": 7
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "O número de frases que são proposições é:",
   "stem": [
    "Analise as frases a seguir:",
    "I. Existe x tal que x > 3.",
    "II. x > 3",
    "III. Algum leitor devolveu o livro.",
    "IV. Ele devolveu o livro.",
    "V. Todo número natural é maior ou igual a zero."
   ],
   "alts": [
    "1",
    "2",
    "3",
    "4",
    "5"
   ],
   "ans": "C",
   "comment": "I, III e V são proposições: as três têm quantificador (\"existe\", \"algum\" e \"todo\"). II depende de x e IV depende de quem é \"ele\".",
   "trap": "",
   "n": 8
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma sentença aberta:",
   "stem": [],
   "alts": [
    "2x − x − x = 4",
    "x + x = 2x",
    "5x = 10",
    "0 · x + 3 = 3",
    "Para todo x, x = x."
   ],
   "ans": "C",
   "comment": "Em \"5x = 10\", o valor depende de x (V para x = 2, F para os outros). Nas demais a variável some (\"2x − x − x = 4\" vira 0 = 4, que é F), a sentença é sempre verdadeira, ou há quantificador.",
   "trap": "Faça as contas antes: se a variável sumir, é proposição.",
   "n": 9
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Com base nessa informação, é correto afirmar, com certeza, que:",
   "stem": [
    "Considere a afirmação: \"Algum leitor devolveu o livro.\"",
    "Sabe-se que essa afirmação é verdadeira."
   ],
   "alts": [
    "todos os leitores devolveram o livro.",
    "exatamente um leitor devolveu o livro.",
    "nenhum leitor devolveu o livro.",
    "algum leitor não devolveu o livro.",
    "pelo menos um leitor devolveu o livro."
   ],
   "ans": "E",
   "comment": "\"Algum\" quer dizer \"pelo menos um\". Não diz se foi um só, alguns ou todos.",
   "trap": "\"Algum leitor não devolveu\" não se conclui: pode ser que todos tenham devolvido.",
   "n": 10
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Sobre essa afirmação, é correto dizer que ela é:",
   "stem": [
    "Considere a afirmação: \"Todo número primo é ímpar.\""
   ],
   "alts": [
    "verdadeira, pois 3, 5 e 7 são primos ímpares.",
    "falsa, pois 2 é primo e é par.",
    "verdadeira, pois existe primo ímpar.",
    "falsa, pois nenhum primo é ímpar.",
    "uma sentença aberta."
   ],
   "ans": "B",
   "comment": "Para derrubar um \"todo\", basta um contraexemplo: 2 é primo e par.",
   "trap": "Exemplos que funcionam não provam um \"todo\".",
   "n": 11
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Sobre essa afirmação, é correto dizer que ela é:",
   "stem": [
    "Considere o conjunto dos números naturais (0, 1, 2, 3, …) e a afirmação: \"Existe um número natural x tal que x + 5 = 2.\""
   ],
   "alts": [
    "falsa, pois nenhum número natural somado a 5 resulta em 2.",
    "verdadeira, pois x = −3 resolve a equação.",
    "uma sentença aberta, pois tem a variável x.",
    "verdadeira, pois basta existir um número qualquer.",
    "falsa, pois a equação tem mais de uma solução."
   ],
   "ans": "A",
   "comment": "O \"existe\" é V quando pelo menos um valor serve. O único número que resolve x + 5 = 2 é −3, que não é natural. Então nenhum natural serve, e a afirmação é falsa. Não é sentença aberta: o \"existe\" fecha a frase.",
   "trap": "Confira sempre o conjunto: −3 não é número natural.",
   "n": 12
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma situação que, sozinha, já torna essa afirmação falsa:",
   "stem": [
    "Considere a afirmação: \"Toda sala de leitura fica aberta à noite.\""
   ],
   "alts": [
    "Uma sala de leitura fica aberta à noite.",
    "Duas salas de leitura ficam abertas à noite.",
    "A biblioteca tem três salas de leitura.",
    "Uma sala de leitura fica fechada à noite.",
    "Todas as salas de leitura ficam abertas à noite."
   ],
   "ans": "D",
   "comment": "Para derrubar um \"todo\", basta um contraexemplo: uma única sala fechada à noite já torna a afirmação falsa.",
   "trap": "Exemplos que concordam com o \"todo\" (A, B e E) não o derrubam.",
   "n": 13
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "stem": [
    "Analise os itens a seguir:",
    "I. \"Todo\", \"nenhum\" e \"qualquer\" são quantificadores universais.",
    "II. \"x é maior que 5\" é uma proposição.",
    "III. \"Existe um número natural maior que 5\" é uma proposição verdadeira."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em III.",
    "Apenas em I e III.",
    "I, II e III."
   ],
   "ans": "D",
   "comment": "O item I está certo: os três falam de todos os elementos. O item II está errado: sem saber quem é x, a frase é uma sentença aberta. O item III está certo: basta um número, como 6.",
   "trap": "Com o quantificador, a sentença aberta vira proposição.",
   "n": 14
  },
  {
   "sec": "Quantificadores",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição verdadeira nesse conjunto:",
   "stem": [
    "Considere o conjunto dos números inteiros."
   ],
   "alts": [
    "Para todo x, x² > 0.",
    "Para todo x, x + 0 = x.",
    "Existe x tal que x² = 2.",
    "Existe x tal que x + 1 = x.",
    "Para todo x, 2x > x."
   ],
   "ans": "B",
   "comment": "Somar zero não muda nenhum número. As outras falham: x² > 0 em x = 0; x² = 2 e x + 1 = x não têm solução inteira; 2x > x falha para negativos (2 · (−1) < −1).",
   "trap": "Para \"todo\", teste 0 e números negativos.",
   "n": 15
  },
  {
   "sec": "Quantificadores",
   "nivel": "Difícil",
   "cmd": "Sobre essa afirmação, é correto dizer que ela:",
   "stem": [
    "Considere a afirmação: \"Algum aluno da turma tirou nota máxima.\""
   ],
   "alts": [
    "garante que algum aluno não tirou nota máxima.",
    "garante que exatamente um aluno tirou nota máxima.",
    "equivale a \"Todo aluno tirou nota máxima\".",
    "é falsa se dois alunos tiraram nota máxima.",
    "é compatível com todos os alunos terem tirado nota máxima."
   ],
   "ans": "E",
   "comment": "\"Algum\" é \"pelo menos um\": se todos tiraram nota máxima, \"algum tirou\" continua verdadeira.",
   "trap": "Na linguagem do dia a dia \"algum\" sugere \"nem todos\"; na lógica, não.",
   "n": 16
  },
  {
   "sec": "Quantificadores",
   "nivel": "Difícil",
   "cmd": "Sobre essa proposição, é correto afirmar que ela é:",
   "stem": [
    "Considere a proposição: \"Existe um único número natural x tal que x + 3 = 5.\""
   ],
   "alts": [
    "falsa, pois existem vários valores.",
    "falsa, pois nenhum valor serve.",
    "verdadeira, pois só x = 2 serve.",
    "uma sentença aberta.",
    "verdadeira, pois todo x serve."
   ],
   "ans": "C",
   "comment": "\"Existe um único\" exige exatamente uma solução natural, e há: x = 2.",
   "trap": "",
   "n": 17
  },
  {
   "sec": "Quantificadores",
   "nivel": "Difícil",
   "cmd": "O número de proposições verdadeiras é:",
   "stem": [
    "Considere o conjunto dos números naturais e analise as proposições a seguir:",
    "I. Existe x tal que x + 2 = 2.",
    "II. Para todo x, x + 2 > x.",
    "III. Existe x tal que 2x = 7.",
    "IV. Para todo x, x² ≥ x."
   ],
   "alts": [
    "1",
    "2",
    "3",
    "4",
    "5"
   ],
   "ans": "C",
   "comment": "I é V (x = 0). II é V (somar 2 aumenta). III é F (2x é sempre par, nunca 7). IV é V (0 ≥ 0, 1 ≥ 1 e, a partir de 2, x² > x). São três.",
   "trap": "",
   "n": 18
  },
  {
   "sec": "Quantificadores",
   "nivel": "Difícil",
   "cmd": "Sobre essa proposição, é correto afirmar que ela é:",
   "stem": [
    "Considere a proposição a seguir, em que x é um número real:",
    "Para todo x, se x > 2, então x² > 4."
   ],
   "alts": [
    "verdadeira.",
    "falsa, pois x = −3 tem x² > 4.",
    "falsa, pois x = 2 não satisfaz x > 2.",
    "uma sentença aberta.",
    "falsa, pois existe x &lt; 2 com x² > 4."
   ],
   "ans": "A",
   "comment": "Todo número maior que 2 tem quadrado maior que 4. Os casos com x ≤ 2 tornam a primeira parte falsa, e condicional com primeira parte falsa é verdadeiro.",
   "trap": "Para derrubar um \"se… então\", é preciso x > 2 com x² ≤ 4. Isso não existe.",
   "n": 19
  },
  {
   "sec": "Categóricas",
   "nivel": "Fácil",
   "cmd": "De acordo com a classificação das proposições categóricas, essa afirmação é do tipo:",
   "stem": [
    "Considere a afirmação: \"Algum leitor não é sócio.\""
   ],
   "alts": [
    "A (universal afirmativa).",
    "E (universal negativa).",
    "O (particular negativa).",
    "I (particular afirmativa).",
    "não é categórica."
   ],
   "ans": "C",
   "comment": "\"Algum… não…\" é particular (algum) e negativa (não): tipo O.",
   "trap": "",
   "n": 20
  },
  {
   "sec": "Categóricas",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma afirmação do tipo E (universal negativa):",
   "stem": [
    "As proposições categóricas são classificadas nos tipos A, E, I e O."
   ],
   "alts": [
    "Nenhum leitor é sócio.",
    "Todo leitor é sócio.",
    "Algum leitor é sócio.",
    "Algum leitor não é sócio.",
    "Todo sócio é leitor."
   ],
   "ans": "A",
   "comment": "\"Nenhum\" é universal e negativo.",
   "trap": "",
   "n": 21
  },
  {
   "sec": "Categóricas",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma afirmação logicamente equivalente a essa:",
   "stem": [
    "Considere a afirmação: \"Toda sala não tem projetor.\""
   ],
   "alts": [
    "Alguma sala não tem projetor.",
    "Nem toda sala tem projetor.",
    "Toda sala tem projetor.",
    "Alguma sala tem projetor.",
    "Nenhuma sala tem projetor."
   ],
   "ans": "E",
   "comment": "\"Toda… não\" é o mesmo que \"nenhuma\".",
   "trap": "\"Alguma sala não tem projetor\" e \"nem toda sala tem projetor\" dizem bem menos.",
   "n": 22
  },
  {
   "sec": "Categóricas",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma afirmação logicamente equivalente a essa:",
   "stem": [
    "Considere a afirmação: \"Algum servidor é bibliotecário.\""
   ],
   "alts": [
    "Todo servidor é bibliotecário.",
    "Nenhum bibliotecário é servidor.",
    "Todo bibliotecário é servidor.",
    "Algum bibliotecário é servidor.",
    "Algum servidor não é bibliotecário."
   ],
   "ans": "D",
   "comment": "Se há alguém que é servidor e bibliotecário, esse alguém também é um bibliotecário que é servidor.",
   "trap": "",
   "n": 23
  },
  {
   "sec": "Categóricas",
   "nivel": "Fácil",
   "cmd": "Quanto à quantidade e à qualidade, essas afirmações são:",
   "stem": [
    "Considere as afirmações dos tipos A (\"Todo A é B\") e E (\"Nenhum A é B\")."
   ],
   "alts": [
    "ambas particulares.",
    "ambas universais.",
    "ambas afirmativas.",
    "ambas negativas.",
    "uma universal e outra particular."
   ],
   "ans": "B",
   "comment": "\"Todo\" e \"nenhum\" falam de todos os elementos: são universais. Diferem na qualidade (A afirma, E nega).",
   "trap": "",
   "n": 24
  },
  {
   "sec": "Categóricas",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma afirmação logicamente equivalente a essa:",
   "stem": [
    "Considere a afirmação: \"Todo arquivista é leitor.\""
   ],
   "alts": [
    "Se alguém é leitor, então é arquivista.",
    "Algum leitor não é arquivista.",
    "Nenhum arquivista é leitor.",
    "Se alguém é arquivista, então é leitor.",
    "Todo leitor é arquivista."
   ],
   "ans": "D",
   "comment": "\"Todo A é B\" = \"Se é A, então é B\".",
   "trap": "\"Se é leitor, é arquivista\" e \"todo leitor é arquivista\" invertem a ordem.",
   "n": 25
  },
  {
   "sec": "Categóricas",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma afirmação logicamente equivalente a essa:",
   "stem": [
    "Considere a afirmação: \"Todo servidor efetivo tem estabilidade.\""
   ],
   "alts": [
    "Quem não tem estabilidade não é servidor efetivo.",
    "Quem tem estabilidade é servidor efetivo.",
    "Quem não é servidor efetivo não tem estabilidade.",
    "Algum servidor efetivo não tem estabilidade.",
    "Nenhum servidor efetivo tem estabilidade."
   ],
   "ans": "A",
   "comment": "\"Todo A é B\" = \"Se é A, é B\", e a contrapositiva é \"Se não é B, não é A\".",
   "trap": "\"Quem tem estabilidade é efetivo\" é a recíproca; \"quem não é efetivo não tem estabilidade\" é a inversa.",
   "n": 26
  },
  {
   "sec": "Categóricas",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma afirmação logicamente equivalente a essa:",
   "stem": [
    "Considere a afirmação: \"Nenhum estagiário assina o livro de ponto.\""
   ],
   "alts": [
    "Todo estagiário assina o livro de ponto.",
    "Algum estagiário assina o livro de ponto.",
    "Nenhuma pessoa que assina o livro de ponto é estagiária.",
    "Toda pessoa que assina o livro de ponto é estagiária.",
    "Algum estagiário não assina o livro de ponto."
   ],
   "ans": "C",
   "comment": "\"Nenhum\" aceita trocar a ordem: se nenhum estagiário assina, ninguém que assina é estagiário.",
   "trap": "",
   "n": 27
  },
  {
   "sec": "Categóricas",
   "nivel": "Médio",
   "cmd": "Essas afirmações são classificadas como:",
   "stem": [
    "Considere as afirmações:",
    "\"Todo livro está catalogado.\"",
    "\"Nenhum livro está catalogado.\""
   ],
   "alts": [
    "contraditórias.",
    "subcontrárias.",
    "subalternas.",
    "equivalentes.",
    "contrárias."
   ],
   "ans": "E",
   "comment": "\"Todo\" (A) e \"nenhum\" (E) são contrárias: as duas não podem ser verdadeiras, mas podem ser as duas falsas (se só parte dos livros estiver catalogada).",
   "trap": "Contraditórias seriam \"todo\" e \"algum… não\".",
   "n": 28
  },
  {
   "sec": "Categóricas",
   "nivel": "Médio",
   "cmd": "Sabendo que a 1ª afirmação é falsa, a 2ª é:",
   "stem": [
    "Considere as afirmações:",
    "1ª: \"Todo livro está catalogado.\"",
    "2ª: \"Algum livro não está catalogado.\""
   ],
   "alts": [
    "falsa.",
    "verdadeira.",
    "indeterminada.",
    "verdadeira só se nenhum livro estiver catalogado.",
    "falsa só se todos os livros estiverem catalogados."
   ],
   "ans": "B",
   "comment": "São contraditórias: uma é a negação da outra. Se a primeira é falsa, a segunda é verdadeira.",
   "trap": "",
   "n": 29
  },
  {
   "sec": "Categóricas",
   "nivel": "Médio",
   "cmd": "Sabendo que a 1ª afirmação é verdadeira, a 2ª é:",
   "stem": [
    "Considere as afirmações:",
    "1ª: \"Algum aluno é monitor.\"",
    "2ª: \"Nenhum aluno é monitor.\""
   ],
   "alts": [
    "falsa.",
    "verdadeira.",
    "indeterminada.",
    "verdadeira só se todos forem monitores.",
    "impossível de avaliar."
   ],
   "ans": "A",
   "comment": "\"Algum\" e \"nenhum\" são contraditórias: se existe aluno monitor, é falso que nenhum seja.",
   "trap": "",
   "n": 30
  },
  {
   "sec": "Categóricas",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta um par de afirmações que PODEM ser verdadeiras ao mesmo tempo:",
   "stem": [],
   "alts": [
    "\"Todo A é B\" e \"Algum A não é B\"",
    "\"Nenhum A é B\" e \"Algum A é B\"",
    "\"Todo A é B\" e \"Nenhum A é B\"",
    "\"Algum A é B\" e \"Algum A não é B\"",
    "\"Algum A é B\" e \"Nenhum B é A\""
   ],
   "ans": "D",
   "comment": "I e O são subcontrárias: podem ser as duas verdadeiras (parte de A está em B, parte não). Os outros pares se contradizem.",
   "trap": "",
   "n": 31
  },
  {
   "sec": "Categóricas",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma afirmação logicamente equivalente a essa:",
   "stem": [
    "Considere a afirmação: \"Todo A não é B.\""
   ],
   "alts": [
    "Algum A não é B.",
    "Nenhum B é A.",
    "Algum B é A.",
    "Todo B é A.",
    "Nem todo A é B."
   ],
   "ans": "B",
   "comment": "\"Todo A não é B\" = \"Nenhum A é B\", e \"nenhum\" aceita trocar a ordem: \"Nenhum B é A\".",
   "trap": "",
   "n": 32
  },
  {
   "sec": "Categóricas",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma afirmação que NÃO é equivalente a essa:",
   "stem": [
    "Considere a afirmação: \"Todo leitor é sócio.\""
   ],
   "alts": [
    "Se alguém é leitor, então é sócio.",
    "Quem não é sócio não é leitor.",
    "Não existe leitor que não seja sócio.",
    "Nenhum leitor deixa de ser sócio.",
    "Todo sócio é leitor."
   ],
   "ans": "E",
   "comment": "\"Todo sócio é leitor\" é a recíproca: inverte a ordem. As outras dizem que todo leitor está dentro do grupo dos sócios.",
   "trap": "\"Não existe leitor que não seja sócio\" e \"nenhum leitor deixa de ser sócio\" parecem estranhas, mas são outras formas de dizer \"todo leitor é sócio\".",
   "n": 33
  },
  {
   "sec": "Categóricas",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, a afirmação necessariamente FALSA é:",
   "stem": [
    "Considere a afirmação: \"Nenhum A é B.\"",
    "Sabe-se que essa afirmação é verdadeira e que existem elementos em A e em B."
   ],
   "alts": [
    "Algum A não é B.",
    "Nenhum B é A.",
    "Algum B é A.",
    "Algum B não é A.",
    "Todo A não é B."
   ],
   "ans": "C",
   "comment": "\"Algum B é A\" diria que há um elemento nos dois grupos, o que \"nenhum\" proíbe. As outras continuam verdadeiras.",
   "trap": "",
   "n": 34
  },
  {
   "sec": "Categóricas",
   "nivel": "Difícil",
   "cmd": "Com base nessa informação, a afirmação cujo valor lógico fica INDETERMINADO (pode ser V ou F) é:",
   "stem": [
    "Considere a afirmação: \"Algum A não é B.\"",
    "Sabe-se que essa afirmação é verdadeira."
   ],
   "alts": [
    "Algum A é B.",
    "Todo A é B.",
    "Nem todo A é B.",
    "Algum A não é B.",
    "Não é verdade que todo A é B."
   ],
   "ans": "A",
   "comment": "Saber que há A fora de B não diz nada sobre haver A dentro de B. As demais ficam determinadas: \"todo A é B\" fica falsa e as outras três ficam verdadeiras.",
   "trap": "",
   "n": 35
  },
  {
   "sec": "Categóricas",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma afirmação logicamente equivalente a essa:",
   "stem": [
    "Considere a afirmação: \"Não existe leitor que não seja sócio.\""
   ],
   "alts": [
    "Nenhum leitor é sócio.",
    "Algum leitor não é sócio.",
    "Algum leitor é sócio.",
    "Todo leitor é sócio.",
    "Todo sócio é leitor."
   ],
   "ans": "D",
   "comment": "\"Não existe leitor que não seja sócio\" é a negação de \"algum leitor não é sócio\", que é \"todo leitor é sócio\".",
   "trap": "",
   "n": 36
  },
  {
   "sec": "Categóricas",
   "nivel": "Difícil",
   "cmd": "Sabendo que a 1ª afirmação é verdadeira e que existem arquivistas, a 2ª é:",
   "stem": [
    "Considere as afirmações:",
    "1ª: \"Todo arquivista é concursado.\"",
    "2ª: \"Algum arquivista é concursado.\""
   ],
   "alts": [
    "falsa.",
    "verdadeira.",
    "indeterminada.",
    "falsa se houver concursados que não são arquivistas.",
    "verdadeira só se todo concursado for arquivista."
   ],
   "ans": "B",
   "comment": "Subalternas: se todo arquivista é concursado e existe arquivista, então pelo menos um arquivista é concursado.",
   "trap": "",
   "n": 37
  },
  {
   "sec": "Categóricas",
   "nivel": "Difícil",
   "stem": [
    "Analise os itens a seguir:",
    "I. \"Todo leitor é sócio\" e \"Algum leitor não é sócio\" são contraditórias.",
    "II. \"Nenhum servidor é estagiário\" equivale a \"Nenhum estagiário é servidor\".",
    "III. \"Algum livro é raro\" e \"Algum livro não é raro\" não podem ser verdadeiras ao mesmo tempo."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em III.",
    "Apenas em I e II.",
    "Apenas em II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "O item I está certo: uma é a negação da outra. O item II está certo: no \"nenhum\", a ordem dos termos pode ser trocada. O item III está errado: as particulares (I e O) podem ser verdadeiras juntas; só não podem ser falsas juntas.",
   "trap": "Subcontrárias podem ser verdadeiras ao mesmo tempo.",
   "n": 38
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Todo aluno passou.\""
   ],
   "alts": [
    "Nenhum aluno passou.",
    "Todo aluno não passou.",
    "Algum aluno não passou.",
    "Algum aluno passou.",
    "Todo aluno reprovou."
   ],
   "ans": "C",
   "comment": "Troca \"todo\" por \"algum\" e nega \"passou\".",
   "trap": "\"Nenhum aluno passou\" é o erro clássico.",
   "n": 39
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Nenhuma sala está fechada.\""
   ],
   "alts": [
    "Alguma sala está fechada.",
    "Todas as salas estão fechadas.",
    "Alguma sala não está fechada.",
    "Nenhuma sala está aberta.",
    "Todas as salas estão abertas."
   ],
   "ans": "A",
   "comment": "\"Nenhuma\" vira \"alguma\", e o predicado fica sem o \"não\" que estava embutido.",
   "trap": "",
   "n": 40
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Existe um livro rasgado.\""
   ],
   "alts": [
    "Existe um livro que não está rasgado.",
    "Todo livro está rasgado.",
    "Algum livro não está rasgado.",
    "Pelo menos um livro está inteiro.",
    "Nenhum livro está rasgado."
   ],
   "ans": "E",
   "comment": "Negar \"existe um rasgado\" é dizer que não existe nenhum.",
   "trap": "",
   "n": 41
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Algum leitor não pagou a multa.\""
   ],
   "alts": [
    "Nenhum leitor pagou a multa.",
    "Algum leitor pagou a multa.",
    "Todo leitor não pagou a multa.",
    "Todo leitor pagou a multa.",
    "Pelo menos um leitor pagou a multa."
   ],
   "ans": "D",
   "comment": "Troca \"algum\" por \"todo\" e nega \"não pagou\": vira \"pagou\".",
   "trap": "",
   "n": 42
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Para negar essa afirmação, troca-se \"todo\" por:",
   "stem": [
    "Considere a afirmação \"Todo A é B\"."
   ],
   "alts": [
    "\"nenhum\", mantendo o resto.",
    "\"algum\", negando o predicado.",
    "\"qualquer\", mantendo o resto.",
    "\"cada\", negando o predicado.",
    "\"todo… não\"."
   ],
   "ans": "B",
   "comment": "A negação de \"Todo A é B\" é \"Algum A não é B\".",
   "trap": "\"Nenhum\" e \"todo… não\" dão a contrária, não a negação.",
   "n": 43
  },
  {
   "sec": "Negação",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Toda sala tem extintor.\""
   ],
   "alts": [
    "Nenhuma sala tem extintor.",
    "Toda sala não tem extintor.",
    "Alguma sala tem extintor.",
    "Pelo menos uma sala não tem extintor.",
    "Nenhuma sala deixa de ter extintor."
   ],
   "ans": "D",
   "comment": "Basta uma sala sem extintor para a frase ser falsa.",
   "trap": "\"Nenhuma sala deixa de ter extintor\" diz o mesmo que a frase original.",
   "n": 44
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Pelo menos um servidor chegou atrasado.\""
   ],
   "alts": [
    "Nenhum servidor chegou atrasado.",
    "Todos os servidores chegaram atrasados.",
    "Algum servidor não chegou atrasado.",
    "Pelo menos um servidor chegou cedo.",
    "Nem todos os servidores chegaram atrasados."
   ],
   "ans": "A",
   "comment": "Negar \"pelo menos um\" é dizer \"nenhum\".",
   "trap": "\"Pelo menos um servidor chegou cedo\" troca por antônimo e mantém \"pelo menos um\".",
   "n": 45
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Com base nessa informação, é correto afirmar que:",
   "stem": [
    "Considere a afirmação: \"Todo livro raro está no cofre.\"",
    "Sabe-se que essa afirmação é falsa."
   ],
   "alts": [
    "nenhum livro raro está no cofre.",
    "todo livro raro está fora do cofre.",
    "algum livro raro não está no cofre.",
    "algum livro que está no cofre não é raro.",
    "nenhum livro do cofre é raro."
   ],
   "ans": "C",
   "comment": "Se a frase é falsa, a negação é verdadeira: \"algum livro raro não está no cofre\".",
   "trap": "",
   "n": 46
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"À noite, nenhum ônibus para na biblioteca.\""
   ],
   "alts": [
    "De dia, algum ônibus para na biblioteca.",
    "À noite, todos os ônibus param na biblioteca.",
    "À noite, algum ônibus não para na biblioteca.",
    "De dia, nenhum ônibus para na biblioteca.",
    "À noite, algum ônibus para na biblioteca."
   ],
   "ans": "E",
   "comment": "Mantém \"à noite\" e troca \"nenhum\" por \"algum\".",
   "trap": "As alternativas com \"de dia\" trocam a noite: o resto da frase não muda.",
   "n": 47
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Nem todo leitor é sócio.\""
   ],
   "alts": [
    "Nenhum leitor é sócio.",
    "Todo leitor é sócio.",
    "Algum leitor não é sócio.",
    "Algum leitor é sócio.",
    "Nenhum sócio é leitor."
   ],
   "ans": "B",
   "comment": "\"Nem todo leitor é sócio\" já é a negação de \"todo leitor é sócio\". Negando de novo, volta ao \"todo\".",
   "trap": "",
   "n": 48
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta uma afirmação logicamente equivalente a essa:",
   "stem": [
    "Considere a afirmação: \"Não é verdade que todo servidor é concursado.\""
   ],
   "alts": [
    "Algum servidor não é concursado.",
    "Nenhum servidor é concursado.",
    "Todo servidor não é concursado.",
    "Algum servidor é concursado.",
    "Todo concursado é servidor."
   ],
   "ans": "A",
   "comment": "\"Não é verdade que todo…\" é a negação de \"todo\": \"algum… não\".",
   "trap": "",
   "n": 49
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Todo aluno estudou e fez a prova.\""
   ],
   "alts": [
    "Nenhum aluno estudou e fez a prova.",
    "Algum aluno não estudou e não fez a prova.",
    "Todo aluno não estudou ou não fez a prova.",
    "Algum aluno não estudou ou não fez a prova.",
    "Algum aluno estudou e fez a prova."
   ],
   "ans": "D",
   "comment": "Troca \"todo\" por \"algum\" e nega o predicado. O predicado é um \"e\": pela regra de De Morgan, vira \"não estudou ou não fez a prova\".",
   "trap": "\"Não estudou e não fez a prova\" usa o conectivo errado: basta falhar uma das duas coisas.",
   "n": 50
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "cmd": "Com base nessa informação, é correto afirmar que:",
   "stem": [
    "Considere a afirmação: \"Existe sala sem ar-condicionado.\"",
    "Sabe-se que essa afirmação é falsa."
   ],
   "alts": [
    "nenhuma sala tem ar-condicionado.",
    "toda sala tem ar-condicionado.",
    "alguma sala tem ar-condicionado.",
    "alguma sala não tem ar-condicionado.",
    "nem toda sala tem ar-condicionado."
   ],
   "ans": "B",
   "comment": "A negação de \"existe sala sem ar\" é \"toda sala tem ar\".",
   "trap": "\"Alguma sala não tem ar\" e \"nem toda sala tem ar\" repetem a frase original.",
   "n": 51
  },
  {
   "sec": "Negação",
   "nivel": "Médio",
   "stem": [
    "Analise os itens a seguir:",
    "I. A negação de \"Todo servidor votou\" é \"Nenhum servidor votou\".",
    "II. A negação de \"Nenhum computador está ligado\" é \"Algum computador está ligado\".",
    "III. A negação de \"Algum leitor reclamou\" é \"Nenhum leitor reclamou\"."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em I e II.",
    "Apenas em II e III.",
    "I, II e III."
   ],
   "ans": "D",
   "comment": "O item I está errado: a negação de \"todo\" é \"algum… não\": \"Algum servidor não votou\". O item II está certo: \"nenhum\" vira \"algum\". O item III está certo: \"algum\" vira \"nenhum\".",
   "trap": "\"Nenhum\" é o contrário de \"todo\", não a negação.",
   "n": 52
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Se todo aluno estudou, então a turma foi aprovada.\""
   ],
   "alts": [
    "Se algum aluno não estudou, então a turma não foi aprovada.",
    "Algum aluno não estudou e a turma foi aprovada.",
    "Se todo aluno estudou, então a turma não foi aprovada.",
    "Algum aluno não estudou ou a turma foi aprovada.",
    "Todo aluno estudou e a turma não foi aprovada."
   ],
   "ans": "E",
   "comment": "Negação do \"se… então\" (Aula 2): mantém a primeira parte, nega a segunda e usa \"e\". A primeira parte (\"todo aluno estudou\") fica como está.",
   "trap": "O quantificador só muda se for negado; aqui a primeira parte é mantida.",
   "n": 53
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Algum livro é raro e antigo.\""
   ],
   "alts": [
    "Algum livro não é raro e não é antigo.",
    "Todo livro é raro e antigo.",
    "Nenhum livro é raro e antigo.",
    "Algum livro não é raro ou não é antigo.",
    "Nenhum livro é raro ou antigo."
   ],
   "ans": "C",
   "comment": "Negar \"existe livro raro e antigo\" é dizer que não existe nenhum livro com as duas características.",
   "trap": "\"Nenhum livro é raro ou antigo\" é mais forte: proíbe livros só raros ou só antigos, o que a negação não exige.",
   "n": 54
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa:",
   "stem": [
    "Considere a proposição: \"Se todos os leitores devolveram os livros, então nenhum livro está atrasado.\""
   ],
   "alts": [
    "Se algum livro está atrasado, então algum leitor não devolveu o livro.",
    "Se nenhum livro está atrasado, então todos os leitores devolveram os livros.",
    "Se algum leitor não devolveu o livro, então algum livro está atrasado.",
    "Todos os leitores devolveram os livros e algum livro está atrasado.",
    "Se algum livro está atrasado, então nenhum leitor devolveu o livro."
   ],
   "ans": "A",
   "comment": "Contrapositiva: inverte e nega as duas partes. Negar \"nenhum livro está atrasado\" dá \"algum livro está atrasado\"; negar \"todos devolveram\" dá \"algum não devolveu\".",
   "trap": "Negar \"todos\" com \"nenhum\" é o erro clássico.",
   "n": 55
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Toda sala tem algum aluno estudando.\""
   ],
   "alts": [
    "Nenhuma sala tem aluno estudando.",
    "Toda sala tem algum aluno que não estuda.",
    "Alguma sala tem algum aluno que não estuda.",
    "Alguma sala não tem nenhum aluno estudando.",
    "Nenhuma sala tem todos os alunos estudando."
   ],
   "ans": "D",
   "comment": "Negar \"toda sala tem algum aluno estudando\" é achar uma sala onde não há nenhum aluno estudando: troca \"toda\" por \"alguma\" e \"algum\" por \"nenhum\".",
   "trap": "Com dois quantificadores, os dois mudam.",
   "n": 56
  },
  {
   "sec": "Negação",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta a negação lógica dessa proposição:",
   "stem": [
    "Considere a proposição: \"Nenhum candidato faltou ou se atrasou.\""
   ],
   "alts": [
    "Algum candidato faltou e se atrasou.",
    "Algum candidato faltou ou se atrasou.",
    "Todo candidato faltou ou se atrasou.",
    "Algum candidato não faltou e não se atrasou.",
    "Nenhum candidato compareceu."
   ],
   "ans": "B",
   "comment": "\"Nenhum… faltou ou se atrasou\" diz que ninguém fez nenhuma das duas coisas. Para negar, basta um candidato que tenha feito pelo menos uma.",
   "trap": "\"Faltou e se atrasou\" exige as duas coisas juntas.",
   "n": 57
  },
  {
   "sec": "Diagramas",
   "nivel": "Fácil",
   "cmd": "Em um diagrama lógico, essa afirmação é representada por:",
   "stem": [
    "Considere a afirmação: \"Nenhum peixe é mamífero.\""
   ],
   "alts": [
    "um conjunto dentro do outro.",
    "dois conjuntos cruzados, com x na parte comum.",
    "dois conjuntos separados, sem parte comum.",
    "dois conjuntos iguais.",
    "dois conjuntos cruzados, com x fora da parte comum."
   ],
   "ans": "C",
   "comment": "\"Nenhum\" não deixa elemento comum: os conjuntos ficam separados.",
   "trap": "",
   "n": 58
  },
  {
   "sec": "Diagramas",
   "nivel": "Fácil",
   "cmd": "Em um diagrama lógico, essa afirmação é representada por:",
   "stem": [
    "Considere a afirmação \"Algum A é B\"."
   ],
   "alts": [
    "A e B cruzados, com x na parte comum.",
    "A dentro de B.",
    "A e B separados.",
    "B dentro de A.",
    "A e B cruzados, com x em A fora de B."
   ],
   "ans": "A",
   "comment": "O x na parte comum mostra que existe pelo menos um elemento que é A e B.",
   "trap": "",
   "n": 59
  },
  {
   "sec": "Diagramas",
   "nivel": "Fácil",
   "cmd": "Em um diagrama lógico, essa afirmação é representada por:",
   "stem": [
    "Considere a afirmação \"Algum A não é B\"."
   ],
   "alts": [
    "A dentro de B.",
    "A e B separados.",
    "A e B cruzados, com x na parte comum.",
    "B dentro de A.",
    "A e B cruzados, com x em A fora de B."
   ],
   "ans": "E",
   "comment": "O x fica na parte de A que não pertence a B.",
   "trap": "",
   "n": 60
  },
  {
   "sec": "Diagramas",
   "nivel": "Fácil",
   "cmd": "Com base nessas afirmações, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Todo A é B.",
    "Lia é A."
   ],
   "alts": [
    "Lia não é B.",
    "Lia pode não ser B.",
    "todo B é Lia.",
    "Lia é B.",
    "nada se pode concluir."
   ],
   "ans": "D",
   "comment": "Lia está dentro de A, que está inteiro dentro de B.",
   "trap": "",
   "n": 61
  },
  {
   "sec": "Diagramas",
   "nivel": "Fácil",
   "cmd": "Com base nessas afirmações, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Todo A é B.",
    "Rui não é B."
   ],
   "alts": [
    "Rui é A.",
    "Rui não é A.",
    "Rui pode ser A.",
    "Rui é B.",
    "nada se pode concluir."
   ],
   "ans": "B",
   "comment": "Quem está fora de B está fora de A, porque A está dentro de B (é a contrapositiva).",
   "trap": "",
   "n": 62
  },
  {
   "sec": "Diagramas",
   "nivel": "Fácil",
   "cmd": "Com base nessas afirmações, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Todo A é B.",
    "Téo é B."
   ],
   "alts": [
    "Téo é A.",
    "Téo não é A.",
    "Téo não é B.",
    "não se pode concluir se Téo é A.",
    "todo B é A."
   ],
   "ans": "D",
   "comment": "Téo está em B, mas B tem uma parte fora de A. Ele pode ou não ser A.",
   "trap": "\"Téo é A\" inverte o \"todo\".",
   "n": 63
  },
  {
   "sec": "Diagramas",
   "nivel": "Médio",
   "cmd": "Com base nessas afirmações, é necessariamente verdadeiro que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Todo médico é servidor.",
    "Todo servidor é concursado."
   ],
   "alts": [
    "todo médico é concursado.",
    "todo concursado é médico.",
    "algum concursado não é servidor.",
    "nenhum médico é concursado.",
    "todo servidor é médico."
   ],
   "ans": "A",
   "comment": "Médicos dentro de servidores, servidores dentro de concursados: médicos dentro de concursados.",
   "trap": "",
   "n": 64
  },
  {
   "sec": "Diagramas",
   "nivel": "Médio",
   "cmd": "Com base nessas afirmações, é necessariamente verdadeiro que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Nenhum A é B.",
    "Todo C é A."
   ],
   "alts": [
    "algum C é B.",
    "todo B é C.",
    "nenhum C é B.",
    "algum B é A.",
    "todo A é C."
   ],
   "ans": "C",
   "comment": "C está dentro de A, e A não toca B. Então C também não toca B.",
   "trap": "",
   "n": 65
  },
  {
   "sec": "Diagramas",
   "nivel": "Médio",
   "cmd": "Com base nessas afirmações, é necessariamente verdadeiro que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Algum atleta é estudante.",
    "Nenhum estudante é fumante."
   ],
   "alts": [
    "nenhum atleta é fumante.",
    "algum fumante é estudante.",
    "todo atleta é estudante.",
    "algum atleta é fumante.",
    "algum atleta não é fumante."
   ],
   "ans": "E",
   "comment": "O atleta que é estudante (o x) não pode ser fumante, porque nenhum estudante é fumante.",
   "trap": "\"Nenhum atleta é fumante\" generaliza: outros atletas podem ser fumantes.",
   "n": 66
  },
  {
   "sec": "Diagramas",
   "nivel": "Médio",
   "cmd": "Com base nessas afirmações, é necessariamente verdadeiro que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Todo A é B.",
    "Algum A é C."
   ],
   "alts": [
    "todo C é B.",
    "algum B é C.",
    "nenhum B é C.",
    "todo B é A.",
    "algum C não é A."
   ],
   "ans": "B",
   "comment": "O A que é C também é B (todo A é B). Então existe alguém que é B e C.",
   "trap": "",
   "n": 67
  },
  {
   "sec": "Diagramas",
   "nivel": "Médio",
   "cmd": "Com base nessas afirmações, é necessariamente verdadeiro que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Todo leitor é sócio.",
    "Nenhum sócio é inadimplente."
   ],
   "alts": [
    "nenhum leitor é inadimplente.",
    "algum leitor é inadimplente.",
    "todo sócio é leitor.",
    "algum inadimplente é sócio.",
    "todo inadimplente é leitor."
   ],
   "ans": "A",
   "comment": "Leitores dentro de sócios; sócios separados de inadimplentes. Então leitores também ficam separados de inadimplentes.",
   "trap": "",
   "n": 68
  },
  {
   "sec": "Diagramas",
   "nivel": "Médio",
   "cmd": "Com base nessas afirmações, é necessariamente verdadeiro que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Todo A é B.",
    "Nenhum C é B."
   ],
   "alts": [
    "algum A é C.",
    "todo C é A.",
    "algum B é C.",
    "nenhum A é C.",
    "todo B é A."
   ],
   "ans": "D",
   "comment": "A está dentro de B, e C não toca B. Então C também não toca A.",
   "trap": "",
   "n": 69
  },
  {
   "sec": "Diagramas",
   "nivel": "Médio",
   "cmd": "Com base nessas afirmações, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Todo servidor da biblioteca usa crachá.",
    "Nenhum visitante usa crachá.",
    "Ana é visitante."
   ],
   "alts": [
    "Ana usa crachá.",
    "Ana não é servidora da biblioteca.",
    "Ana é servidora da biblioteca.",
    "algum visitante é servidor da biblioteca.",
    "nada se pode concluir sobre Ana."
   ],
   "ans": "B",
   "comment": "Ana é visitante, e nenhum visitante usa crachá: Ana não usa crachá. Todo servidor usa crachá, então quem não usa não é servidor.",
   "trap": "",
   "n": 70
  },
  {
   "sec": "Diagramas",
   "nivel": "Difícil",
   "cmd": "Com base nessas afirmações, é necessariamente verdadeiro que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Algum A é B.",
    "Algum B é C."
   ],
   "alts": [
    "algum A é C.",
    "nenhum A é C.",
    "todo B é C.",
    "algum C não é B.",
    "algum B é A."
   ],
   "ans": "E",
   "comment": "\"Algum A é B\" já garante \"algum B é A\" (o mesmo elemento). Sobre A e C, nada se conclui: os dois \"algum\" podem ser elementos diferentes.",
   "trap": "\"Algum A é C\" é o erro comum.",
   "n": 71
  },
  {
   "sec": "Diagramas",
   "nivel": "Difícil",
   "cmd": "Com base nessas afirmações, é necessariamente verdadeiro que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Nenhum A é B.",
    "Algum C é A."
   ],
   "alts": [
    "nenhum C é B.",
    "algum C é B.",
    "algum C não é B.",
    "todo A é C.",
    "algum B é C."
   ],
   "ans": "C",
   "comment": "O C que é A não pode ser B, porque nenhum A é B. Então existe C fora de B.",
   "trap": "",
   "n": 72
  },
  {
   "sec": "Diagramas",
   "nivel": "Difícil",
   "cmd": "Com base nessas afirmações, é necessariamente verdadeiro que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Todo A é B.",
    "Todo C é B.",
    "Sabe-se, ainda, que existem elementos em A, em B e em C."
   ],
   "alts": [
    "algum B é A.",
    "todo A é C.",
    "algum A é C.",
    "nenhum A é C.",
    "todo B é A."
   ],
   "ans": "A",
   "comment": "A está dentro de B, então algum B é A. Sobre A e C nada se conclui: os dois podem estar em partes diferentes de B ou se cruzar.",
   "trap": "Dois conjuntos dentro do mesmo conjunto não precisam se encontrar.",
   "n": 73
  },
  {
   "sec": "Diagramas",
   "nivel": "Difícil",
   "cmd": "Com base nessas afirmações, é necessariamente verdadeiro que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Algum A não é B.",
    "Todo C é B."
   ],
   "alts": [
    "algum C não é A.",
    "nenhum A é C.",
    "todo C é A.",
    "algum A não é C.",
    "algum A é C."
   ],
   "ans": "D",
   "comment": "O A que está fora de B também está fora de C, porque C está dentro de B.",
   "trap": "",
   "n": 74
  },
  {
   "sec": "Diagramas",
   "nivel": "Difícil",
   "cmd": "Com base nessas afirmações, é necessariamente verdadeiro que:",
   "stem": [
    "Considere verdadeiras as afirmações a seguir:",
    "Nenhum A é B.",
    "Todo B é C.",
    "Sabe-se, ainda, que existem elementos em A, em B e em C."
   ],
   "alts": [
    "nenhum A é C.",
    "algum C não é A.",
    "algum A é C.",
    "todo C é B.",
    "algum A não é C."
   ],
   "ans": "B",
   "comment": "Os elementos de B estão em C e fora de A. Então existe C que não é A.",
   "trap": "\"Nenhum A é C\" exagera: A pode tocar a parte de C que fica fora de B.",
   "n": 75
  },
  {
   "sec": "Diagramas",
   "nivel": "Difícil",
   "stem": [
    "Considere verdadeiras as afirmações \"Todo bibliotecário é graduado\" e \"Nenhum graduado é estagiário\", e analise os itens a seguir:",
    "I. Nenhum bibliotecário é estagiário.",
    "II. Todo graduado é bibliotecário.",
    "III. Algum estagiário é bibliotecário."
   ],
   "cmd": "Está correto o que se afirma:",
   "alts": [
    "Apenas em I.",
    "Apenas em II.",
    "Apenas em III.",
    "Apenas em I e II.",
    "Apenas em I e III."
   ],
   "ans": "A",
   "comment": "Bibliotecários ficam dentro de graduados, e graduados não encostam em estagiários. Então nenhum bibliotecário é estagiário (I certo). II inverte o \"todo\" e não é garantido. III contradiz I.",
   "trap": "\"Todo bibliotecário é graduado\" não permite inverter para \"todo graduado é bibliotecário\".",
   "n": 76
  }
 ]
});
