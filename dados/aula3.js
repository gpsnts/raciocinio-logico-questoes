// Questões da Aula 3 no formato da Fundação La Salle, nos mesmos blocos da apresentação.
window.AULAS = window.AULAS || [];
window.AULAS.push({
 "id": "aula3",
 "titulo": "Aula 3 · Quantificadores e diagramas lógicos",
 "formato": "banca",
 "blocos": [
  "Quantificadores",
  "Negação",
  "Categóricas",
  "Diagramas",
  "Com números"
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
   "n": 20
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
   "n": 21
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
   "n": 22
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
   "n": 23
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
   "n": 24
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
   "n": 25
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
   "n": 26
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
   "n": 27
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
   "n": 28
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
   "n": 29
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
   "n": 30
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
   "n": 31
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
   "n": 32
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
   "n": 33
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
   "n": 34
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
   "n": 35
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
   "n": 36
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
   "n": 37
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
   "n": 38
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
   "n": 39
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
   "n": 40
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
   "n": 41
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
   "n": 42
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
   "n": 43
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
   "n": 44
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
   "n": 45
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
   "n": 46
  },
  {
   "sec": "Categóricas",
   "nivel": "Médio",
   "cmd": "Sabendo que a 1ª afirmação é falsa, a 2ª é:",
   "stem": [
    "Considere as afirmações:",
    "1ª: \"Todo livro está catalogado.\"",
    "2ª: \"Nenhum livro está catalogado.\""
   ],
   "alts": [
    "verdadeira.",
    "falsa.",
    "equivalente à 1ª.",
    "indeterminada: pode ser verdadeira ou falsa.",
    "a negação da 1ª."
   ],
   "ans": "D",
   "comment": "Se \"todo livro está catalogado\" é falsa, existe pelo menos um livro sem catálogo. Isso não diz se algum outro está catalogado: \"nenhum está catalogado\" pode ser V (nenhum está) ou F (alguns estão).",
   "trap": "A negação de \"todo\" é \"algum… não\", não \"nenhum\". Por isso não dá para concluir.",
   "n": 47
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
   "comment": "A 2ª afirmação é a negação da 1ª (\"todo\" vira \"algum… não\"). Se a 1ª é falsa, a 2ª é verdadeira.",
   "trap": "",
   "n": 48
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
   "comment": "\"Nenhum aluno é monitor\" é a negação de \"Algum aluno é monitor\". Se existe aluno monitor, é falso que nenhum seja.",
   "trap": "",
   "n": 49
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
   "comment": "\"Algum A é B\" e \"Algum A não é B\" podem ser verdadeiras juntas: basta parte de A estar em B e parte não. Nos outros pares, uma afirmação é a negação da outra ou elas não podem ser verdadeiras juntas.",
   "trap": "",
   "n": 50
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
   "n": 51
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
   "n": 52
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
   "n": 53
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
   "n": 54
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
   "n": 55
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
   "comment": "Se todo arquivista é concursado e existe arquivista, então pelo menos um arquivista é concursado.",
   "trap": "",
   "n": 56
  },
  {
   "sec": "Categóricas",
   "nivel": "Difícil",
   "stem": [
    "Analise os itens a seguir:",
    "I. \"Algum leitor não é sócio\" é a negação de \"Todo leitor é sócio\".",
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
   "comment": "O item I está certo: \"todo\" se nega com \"algum… não\". O item II está certo: no \"nenhum\", a ordem dos termos pode ser trocada. O item III está errado: \"algum é\" e \"algum não é\" podem ser verdadeiras juntas, basta parte dos livros ser rara e parte não.",
   "trap": "\"Algum é\" e \"algum não é\" não são negação uma da outra.",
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
  },
  {
   "sec": "Com números",
   "nivel": "Fácil",
   "stem": [
    "Em uma turma, 25 alunos gostam de romance, 18 gostam de poesia e 8 gostam dos dois gêneros."
   ],
   "cmd": "O número de alunos que gostam de pelo menos um desses gêneros é:",
   "alts": [
    "35",
    "39",
    "43",
    "47",
    "51"
   ],
   "ans": "A",
   "comment": "Pelo menos um = 25 + 18 − 8 = 35. Os 8 foram contados duas vezes na soma.",
   "trap": "Somar 25 + 18 = 43 conta duas vezes quem gosta dos dois.",
   "n": 77
  },
  {
   "sec": "Com números",
   "nivel": "Fácil",
   "stem": [
    "Em uma biblioteca, 60 usuários usam o wi-fi, 45 usam os computadores e 20 usam os dois."
   ],
   "cmd": "O número de usuários que usam apenas o wi-fi é:",
   "alts": [
    "15",
    "20",
    "25",
    "35",
    "40"
   ],
   "ans": "E",
   "comment": "Apenas wi-fi = 60 − 20 = 40. Os 20 que usam os dois ficam no meio do diagrama.",
   "trap": "\"60 usam o wi-fi\" inclui quem também usa os computadores.",
   "n": 78
  },
  {
   "sec": "Com números",
   "nivel": "Fácil",
   "stem": [
    "Em uma pesquisa com 100 leitores, 55 leem jornal, 40 leem revista e 15 leem os dois."
   ],
   "cmd": "O número de leitores pesquisados que não leem nenhum dos dois é:",
   "alts": [
    "15",
    "20",
    "25",
    "30",
    "35"
   ],
   "ans": "B",
   "comment": "Pelo menos um = 55 + 40 − 15 = 80. Nenhum = 100 − 80 = 20.",
   "trap": "",
   "n": 79
  },
  {
   "sec": "Com números",
   "nivel": "Fácil",
   "stem": [
    "Em um diagrama com dois conjuntos, J representa os leitores de jornal e R, os leitores de revista."
   ],
   "cmd": "A região comum aos dois conjuntos representa as pessoas que:",
   "alts": [
    "leem apenas jornal.",
    "leem jornal e revista.",
    "não leem nenhum dos dois.",
    "leem apenas revista.",
    "leem pelo menos um dos dois, mas não os dois."
   ],
   "ans": "B",
   "comment": "A parte comum (o meio) é de quem está nos dois conjuntos ao mesmo tempo.",
   "trap": "E descreve as duas partes laterais juntas.",
   "n": 80
  },
  {
   "sec": "Com números",
   "nivel": "Fácil",
   "stem": [
    "Em uma pesquisa, pergunta-se quantos servidores fizeram \"pelo menos um\" de dois cursos oferecidos."
   ],
   "cmd": "A expressão \"pelo menos um\" corresponde aos servidores que fizeram:",
   "alts": [
    "exatamente um dos cursos.",
    "os dois cursos, apenas.",
    "um dos cursos ou os dois.",
    "nenhum dos cursos.",
    "apenas o primeiro curso."
   ],
   "ans": "C",
   "comment": "\"Pelo menos um\" inclui quem fez só um e quem fez os dois: é tudo menos a região de fora.",
   "trap": "\"Pelo menos um\" não exclui quem fez os dois.",
   "n": 81
  },
  {
   "sec": "Com números",
   "nivel": "Fácil",
   "stem": [
    "Em uma turma, todos os alunos participam de pelo menos uma atividade: 20 fazem teatro, 15 fazem coral e 5 fazem as duas."
   ],
   "cmd": "Quantos alunos há nessa turma?",
   "alts": [
    "15",
    "20",
    "25",
    "30",
    "40"
   ],
   "ans": "D",
   "comment": "Como todos participam de pelo menos uma, não há ninguém fora: total = 20 + 15 − 5 = 30.",
   "trap": "",
   "n": 82
  },
  {
   "sec": "Com números",
   "nivel": "Médio",
   "stem": [
    "Dos 90 servidores de um setor, 50 fizeram o curso de atendimento, 45 fizeram o curso de arquivo e 10 não fizeram nenhum dos dois."
   ],
   "cmd": "O número de servidores que fizeram os dois cursos é:",
   "alts": [
    "15",
    "20",
    "25",
    "30",
    "35"
   ],
   "ans": "A",
   "comment": "Pelo menos um = 90 − 10 = 80. Os dois = 50 + 45 − 80 = 15.",
   "trap": "Quando a pergunta é o meio, comece pelo total e tire quem está fora.",
   "n": 83
  },
  {
   "sec": "Com números",
   "nivel": "Médio",
   "stem": [
    "Em uma pesquisa sobre dois aplicativos, 12 pessoas usam apenas o primeiro, 18 usam apenas o segundo, 7 usam os dois e 3 não usam nenhum."
   ],
   "cmd": "O número de pessoas pesquisadas é:",
   "alts": [
    "30",
    "33",
    "37",
    "40",
    "43"
   ],
   "ans": "D",
   "comment": "Basta somar as quatro regiões: 12 + 18 + 7 + 3 = 40.",
   "trap": "Aqui os números já são das regiões (\"apenas\"): não se subtrai nada.",
   "n": 84
  },
  {
   "sec": "Com números",
   "nivel": "Médio",
   "stem": [
    "Em uma pesquisa, 30 pessoas leem apenas jornal, 20 leem apenas revista e 10 leem os dois."
   ],
   "cmd": "O número de pessoas que leem jornal é:",
   "alts": [
    "10",
    "20",
    "30",
    "35",
    "40"
   ],
   "ans": "E",
   "comment": "Quem lê jornal = só jornal + os dois = 30 + 10 = 40.",
   "trap": "\"Leem jornal\" inclui quem também lê revista.",
   "n": 85
  },
  {
   "sec": "Com números",
   "nivel": "Médio",
   "stem": [
    "Em uma pesquisa com 200 pessoas, 120 usam ônibus, 90 usam bicicleta e 40 não usam nenhum dos dois."
   ],
   "cmd": "A porcentagem das pessoas pesquisadas que usam os dois meios de transporte é:",
   "alts": [
    "20%",
    "25%",
    "30%",
    "40%",
    "45%"
   ],
   "ans": "B",
   "comment": "Pelo menos um = 200 − 40 = 160. Os dois = 120 + 90 − 160 = 50. 50 de 200 = 25%.",
   "trap": "",
   "n": 86
  },
  {
   "sec": "Com números",
   "nivel": "Médio",
   "stem": [
    "Em um grupo, 20 pessoas leem jornal. Dessas, 6 também leem revista, 5 também leem livros digitais e 2 leem os três materiais."
   ],
   "cmd": "O número de pessoas desse grupo que leem apenas jornal é:",
   "alts": [
    "9",
    "11",
    "13",
    "14",
    "15"
   ],
   "ans": "B",
   "comment": "Centro: 2. Só jornal e revista: 6 − 2 = 4. Só jornal e digital: 5 − 2 = 3. Apenas jornal: 20 − 4 − 3 − 2 = 11.",
   "trap": "Tirar 6 e 5 direto de 20 desconta o centro duas vezes (daria 9).",
   "n": 87
  },
  {
   "sec": "Com números",
   "nivel": "Médio",
   "stem": [
    "Em uma pesquisa sobre três serviços, 10 pessoas usam os serviços A e B, 8 usam A e C, 6 usam B e C, e 3 usam os três."
   ],
   "cmd": "O número de pessoas que usam exatamente dois desses serviços é:",
   "alts": [
    "9",
    "15",
    "18",
    "21",
    "24"
   ],
   "ans": "B",
   "comment": "Cada par sem o centro: (10 − 3) + (8 − 3) + (6 − 3) = 7 + 5 + 3 = 15.",
   "trap": "\"Exatamente dois\" exclui quem usa os três.",
   "n": 88
  },
  {
   "sec": "Com números",
   "nivel": "Médio",
   "stem": [
    "Analise os itens a seguir, sobre um diagrama com dois conjuntos A e B:",
    "I. O número de elementos em pelo menos um dos conjuntos é n(A) + n(B) − n(A e B).",
    "II. \"Apenas A\" inclui os elementos que estão em A e em B.",
    "III. Quem não está em nenhum dos conjuntos fica na região de fora."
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
   "comment": "I está certo: tira-se o meio, que foi somado duas vezes. II está errado: \"apenas A\" é só a parte de A fora de B. III está certo.",
   "trap": "",
   "n": 89
  },
  {
   "sec": "Com números",
   "nivel": "Difícil",
   "stem": [
    "Em uma pesquisa com 120 frequentadores de uma biblioteca, 50 leem jornal, 45 leem revista e 40 leem livros digitais. Além disso, 18 leem jornal e revista, 15 leem jornal e livros digitais, 12 leem revista e livros digitais, e 6 leem os três."
   ],
   "cmd": "O número de frequentadores pesquisados que não leem nenhum desses materiais é:",
   "alts": [
    "12",
    "16",
    "18",
    "20",
    "24"
   ],
   "ans": "E",
   "comment": "Pelo menos um = 50 + 45 + 40 − 18 − 15 − 12 + 6 = 96. Nenhum = 120 − 96 = 24.",
   "trap": "Depois de tirar os pares, soma-se de volta o centro.",
   "n": 90
  },
  {
   "sec": "Com números",
   "nivel": "Difícil",
   "stem": [
    "Em uma escola, 40 alunos fazem inglês, 35 fazem espanhol e 30 fazem francês. Sabe-se que 12 fazem inglês e espanhol, 10 fazem inglês e francês, 9 fazem espanhol e francês, e 5 fazem os três idiomas."
   ],
   "cmd": "O número de alunos que fazem apenas francês é:",
   "alts": [
    "16",
    "18",
    "19",
    "21",
    "25"
   ],
   "ans": "A",
   "comment": "Centro: 5. Só inglês e francês: 10 − 5 = 5. Só espanhol e francês: 9 − 5 = 4. Apenas francês: 30 − 5 − 4 − 5 = 16.",
   "trap": "",
   "n": 91
  },
  {
   "sec": "Com números",
   "nivel": "Difícil",
   "stem": [
    "Em uma pesquisa com 100 pessoas, 10 não usam nenhum de três serviços (A, B e C). Sabe-se que 45 usam A, 40 usam B, 35 usam C, 15 usam A e B, 12 usam A e C, e 10 usam B e C."
   ],
   "cmd": "O número de pessoas que usam os três serviços é:",
   "alts": [
    "3",
    "5",
    "6",
    "7",
    "9"
   ],
   "ans": "D",
   "comment": "Pelo menos um = 100 − 10 = 90. Pela fórmula: 45 + 40 + 35 − 15 − 12 − 10 + (os três) = 90, ou seja, 83 + (os três) = 90. Os três = 7.",
   "trap": "",
   "n": 92
  },
  {
   "sec": "Com números",
   "nivel": "Difícil",
   "stem": [
    "Em uma pesquisa, 70 pessoas leem jornal, 50 leem revista, 25 leem apenas revista e 15 não leem nenhum dos dois."
   ],
   "cmd": "O número de pessoas pesquisadas é:",
   "alts": [
    "105",
    "110",
    "120",
    "125",
    "135"
   ],
   "ans": "B",
   "comment": "Os dois = 50 − 25 = 25. Apenas jornal = 70 − 25 = 45. Total = 45 + 25 + 25 + 15 = 110.",
   "trap": "Descubra o meio primeiro a partir do \"apenas\".",
   "n": 93
  },
  {
   "sec": "Com números",
   "nivel": "Difícil",
   "stem": [
    "Em um grupo de 60 pessoas, 30 leem romance, 25 leem suspense e 20 leem poesia; 10 leem romance e suspense, 8 leem romance e poesia, 6 leem suspense e poesia, e 4 leem os três gêneros. Analise os itens a seguir:",
    "I. 16 pessoas leem apenas romance.",
    "II. 55 pessoas leem pelo menos um dos três gêneros.",
    "III. 10 pessoas não leem nenhum dos três gêneros."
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
   "comment": "I: apenas romance = 30 − (10 − 4) − (8 − 4) − 4 = 16, certo. II: 30 + 25 + 20 − 10 − 8 − 6 + 4 = 55, certo. III: nenhum = 60 − 55 = 5, errado.",
   "trap": "",
   "n": 94
  }
 ]
});
