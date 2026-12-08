// Questões da Aula 4 no formato da Fundação La Salle, nos mesmos blocos da apresentação.
window.AULAS = window.AULAS || [];
window.AULAS.push({
 "id": "aula4",
 "titulo": "Aula 4 · Lógica de argumentação",
 "formato": "banca",
 "blocos": [
  "Estrutura",
  "Validade",
  "Se… então",
  "Quantificadores",
  "Analogias"
 ],
 "questoes": [
  {
   "sec": "Estrutura",
   "nivel": "Fácil",
   "cmd": "Nesse argumento, a conclusão é:",
   "stem": [
    "Considere o argumento:",
    "\"Todo servidor efetivo tem matrícula. Joana é servidora efetiva. Portanto, Joana tem matrícula.\""
   ],
   "alts": [
    "Todo servidor efetivo tem matrícula.",
    "Joana é servidora efetiva.",
    "Joana tem matrícula.",
    "Toda pessoa que tem matrícula é servidora efetiva.",
    "Joana não tem matrícula."
   ],
   "ans": "C",
   "comment": "\"Portanto\" anuncia a conclusão: \"Joana tem matrícula\". As duas primeiras frases são as premissas.",
   "trap": "D inverte a primeira premissa e não faz parte do argumento.",
   "n": 1
  },
  {
   "sec": "Estrutura",
   "nivel": "Fácil",
   "cmd": "Nesse argumento, as premissas são:",
   "stem": [
    "Considere o argumento:",
    "\"Se a sala está cheia, a reunião é adiada. A sala está cheia. Logo, a reunião é adiada.\""
   ],
   "alts": [
    "apenas \"a reunião é adiada\".",
    "as três frases do texto.",
    "\"A sala está cheia\" e \"a reunião é adiada\".",
    "apenas \"Se a sala está cheia, a reunião é adiada\".",
    "\"Se a sala está cheia, a reunião é adiada\" e \"A sala está cheia\"."
   ],
   "ans": "E",
   "comment": "As premissas são as razões que vêm antes de \"logo\". A frase depois de \"logo\" é a conclusão.",
   "trap": "\"A reunião é adiada\" é a conclusão, não premissa.",
   "n": 2
  },
  {
   "sec": "Estrutura",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma palavra que normalmente indica a conclusão de um argumento:",
   "stem": [],
   "alts": [
    "pois",
    "porque",
    "visto que",
    "já que",
    "portanto"
   ],
   "ans": "E",
   "comment": "\"Portanto\" vem antes da conclusão. As outras palavras introduzem premissas (razões).",
   "trap": "\"Pois\" e \"porque\" anunciam a razão, não a conclusão.",
   "n": 3
  },
  {
   "sec": "Estrutura",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta uma expressão que normalmente introduz uma premissa:",
   "stem": [],
   "alts": [
    "logo",
    "consequentemente",
    "por isso",
    "uma vez que",
    "assim"
   ],
   "ans": "D",
   "comment": "\"Uma vez que\" apresenta a razão (premissa). As outras anunciam a conclusão.",
   "trap": "",
   "n": 4
  },
  {
   "sec": "Estrutura",
   "nivel": "Fácil",
   "cmd": "Na lógica, um silogismo é um argumento formado por:",
   "stem": [],
   "alts": [
    "uma premissa e duas conclusões.",
    "uma única premissa, sem conclusão.",
    "três premissas e nenhuma conclusão.",
    "apenas uma conclusão.",
    "duas premissas e uma conclusão."
   ],
   "ans": "E",
   "comment": "O silogismo tem exatamente duas premissas e uma conclusão.",
   "trap": "",
   "n": 5
  },
  {
   "sec": "Estrutura",
   "nivel": "Fácil",
   "cmd": "A conclusão desse argumento é:",
   "stem": [
    "Considere o texto:",
    "\"O acervo deve ser digitalizado, porque os livros antigos estão se desgastando.\""
   ],
   "alts": [
    "Os livros antigos estão se desgastando.",
    "Os livros antigos são raros.",
    "Os livros antigos devem ser descartados.",
    "O acervo não se desgasta.",
    "O acervo deve ser digitalizado."
   ],
   "ans": "E",
   "comment": "\"Porque\" introduz a razão. A frase defendida, que vem antes, é a conclusão.",
   "trap": "A conclusão pode vir no começo do texto.",
   "n": 6
  },
  {
   "sec": "Estrutura",
   "nivel": "Médio",
   "cmd": "Nesse argumento, a conclusão é:",
   "stem": [
    "Considere o texto:",
    "\"Como a biblioteca recebeu novos computadores e a internet foi ampliada, os usuários poderão consultar o catálogo on-line.\""
   ],
   "alts": [
    "A biblioteca recebeu novos computadores.",
    "A internet foi ampliada.",
    "Não há conclusão, pois o texto não usa a palavra \"logo\".",
    "A biblioteca recebeu novos computadores e a internet foi ampliada.",
    "Os usuários poderão consultar o catálogo on-line."
   ],
   "ans": "E",
   "comment": "\"Como\" introduz as razões (computadores novos e internet ampliada). O que elas sustentam é a conclusão.",
   "trap": "Nem todo argumento usa \"logo\".",
   "n": 7
  },
  {
   "sec": "Estrutura",
   "nivel": "Médio",
   "cmd": "Está correto o que se afirma:",
   "stem": [
    "Analise os itens a seguir:",
    "I. Em um argumento, a conclusão sempre aparece na última frase.",
    "II. \"Pois\" e \"já que\" costumam introduzir premissas.",
    "III. Um argumento pode ter mais de duas premissas."
   ],
   "alts": [
    "Apenas I.",
    "Apenas II.",
    "Apenas I e II.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "D",
   "comment": "I está errado: a conclusão pode vir no começo ou no meio. II e III estão certos.",
   "trap": "",
   "n": 8
  },
  {
   "sec": "Estrutura",
   "nivel": "Médio",
   "cmd": "Nesse argumento, a frase \"Marta não recebeu o e-mail de confirmação\" é:",
   "stem": [
    "Considere o argumento:",
    "\"Todos os inscritos receberam o e-mail de confirmação. Marta não recebeu o e-mail de confirmação. Portanto, Marta não está inscrita.\""
   ],
   "alts": [
    "a conclusão.",
    "uma frase sem relação com o argumento.",
    "a negação da conclusão.",
    "uma premissa.",
    "uma pergunta."
   ],
   "ans": "D",
   "comment": "É uma das razões usadas para chegar a \"Marta não está inscrita\", que é a conclusão.",
   "trap": "",
   "n": 9
  },
  {
   "sec": "Estrutura",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta um argumento, isto é, um texto em que uma afirmação é apresentada como consequência de outras:",
   "stem": [],
   "alts": [
    "A biblioteca abre às 8h. A sala de leitura fica no segundo andar.",
    "Que horas a biblioteca abre?",
    "Feche a porta ao sair.",
    "Choveu muito ontem; por isso, a feira foi cancelada.",
    "A biblioteca tem três mil livros e duzentas revistas."
   ],
   "ans": "D",
   "comment": "Só em D uma afirmação (a feira foi cancelada) é apresentada como consequência de outra (choveu). As demais são informações soltas, pergunta ou ordem.",
   "trap": "Duas informações juntas não formam argumento se uma não sustenta a outra.",
   "n": 10
  },
  {
   "sec": "Estrutura",
   "nivel": "Médio",
   "cmd": "Sobre esse argumento, é correto afirmar que:",
   "stem": [
    "Considere o texto:",
    "\"Paulo chegou atrasado. Afinal, o ônibus quebrou no caminho, e ele não tinha outra condução.\""
   ],
   "alts": [
    "\"Paulo chegou atrasado\" é a conclusão, sustentada pelas outras duas afirmações.",
    "\"O ônibus quebrou no caminho\" é a conclusão.",
    "o texto não tem premissas.",
    "\"afinal\" indica que a frase seguinte é a conclusão.",
    "o texto tem três conclusões."
   ],
   "ans": "A",
   "comment": "\"Afinal\" introduz as razões. Elas explicam o atraso, que é a conclusão.",
   "trap": "A conclusão veio primeiro.",
   "n": 11
  },
  {
   "sec": "Estrutura",
   "nivel": "Médio",
   "cmd": "Sobre esse argumento, é correto afirmar que:",
   "stem": [
    "Considere o argumento:",
    "\"Se o projeto for aprovado, a sala será reformada. Se a sala for reformada, o acervo será transferido. Logo, se o projeto for aprovado, o acervo será transferido.\""
   ],
   "alts": [
    "tem duas premissas e uma conclusão.",
    "tem três premissas e nenhuma conclusão.",
    "tem uma premissa e duas conclusões.",
    "a sua conclusão é \"a sala será reformada\".",
    "não é um argumento, pois todas as frases usam \"se\"."
   ],
   "ans": "A",
   "comment": "As duas primeiras frases são premissas; a frase depois de \"logo\" é a conclusão. É um silogismo.",
   "trap": "Uma conclusão também pode ser um \"se… então\".",
   "n": 12
  },
  {
   "sec": "Estrutura",
   "nivel": "Médio",
   "cmd": "Em um argumento, as premissas são:",
   "stem": [],
   "alts": [
    "as afirmações apresentadas como razões para aceitar a conclusão.",
    "as afirmações que sempre aparecem no fim do texto.",
    "as perguntas feitas ao leitor.",
    "as afirmações que precisam ser falsas.",
    "as conclusões secundárias do texto."
   ],
   "ans": "A",
   "comment": "Premissas são as razões; a conclusão é o que elas sustentam.",
   "trap": "",
   "n": 13
  },
  {
   "sec": "Estrutura",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que identifica corretamente a conclusão e as premissas desse argumento:",
   "stem": [
    "Considere o texto:",
    "\"Os leitores devem renovar os empréstimos pelo site, já que o balcão ficará fechado em janeiro. Além disso, o site permite renovar a qualquer hora.\""
   ],
   "alts": [
    "Conclusão: \"o balcão ficará fechado em janeiro\"; premissas: as outras duas afirmações.",
    "Conclusão: \"o balcão ficará fechado em janeiro e o site permite renovar a qualquer hora\".",
    "Conclusão: \"o site permite renovar a qualquer hora\"; premissa: \"o balcão ficará fechado em janeiro\".",
    "O texto tem duas conclusões e nenhuma premissa.",
    "Conclusão: \"os leitores devem renovar os empréstimos pelo site\"; premissas: \"o balcão ficará fechado em janeiro\" e \"o site permite renovar a qualquer hora\"."
   ],
   "ans": "E",
   "comment": "\"Já que\" e \"além disso\" trazem razões. Elas sustentam a recomendação do início, que é a conclusão.",
   "trap": "\"Além disso\" acrescenta outra premissa, não uma conclusão.",
   "n": 14
  },
  {
   "sec": "Estrutura",
   "nivel": "Difícil",
   "cmd": "Está correto o que se afirma:",
   "stem": [
    "Considere o argumento:",
    "\"Nenhum livro de referência pode ser emprestado. Os dicionários são livros de referência. Portanto, os dicionários não podem ser emprestados.\"",
    "Analise os itens a seguir:",
    "I. O argumento é um silogismo.",
    "II. \"Os dicionários são livros de referência\" é uma premissa.",
    "III. \"Portanto\" indica a conclusão."
   ],
   "alts": [
    "Apenas I.",
    "Apenas II.",
    "Apenas I e III.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "E",
   "comment": "Duas premissas e uma conclusão (silogismo); a segunda frase é premissa; \"portanto\" anuncia a conclusão.",
   "trap": "",
   "n": 15
  },
  {
   "sec": "Estrutura",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa em que a conclusão aparece ANTES das premissas:",
   "stem": [],
   "alts": [
    "Todo sócio paga mensalidade. Ana é sócia. Logo, Ana paga mensalidade.",
    "O sistema está fora do ar. Portanto, os empréstimos serão anotados à mão.",
    "A reunião foi adiada, pois o diretor está em viagem.",
    "Choveu; por isso, o evento foi transferido.",
    "Se há greve, a biblioteca fecha. Há greve. Assim, a biblioteca fecha."
   ],
   "ans": "C",
   "comment": "Em C, \"pois\" introduz a razão depois da conclusão (\"a reunião foi adiada\"). Nas outras, a conclusão vem no fim, depois de \"logo\", \"portanto\", \"por isso\" ou \"assim\".",
   "trap": "",
   "n": 16
  },
  {
   "sec": "Estrutura",
   "nivel": "Difícil",
   "cmd": "Está correto o que se afirma:",
   "stem": [
    "Considere o argumento:",
    "\"A palestra é no auditório ou na sala 3. A palestra não é no auditório. Então, a palestra é na sala 3.\"",
    "Analise os itens a seguir:",
    "I. O argumento tem duas premissas.",
    "II. A conclusão é \"a palestra não é no auditório\".",
    "III. A palavra \"então\" introduz a conclusão."
   ],
   "alts": [
    "Apenas I.",
    "Apenas II.",
    "Apenas I e II.",
    "Apenas I e III.",
    "I, II e III."
   ],
   "ans": "D",
   "comment": "São duas premissas; a conclusão, depois de \"então\", é \"a palestra é na sala 3\". II está errado.",
   "trap": "",
   "n": 17
  },
  {
   "sec": "Estrutura",
   "nivel": "Difícil",
   "cmd": "No texto, as expressões \"sabe-se que\", \"ora\" e \"por conseguinte\" introduzem, respectivamente:",
   "stem": [
    "Considere o texto:",
    "\"Sabe-se que todo bibliotecário do município fez concurso. Ora, Pedro é bibliotecário do município. Por conseguinte, Pedro fez concurso.\""
   ],
   "alts": [
    "premissa, premissa e conclusão.",
    "conclusão, premissa e premissa.",
    "premissa, conclusão e conclusão.",
    "conclusão, conclusão e premissa.",
    "premissa, conclusão e premissa."
   ],
   "ans": "A",
   "comment": "\"Sabe-se que\" e \"ora\" apresentam fatos usados como razões; \"por conseguinte\" equivale a \"portanto\".",
   "trap": "\"Por conseguinte\" é sinônimo de \"logo\".",
   "n": 18
  },
  {
   "sec": "Validade",
   "nivel": "Fácil",
   "cmd": "Um argumento é chamado de inválido quando:",
   "stem": [],
   "alts": [
    "suas premissas são falsas.",
    "sua conclusão é falsa.",
    "é possível ter todas as premissas verdadeiras e a conclusão falsa.",
    "tem mais de duas premissas.",
    "usa a palavra \"logo\"."
   ],
   "ans": "C",
   "comment": "Inválido: a forma permite premissas verdadeiras com conclusão falsa.",
   "trap": "A e B falam da verdade das frases, não da forma.",
   "n": 19
  },
  {
   "sec": "Validade",
   "nivel": "Fácil",
   "cmd": "Se um argumento é válido e todas as suas premissas são verdadeiras, então a sua conclusão:",
   "stem": [],
   "alts": [
    "é necessariamente verdadeira.",
    "é necessariamente falsa.",
    "pode ser verdadeira ou falsa.",
    "passa a ser uma premissa.",
    "não tem valor lógico."
   ],
   "ans": "A",
   "comment": "É a definição de validade: premissas verdadeiras garantem conclusão verdadeira.",
   "trap": "",
   "n": 20
  },
  {
   "sec": "Validade",
   "nivel": "Fácil",
   "cmd": "A validade é uma característica:",
   "stem": [],
   "alts": [
    "de cada frase isolada.",
    "apenas da conclusão.",
    "apenas das premissas.",
    "do argumento, e depende da forma como as premissas se ligam à conclusão.",
    "das frases que são verdadeiras no mundo real."
   ],
   "ans": "D",
   "comment": "Frases são verdadeiras ou falsas; argumentos são válidos ou inválidos, conforme a forma.",
   "trap": "",
   "n": 21
  },
  {
   "sec": "Validade",
   "nivel": "Fácil",
   "cmd": "Em um argumento válido, NÃO pode ocorrer:",
   "stem": [],
   "alts": [
    "premissas verdadeiras e conclusão verdadeira.",
    "premissas falsas e conclusão falsa.",
    "uma premissa falsa, uma verdadeira e conclusão verdadeira.",
    "premissas falsas e conclusão verdadeira.",
    "premissas verdadeiras e conclusão falsa."
   ],
   "ans": "E",
   "comment": "É o único caso proibido para argumentos válidos.",
   "trap": "",
   "n": 22
  },
  {
   "sec": "Validade",
   "nivel": "Fácil",
   "cmd": "Um argumento inválido também é chamado de:",
   "stem": [],
   "alts": [
    "tautologia.",
    "premissa.",
    "silogismo válido.",
    "falácia.",
    "conclusão."
   ],
   "ans": "D",
   "comment": "Argumento inválido = falácia (ou sofisma).",
   "trap": "",
   "n": 23
  },
  {
   "sec": "Validade",
   "nivel": "Fácil",
   "cmd": "Sobre esse argumento, é correto afirmar que ele é:",
   "stem": [
    "Considere o argumento:",
    "\"Todo gato é verde. Todo ser verde sabe ler. Logo, todo gato sabe ler.\""
   ],
   "alts": [
    "inválido, pois gatos não são verdes.",
    "inválido, pois tem duas premissas.",
    "inválido, pois sua conclusão é falsa.",
    "válido, pois sua conclusão é verdadeira.",
    "válido, mesmo tendo premissas falsas."
   ],
   "ans": "E",
   "comment": "A forma \"Todo A é B; todo B é C; logo, todo A é C\" é válida. Premissas falsas não mudam isso.",
   "trap": "Validade não depende da verdade das frases.",
   "n": 24
  },
  {
   "sec": "Validade",
   "nivel": "Médio",
   "cmd": "Sobre esse argumento, é correto afirmar que ele é:",
   "stem": [
    "Considere o argumento:",
    "\"Todo cachorro é mamífero. Todo gato é mamífero. Logo, todo gato é cachorro.\""
   ],
   "alts": [
    "válido, pois as premissas são verdadeiras.",
    "inválido, pois as premissas são falsas.",
    "válido, pois tem duas premissas.",
    "inválido, pois tem premissas verdadeiras e conclusão falsa.",
    "válido, pois a conclusão é falsa."
   ],
   "ans": "D",
   "comment": "As premissas são verdadeiras e a conclusão é falsa: isso só acontece em argumento inválido.",
   "trap": "",
   "n": 25
  },
  {
   "sec": "Validade",
   "nivel": "Médio",
   "cmd": "Sobre esse argumento, é correto afirmar que ele é:",
   "stem": [
    "Considere o argumento:",
    "\"Todo número par é inteiro. Todo múltiplo de 4 é inteiro. Logo, todo múltiplo de 4 é par.\""
   ],
   "alts": [
    "válido, pois premissas e conclusão são verdadeiras.",
    "inválido, pois uma premissa é falsa.",
    "válido, pois a conclusão é verdadeira.",
    "inválido, pois a conclusão é falsa.",
    "inválido, embora premissas e conclusão sejam verdadeiras."
   ],
   "ans": "E",
   "comment": "Tudo é verdadeiro, mas a forma \"Todo A é B; todo C é B; logo, todo C é A\" é inválida: a conclusão não decorre das premissas.",
   "trap": "Frases verdadeiras não garantem validade.",
   "n": 26
  },
  {
   "sec": "Validade",
   "nivel": "Médio",
   "cmd": "Está correto o que se afirma:",
   "stem": [
    "Analise os itens a seguir:",
    "I. Todo argumento com conclusão verdadeira é válido.",
    "II. Um argumento inválido pode ter premissas e conclusão verdadeiras.",
    "III. Se a conclusão de um argumento válido é falsa, pelo menos uma premissa é falsa."
   ],
   "alts": [
    "Apenas I.",
    "Apenas II.",
    "Apenas III.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "D",
   "comment": "I está errado: a conclusão pode ser verdadeira por acaso. II está certo (exemplo: múltiplos de 4). III está certo: se todas as premissas fossem verdadeiras, a conclusão seria.",
   "trap": "",
   "n": 27
  },
  {
   "sec": "Validade",
   "nivel": "Médio",
   "cmd": "Logo, é correto afirmar que:",
   "stem": [
    "Um argumento válido tem conclusão falsa."
   ],
   "alts": [
    "todas as premissas são verdadeiras.",
    "pelo menos uma premissa é falsa.",
    "todas as premissas são falsas.",
    "o argumento é, na verdade, inválido.",
    "nada se pode dizer sobre as premissas."
   ],
   "ans": "B",
   "comment": "Se todas as premissas fossem verdadeiras, a conclusão teria que ser verdadeira. Então alguma é falsa, mas não necessariamente todas.",
   "trap": "C exagera: basta uma falsa.",
   "n": 28
  },
  {
   "sec": "Validade",
   "nivel": "Médio",
   "cmd": "Logo, esse argumento:",
   "stem": [
    "Um argumento tem todas as premissas verdadeiras e a conclusão falsa."
   ],
   "alts": [
    "é válido.",
    "é uma tautologia.",
    "pode ser válido ou inválido.",
    "é inválido.",
    "é um silogismo válido."
   ],
   "ans": "D",
   "comment": "Premissas verdadeiras com conclusão falsa é exatamente o que um argumento válido não permite.",
   "trap": "",
   "n": 29
  },
  {
   "sec": "Validade",
   "nivel": "Médio",
   "cmd": "Sobre esse argumento, é correto afirmar que:",
   "stem": [
    "Um argumento tem todas as premissas falsas e a conclusão verdadeira."
   ],
   "alts": [
    "é necessariamente válido.",
    "é necessariamente inválido.",
    "não é um argumento.",
    "é necessariamente uma falácia.",
    "pode ser válido ou inválido; só a forma decide."
   ],
   "ans": "E",
   "comment": "Essa combinação é permitida tanto em argumentos válidos quanto em inválidos.",
   "trap": "",
   "n": 30
  },
  {
   "sec": "Validade",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta um argumento válido com premissas falsas:",
   "stem": [],
   "alts": [
    "Todo peixe é mamífero. Todo mamífero voa. Logo, todo peixe voa.",
    "Todo cão é animal. Todo gato é animal. Logo, todo gato é cão.",
    "Algum livro é azul. Algum objeto azul é caro. Logo, algum livro é caro.",
    "Todo cão é animal. Rex é animal. Logo, Rex é cão.",
    "Todo planeta gira. A Terra gira. Logo, a Terra é um planeta."
   ],
   "ans": "A",
   "comment": "A tem a forma válida \"Todo A é B; todo B é C; logo, todo A é C\", com premissas falsas. As demais têm formas inválidas.",
   "trap": "E tem premissas e conclusão verdadeiras, mas a forma é inválida.",
   "n": 31
  },
  {
   "sec": "Validade",
   "nivel": "Difícil",
   "cmd": "São válidos os argumentos:",
   "stem": [
    "Considere os argumentos a seguir:",
    "I. Todo médico é graduado. Todo graduado estudou. Logo, todo médico estudou.",
    "II. Todo médico é graduado. Todo dentista é graduado. Logo, todo dentista é médico.",
    "III. Nenhum peixe é ave. Algum animal de estimação é peixe. Logo, algum animal de estimação não é ave."
   ],
   "alts": [
    "Apenas I.",
    "Apenas II.",
    "Apenas I e III.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "I encadeia dois \"todo\". III tira do grupo das aves o animal que é peixe. II é a forma inválida \"Todo A é B; todo C é B; logo, todo C é A\".",
   "trap": "",
   "n": 32
  },
  {
   "sec": "Validade",
   "nivel": "Difícil",
   "cmd": "Está correto o que se afirma:",
   "stem": [
    "Considere um argumento cujas premissas são todas verdadeiras.",
    "Analise os itens a seguir:",
    "I. Se ele for válido, a conclusão é verdadeira.",
    "II. Se a conclusão for verdadeira, ele é válido.",
    "III. Se a conclusão for falsa, ele é inválido."
   ],
   "alts": [
    "Apenas I.",
    "Apenas II.",
    "Apenas I e III.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "I é a definição. III é a contrapositiva de I. II é a recíproca: a conclusão pode ser verdadeira sem decorrer das premissas.",
   "trap": "II é a \"recíproca\" da definição.",
   "n": 33
  },
  {
   "sec": "Validade",
   "nivel": "Difícil",
   "cmd": "Para mostrar que esse argumento é inválido, basta encontrar uma situação em que:",
   "stem": [
    "Considere o argumento:",
    "\"Todo leitor é sócio. Todo estudante é sócio. Logo, todo estudante é leitor.\""
   ],
   "alts": [
    "as premissas sejam falsas e a conclusão verdadeira.",
    "todas as frases sejam falsas.",
    "todas as frases sejam verdadeiras.",
    "as premissas sejam verdadeiras e a conclusão falsa.",
    "a conclusão seja verdadeira."
   ],
   "ans": "D",
   "comment": "Um único caso com premissas verdadeiras e conclusão falsa já mostra que a forma não garante a conclusão.",
   "trap": "",
   "n": 34
  },
  {
   "sec": "Validade",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que descreve uma situação em que as premissas são verdadeiras e a conclusão é falsa:",
   "stem": [
    "Considere o argumento:",
    "\"Todo leitor é sócio. Todo estudante é sócio. Logo, todo estudante é leitor.\""
   ],
   "alts": [
    "Todos os sócios são leitores e estudantes.",
    "Todos os leitores e todos os estudantes são sócios, e Bia é estudante, mas não é leitora.",
    "Bia é leitora, mas não é sócia.",
    "Nenhum estudante é sócio.",
    "Todo sócio é leitor, e todo estudante é sócio."
   ],
   "ans": "B",
   "comment": "Em B as duas premissas valem e Bia é uma estudante que não é leitora: a conclusão falha. Em A e E a conclusão é verdadeira; em C e D uma premissa é falsa.",
   "trap": "E: se todo sócio é leitor, todo estudante (que é sócio) é leitor.",
   "n": 35
  },
  {
   "sec": "Validade",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa correta:",
   "stem": [],
   "alts": [
    "Todo argumento com premissas falsas é inválido.",
    "Todo argumento com conclusão verdadeira é válido.",
    "A validade de um argumento depende de a conclusão ser verdadeira no mundo real.",
    "Um argumento válido pode ter premissas verdadeiras e conclusão falsa.",
    "Um argumento válido pode ter premissas falsas e conclusão verdadeira."
   ],
   "ans": "E",
   "comment": "Exemplo: \"Todo peixe é mamífero. Todo mamífero respira. Logo, todo peixe respira.\" É válido, tem uma premissa falsa e conclusão verdadeira.",
   "trap": "D é o único caso proibido.",
   "n": 36
  },
  {
   "sec": "Se… então",
   "nivel": "Fácil",
   "cmd": "Com base nessas premissas, conclui-se corretamente que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Se o sistema está fora do ar, então os empréstimos são anotados à mão.",
    "II. O sistema está fora do ar."
   ],
   "alts": [
    "os empréstimos são anotados à mão.",
    "os empréstimos não são anotados à mão.",
    "o sistema não está fora do ar.",
    "o sistema está fora do ar e os empréstimos não são anotados à mão.",
    "nada se pode concluir sobre os empréstimos."
   ],
   "ans": "A",
   "comment": "Modus ponens: a primeira parte aconteceu, então a segunda acontece.",
   "trap": "",
   "n": 37
  },
  {
   "sec": "Se… então",
   "nivel": "Fácil",
   "cmd": "Com base nessas premissas, conclui-se corretamente que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Se a ata foi assinada, então foi arquivada.",
    "II. A ata não foi arquivada."
   ],
   "alts": [
    "a ata foi assinada.",
    "a ata foi arquivada.",
    "a ata foi assinada e não foi arquivada.",
    "a ata não foi assinada.",
    "nada se pode concluir sobre a assinatura."
   ],
   "ans": "D",
   "comment": "Modus tollens: a segunda parte não aconteceu, então a primeira também não.",
   "trap": "",
   "n": 38
  },
  {
   "sec": "Se… então",
   "nivel": "Fácil",
   "cmd": "Com base nessas premissas, conclui-se corretamente que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. O curso é de manhã ou à tarde.",
    "II. O curso não é de manhã."
   ],
   "alts": [
    "o curso é de manhã.",
    "o curso é de manhã e à tarde.",
    "o curso não é à tarde.",
    "o curso não acontece.",
    "o curso é à tarde."
   ],
   "ans": "E",
   "comment": "\"Ou\" com uma parte negada: a outra parte tem que ser verdadeira.",
   "trap": "",
   "n": 39
  },
  {
   "sec": "Se… então",
   "nivel": "Fácil",
   "cmd": "O argumento \"Se p, então q. Aconteceu p. Logo, q.\" é conhecido como:",
   "stem": [],
   "alts": [
    "modus tollens.",
    "falácia de afirmar a segunda parte.",
    "\"ou\" com uma parte negada.",
    "modus ponens.",
    "falácia de negar a primeira parte."
   ],
   "ans": "D",
   "comment": "Modus ponens: afirma a primeira parte e conclui a segunda.",
   "trap": "Modus tollens nega a segunda parte.",
   "n": 40
  },
  {
   "sec": "Se… então",
   "nivel": "Fácil",
   "cmd": "Assinale a alternativa que apresenta um argumento válido:",
   "stem": [],
   "alts": [
    "Se Ana estuda, passa. Ana passou. Logo, Ana estudou.",
    "Se Ana estuda, passa. Ana não estudou. Logo, Ana não passou.",
    "Se Ana estuda, passa. Ana estudou. Logo, Ana passou.",
    "Se Ana estuda, passa. Ana passou. Logo, Ana não estudou.",
    "Se Ana estuda, passa. Ana não passou. Logo, Ana estudou."
   ],
   "ans": "C",
   "comment": "C é modus ponens. A afirma a segunda parte; B nega a primeira; D e E não têm sustentação.",
   "trap": "A e B são as duas falácias do \"se… então\".",
   "n": 41
  },
  {
   "sec": "Se… então",
   "nivel": "Fácil",
   "cmd": "Com base nessas premissas, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Se chove, o jogo é adiado.",
    "II. Se o jogo é adiado, a final é no domingo."
   ],
   "alts": [
    "se chove, a final é no domingo.",
    "se a final é no domingo, choveu.",
    "se não chove, a final não é no domingo.",
    "choveu.",
    "o jogo foi adiado."
   ],
   "ans": "A",
   "comment": "Encadeamento: chuva leva ao adiamento, que leva à final no domingo.",
   "trap": "B é a recíproca do encadeamento; C é a inversa.",
   "n": 42
  },
  {
   "sec": "Se… então",
   "nivel": "Médio",
   "cmd": "Com base nessas premissas, conclui-se corretamente que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Se a biblioteca fecha, Lia trabalha em casa.",
    "II. Lia não trabalha em casa.",
    "III. Se Lia não trabalha em casa, ela vai à reunião."
   ],
   "alts": [
    "a biblioteca fecha, e Lia vai à reunião.",
    "Lia trabalha em casa.",
    "a biblioteca não fecha, e Lia não vai à reunião.",
    "a biblioteca fecha, e Lia não vai à reunião.",
    "a biblioteca não fecha, e Lia vai à reunião."
   ],
   "ans": "E",
   "comment": "Por I e II (modus tollens), a biblioteca não fecha. Por III e II (modus ponens), Lia vai à reunião.",
   "trap": "Comece pela premissa simples (II).",
   "n": 43
  },
  {
   "sec": "Se… então",
   "nivel": "Médio",
   "cmd": "Com base nessas premissas, é correto afirmar que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Se Caio estuda na biblioteca, ele chega cedo.",
    "II. Caio chegou cedo."
   ],
   "alts": [
    "Caio estudou na biblioteca.",
    "Caio não estudou na biblioteca.",
    "não se pode concluir se Caio estudou na biblioteca.",
    "Caio não chegou cedo.",
    "Caio estudou na biblioteca e não chegou cedo."
   ],
   "ans": "C",
   "comment": "Afirmar a segunda parte não permite concluir a primeira: Caio pode ter chegado cedo por outro motivo.",
   "trap": "A é a falácia de afirmar a segunda parte.",
   "n": 44
  },
  {
   "sec": "Se… então",
   "nivel": "Médio",
   "cmd": "Com base nessas premissas, é correto afirmar que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Se o evento é gratuito, então lota.",
    "II. O evento não é gratuito."
   ],
   "alts": [
    "o evento não lota.",
    "o evento lota.",
    "não se pode concluir se o evento lota.",
    "o evento é gratuito.",
    "o evento é gratuito e lota."
   ],
   "ans": "C",
   "comment": "Negar a primeira parte não permite concluir nada sobre a segunda: o evento pode lotar por outro motivo.",
   "trap": "A é a falácia de negar a primeira parte.",
   "n": 45
  },
  {
   "sec": "Se… então",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta um argumento INVÁLIDO:",
   "stem": [],
   "alts": [
    "Se a luz acaba, o elevador para. A luz acabou. Logo, o elevador parou.",
    "Se a luz acaba, o elevador para. O elevador não parou. Logo, a luz não acabou.",
    "A luz acaba ou o gerador liga. A luz não acabou. Logo, o gerador ligou.",
    "Se a luz acaba, o elevador para. A luz não acabou. Logo, o elevador não parou.",
    "Se a luz acaba, o elevador para. Se o elevador para, o porteiro é chamado. Logo, se a luz acaba, o porteiro é chamado."
   ],
   "ans": "D",
   "comment": "D nega a primeira parte: o elevador pode parar por outro motivo. As outras são modus ponens, modus tollens, \"ou\" com parte negada e encadeamento.",
   "trap": "",
   "n": 46
  },
  {
   "sec": "Se… então",
   "nivel": "Médio",
   "cmd": "Logo, é obrigatoriamente verdadeira a proposição:",
   "stem": [
    "Considere verdadeiras as proposições a seguir:",
    "I. Se Bruno é técnico, então Carla é monitora.",
    "II. Se Carla é monitora, então Davi não é bibliotecário."
   ],
   "alts": [
    "Se Davi é bibliotecário, então Bruno não é técnico.",
    "Se Bruno não é técnico, então Davi é bibliotecário.",
    "Se Carla é monitora, então Bruno é técnico.",
    "Se Davi não é bibliotecário, então Bruno é técnico.",
    "Se Bruno é técnico, então Davi é bibliotecário."
   ],
   "ans": "A",
   "comment": "Encadeando: se Bruno é técnico, Davi não é bibliotecário. A contrapositiva disso é A.",
   "trap": "C é a recíproca de I; D é a recíproca do encadeamento.",
   "n": 47
  },
  {
   "sec": "Se… então",
   "nivel": "Médio",
   "cmd": "Com base nessas premissas, conclui-se corretamente que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Se Ana viaja, Bia cuida da loja.",
    "II. Se Bia cuida da loja, Caio não tira férias.",
    "III. Caio tirou férias."
   ],
   "alts": [
    "Ana viaja, e Bia cuida da loja.",
    "Bia cuida da loja, e Caio tirou férias.",
    "Ana viaja, e Bia não cuida da loja.",
    "Ana não viaja, e Bia cuida da loja.",
    "Ana não viaja, e Bia não cuida da loja."
   ],
   "ans": "E",
   "comment": "III com II (modus tollens): Bia não cuida da loja. Isso com I (modus tollens): Ana não viaja.",
   "trap": "Volte a cadeia de trás para a frente.",
   "n": 48
  },
  {
   "sec": "Se… então",
   "nivel": "Médio",
   "cmd": "Com base nessas premissas, conclui-se corretamente que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. O curso é oferecido na sede ou no anexo.",
    "II. Se o curso é no anexo, os alunos precisam de transporte.",
    "III. Os alunos não precisam de transporte."
   ],
   "alts": [
    "o curso é na sede, e os alunos não precisam de transporte.",
    "o curso é no anexo.",
    "o curso é no anexo, e os alunos precisam de transporte.",
    "o curso não é na sede.",
    "o curso é na sede e no anexo."
   ],
   "ans": "A",
   "comment": "III e II (modus tollens): o curso não é no anexo. Com I, é na sede.",
   "trap": "",
   "n": 49
  },
  {
   "sec": "Se… então",
   "nivel": "Difícil",
   "cmd": "Com base nessas premissas, conclui-se corretamente que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Se o prazo é prorrogado, mais candidatos se inscrevem.",
    "II. Se mais candidatos se inscrevem, a prova é aplicada em dois turnos.",
    "III. Se a prova é aplicada em dois turnos, o resultado atrasa.",
    "IV. O resultado não atrasou."
   ],
   "alts": [
    "o prazo foi prorrogado.",
    "a prova foi aplicada em dois turnos.",
    "mais candidatos se inscreveram.",
    "o prazo não foi prorrogado, e a prova não foi aplicada em dois turnos.",
    "o prazo foi prorrogado, mas a prova não foi aplicada em dois turnos."
   ],
   "ans": "D",
   "comment": "De trás para a frente, por modus tollens: o resultado não atrasou → não houve dois turnos → não houve mais inscritos → o prazo não foi prorrogado.",
   "trap": "",
   "n": 50
  },
  {
   "sec": "Se… então",
   "nivel": "Difícil",
   "cmd": "Com base nessas premissas, conclui-se corretamente que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Se Ana é aprovada, Beto é nomeado.",
    "II. Se Beto não é nomeado, Clara assume o cargo.",
    "III. Clara não assumiu o cargo."
   ],
   "alts": [
    "Ana foi aprovada.",
    "Beto foi nomeado.",
    "Ana não foi aprovada.",
    "Beto não foi nomeado.",
    "Ana foi aprovada, e Clara assumiu o cargo."
   ],
   "ans": "B",
   "comment": "III com II (modus tollens): não é verdade que Beto não foi nomeado, ou seja, Beto foi nomeado. Sobre Ana, nada se conclui: afirmar a segunda parte de I não prova a primeira.",
   "trap": "A é a falácia de afirmar a segunda parte.",
   "n": 51
  },
  {
   "sec": "Se… então",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que NÃO decorre necessariamente dessas premissas:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Se Rita é sócia, tem desconto.",
    "II. Se Rita tem desconto, paga menos."
   ],
   "alts": [
    "Se Rita é sócia, paga menos.",
    "Se Rita não paga menos, não tem desconto.",
    "Se Rita não paga menos, não é sócia.",
    "Se Rita paga menos, é sócia.",
    "Se Rita não tem desconto, não é sócia."
   ],
   "ans": "D",
   "comment": "A é o encadeamento; B, C e E são contrapositivas. D é a recíproca do encadeamento: Rita pode pagar menos por outro motivo.",
   "trap": "",
   "n": 52
  },
  {
   "sec": "Se… então",
   "nivel": "Difícil",
   "cmd": "Decorre necessariamente das premissas o que se afirma em:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "P1. Se o arquivo é público, então pode ser consultado.",
    "P2. O arquivo não pode ser consultado.",
    "Analise os itens a seguir:",
    "I. O arquivo não é público.",
    "II. O arquivo é público ou não pode ser consultado.",
    "III. O arquivo é público."
   ],
   "alts": [
    "Apenas I.",
    "Apenas III.",
    "Apenas I e II.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "I vem de modus tollens. II é um \"ou\" com uma parte verdadeira (P2), então é verdadeiro. III contraria I.",
   "trap": "Um \"ou\" é verdadeiro quando uma das partes é verdadeira.",
   "n": 53
  },
  {
   "sec": "Se… então",
   "nivel": "Difícil",
   "cmd": "Com base nessas premissas, conclui-se corretamente que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Se a sala 1 está ocupada, a reunião é na sala 2.",
    "II. Se a reunião é na sala 2, o projetor é levado para lá.",
    "III. A sala 1 está ocupada ou a reunião é adiada.",
    "IV. A reunião não é adiada."
   ],
   "alts": [
    "a sala 1 não está ocupada.",
    "a reunião é na sala 2, e o projetor não é levado para lá.",
    "a sala 1 está ocupada, e o projetor é levado para a sala 2.",
    "a reunião é adiada.",
    "o projetor não é levado para a sala 2."
   ],
   "ans": "C",
   "comment": "IV com III: a sala 1 está ocupada. Por I, a reunião é na sala 2; por II, o projetor é levado.",
   "trap": "Comece pela premissa simples (IV).",
   "n": 54
  },
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "Com base nessas premissas, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Todo voluntário recebe certificado.",
    "II. Toda pessoa que recebe certificado assina a lista."
   ],
   "alts": [
    "todo voluntário assina a lista.",
    "toda pessoa que assina a lista é voluntária.",
    "toda pessoa que recebe certificado é voluntária.",
    "nenhum voluntário assina a lista.",
    "algum voluntário não assina a lista."
   ],
   "ans": "A",
   "comment": "Voluntários estão dentro de quem recebe certificado, que está dentro de quem assina a lista.",
   "trap": "B e C invertem o \"todo\".",
   "n": 55
  },
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "A partir dessas proposições, é correto afirmar que:",
   "stem": [
    "Considere verdadeiras as proposições a seguir:",
    "I. Nenhum livro raro é emprestado.",
    "II. O Atlas de 1890 é um livro raro."
   ],
   "alts": [
    "o Atlas de 1890 é emprestado.",
    "o Atlas de 1890 pode ser emprestado.",
    "todo livro emprestado é raro.",
    "algum livro raro é emprestado.",
    "o Atlas de 1890 não é emprestado."
   ],
   "ans": "E",
   "comment": "O Atlas está no grupo dos raros, que não tem nenhum livro emprestado.",
   "trap": "",
   "n": 56
  },
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "A partir dessas proposições, é correto afirmar que:",
   "stem": [
    "Considere verdadeiras as proposições a seguir:",
    "I. Todo estagiário usa crachá.",
    "II. Leo não usa crachá."
   ],
   "alts": [
    "Leo não é estagiário.",
    "Leo é estagiário.",
    "Leo pode ser estagiário.",
    "toda pessoa que usa crachá é estagiária.",
    "nenhum estagiário usa crachá."
   ],
   "ans": "A",
   "comment": "Quem está fora do grupo dos que usam crachá está fora do grupo dos estagiários.",
   "trap": "",
   "n": 57
  },
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "A partir dessas proposições, é correto afirmar que:",
   "stem": [
    "Considere verdadeiras as proposições a seguir:",
    "I. Todo servidor da biblioteca é concursado.",
    "II. Rosa é concursada."
   ],
   "alts": [
    "Rosa é servidora da biblioteca.",
    "Rosa não é servidora da biblioteca.",
    "Rosa pode ou não ser servidora da biblioteca.",
    "todo concursado é servidor da biblioteca.",
    "nenhum concursado é servidor da biblioteca."
   ],
   "ans": "C",
   "comment": "Rosa está no grupo dos concursados, que tem servidores da biblioteca e outras pessoas: fica em aberto.",
   "trap": "A é a falácia de afirmar a segunda parte com \"todo\".",
   "n": 58
  },
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "Ao usar diagramas para decidir se um argumento com \"todo\", \"nenhum\" e \"algum\" é válido, a conclusão deve:",
   "stem": [],
   "alts": [
    "aparecer em pelo menos um desenho possível das premissas.",
    "aparecer em todos os desenhos possíveis das premissas.",
    "ser verdadeira no mundo real.",
    "repetir uma das premissas.",
    "usar o quantificador \"todo\"."
   ],
   "ans": "B",
   "comment": "Só é conclusão o que aparece em todos os desenhos. Se aparece em só alguns, é \"pode ser\".",
   "trap": "A descreve o que \"pode ser\", não o que decorre.",
   "n": 59
  },
  {
   "sec": "Quantificadores",
   "nivel": "Fácil",
   "cmd": "Com base nessas premissas, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Todo romance da estante é nacional.",
    "II. Todo livro nacional tem etiqueta verde."
   ],
   "alts": [
    "todo livro nacional é romance da estante.",
    "algum romance da estante não tem etiqueta verde.",
    "todo livro com etiqueta verde é nacional.",
    "todo romance da estante tem etiqueta verde.",
    "nenhum livro nacional tem etiqueta verde."
   ],
   "ans": "D",
   "comment": "Romances da estante ficam dentro dos nacionais, que ficam dentro dos de etiqueta verde.",
   "trap": "",
   "n": 60
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Com base nessas premissas, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Nenhum aluno do curso noturno trabalha de manhã.",
    "II. Algum bolsista é aluno do curso noturno."
   ],
   "alts": [
    "nenhum bolsista trabalha de manhã.",
    "algum bolsista não trabalha de manhã.",
    "todo bolsista é aluno do curso noturno.",
    "algum aluno do curso noturno trabalha de manhã.",
    "toda pessoa que trabalha de manhã é bolsista."
   ],
   "ans": "B",
   "comment": "O bolsista que é aluno do noturno (II) não trabalha de manhã (I). Sobre os outros bolsistas, nada se sabe.",
   "trap": "A generaliza demais.",
   "n": 61
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Com base nessas premissas, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Algum leitor é estudante.",
    "II. Algum estudante é servidor."
   ],
   "alts": [
    "algum leitor é servidor.",
    "todo leitor é estudante.",
    "algum estudante é leitor.",
    "nenhum leitor é servidor.",
    "todo servidor é estudante."
   ],
   "ans": "C",
   "comment": "\"Algum leitor é estudante\" é o mesmo que \"algum estudante é leitor\". A é a forma inválida com dois \"algum\".",
   "trap": "Dois \"algum\" não se encadeiam.",
   "n": 62
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa que apresenta um argumento INVÁLIDO:",
   "stem": [],
   "alts": [
    "Todo médico é graduado. Todo graduado tem diploma. Logo, todo médico tem diploma.",
    "Nenhum peixe é mamífero. Algum animal do aquário é peixe. Logo, algum animal do aquário não é mamífero.",
    "Todo diretor é servidor. Todo servidor é concursado. Logo, todo diretor é concursado.",
    "Algum livro é raro. Todo livro raro fica no cofre. Logo, algum livro fica no cofre.",
    "Todo cantor é artista. Todo pintor é artista. Logo, todo pintor é cantor."
   ],
   "ans": "E",
   "comment": "E tem a forma \"Todo A é B; todo C é B; logo, todo C é A\", que é inválida. As outras são válidas.",
   "trap": "",
   "n": 63
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "A partir dessas proposições, é correto afirmar que:",
   "stem": [
    "Considere verdadeiras as proposições a seguir:",
    "I. Todo participante do clube de leitura lê romances.",
    "II. Davi não lê romances.",
    "III. Eva lê romances."
   ],
   "alts": [
    "Davi participa do clube, e Eva não participa.",
    "Davi não participa do clube, e Eva pode participar.",
    "Davi pode participar do clube, e Eva participa.",
    "Davi e Eva participam do clube.",
    "Davi não participa do clube, e Eva também não participa."
   ],
   "ans": "B",
   "comment": "Davi está fora de quem lê romances, então está fora do clube. Eva lê romances: pode ou não participar.",
   "trap": "E afirma com certeza algo que fica em aberto.",
   "n": 64
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Com base nessas premissas, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Nenhum documento sigiloso é publicado no site.",
    "II. Todo relatório anual é publicado no site."
   ],
   "alts": [
    "algum relatório anual é sigiloso.",
    "algum documento sigiloso é publicado.",
    "todo documento publicado é relatório anual.",
    "todo documento sigiloso é relatório anual.",
    "nenhum relatório anual é sigiloso."
   ],
   "ans": "E",
   "comment": "Relatórios anuais estão dentro dos publicados, e os sigilosos estão fora dos publicados: não há relatório anual sigiloso.",
   "trap": "",
   "n": 65
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Com base nessas premissas, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Todo bibliotecário é organizado.",
    "II. Alguma pessoa organizada toca violão."
   ],
   "alts": [
    "algum bibliotecário toca violão.",
    "alguma pessoa que toca violão é organizada.",
    "toda pessoa organizada é bibliotecária.",
    "nenhum bibliotecário toca violão.",
    "toda pessoa que toca violão é bibliotecária."
   ],
   "ans": "B",
   "comment": "B só reescreve II na ordem inversa. A não decorre: a pessoa organizada que toca violão pode não ser bibliotecária.",
   "trap": "",
   "n": 66
  },
  {
   "sec": "Quantificadores",
   "nivel": "Médio",
   "cmd": "Decorre necessariamente das premissas o que se afirma em:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "P1. Todo atleta da equipe faz exame médico.",
    "P2. Algum atleta da equipe é menor de idade.",
    "Analise os itens a seguir:",
    "I. Algum menor de idade faz exame médico.",
    "II. Todo menor de idade é atleta da equipe.",
    "III. Algum atleta da equipe faz exame médico."
   ],
   "alts": [
    "Apenas I.",
    "Apenas II.",
    "Apenas I e III.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "O atleta menor de idade faz exame (I), e ele mesmo é um atleta que faz exame (III). II inverte P2.",
   "trap": "",
   "n": 67
  },
  {
   "sec": "Quantificadores",
   "nivel": "Difícil",
   "cmd": "A partir dessas proposições, é correto afirmar que:",
   "stem": [
    "Considere verdadeiras as proposições a seguir:",
    "I. Todo sócio do clube é maior de idade.",
    "II. Nenhum maior de idade paga meia-entrada.",
    "III. Lia paga meia-entrada."
   ],
   "alts": [
    "Lia é sócia do clube.",
    "Lia é maior de idade, mas não é sócia do clube.",
    "Lia não é maior de idade e não é sócia do clube.",
    "Lia pode ser sócia do clube.",
    "Lia é maior de idade e sócia do clube."
   ],
   "ans": "C",
   "comment": "Quem paga meia-entrada está fora dos maiores de idade (II) e, portanto, fora dos sócios, que estão dentro dos maiores (I).",
   "trap": "D esquece que os sócios estão todos dentro dos maiores de idade.",
   "n": 68
  },
  {
   "sec": "Quantificadores",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que NÃO decorre necessariamente dessas premissas:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Nenhum livro de referência é emprestado.",
    "II. Todo dicionário é livro de referência."
   ],
   "alts": [
    "Nenhum dicionário é emprestado.",
    "Nenhum livro emprestado é dicionário.",
    "Nenhum livro emprestado é de referência.",
    "Todo livro de referência é dicionário.",
    "Todo dicionário não é emprestado."
   ],
   "ans": "D",
   "comment": "D inverte II. As outras são consequências: dicionários estão dentro dos de referência, que estão fora dos emprestados.",
   "trap": "",
   "n": 69
  },
  {
   "sec": "Quantificadores",
   "nivel": "Difícil",
   "cmd": "Com base nessas premissas, é correto concluir que:",
   "stem": [
    "Considere verdadeiras as premissas a seguir:",
    "I. Algum técnico é bibliotecário.",
    "II. Todo bibliotecário fez estágio."
   ],
   "alts": [
    "todo técnico fez estágio.",
    "algum técnico fez estágio.",
    "toda pessoa que fez estágio é técnica.",
    "algum bibliotecário não é técnico.",
    "nenhum técnico fez estágio."
   ],
   "ans": "B",
   "comment": "O técnico que é bibliotecário fez estágio, por II. Sobre os demais técnicos, nada se sabe.",
   "trap": "A generaliza demais.",
   "n": 70
  },
  {
   "sec": "Quantificadores",
   "nivel": "Difícil",
   "cmd": "Decorre necessariamente das premissas o que se afirma em:",
   "stem": [
    "Considere verdadeiras as proposições a seguir:",
    "P1. Todo servidor efetivo tem matrícula.",
    "P2. Nenhum terceirizado tem matrícula.",
    "P3. Ana tem matrícula.",
    "Analise os itens a seguir:",
    "I. Nenhum terceirizado é servidor efetivo.",
    "II. Ana não é terceirizada.",
    "III. Ana é servidora efetiva."
   ],
   "alts": [
    "Apenas I.",
    "Apenas III.",
    "Apenas I e II.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "I: efetivos estão dentro de quem tem matrícula, e terceirizados estão fora. II: Ana tem matrícula, então não é terceirizada. III não decorre: Ana pode ter matrícula sem ser efetiva.",
   "trap": "III é afirmar a segunda parte com \"todo\".",
   "n": 71
  },
  {
   "sec": "Quantificadores",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta um argumento VÁLIDO:",
   "stem": [],
   "alts": [
    "Algum poeta é professor. Algum professor é músico. Logo, algum poeta é músico.",
    "Todo poeta é leitor. Nenhum músico é leitor. Logo, nenhum músico é poeta.",
    "Todo poeta é leitor. Algum músico é leitor. Logo, algum músico é poeta.",
    "Nenhum poeta é músico. Nenhum músico é pintor. Logo, nenhum poeta é pintor.",
    "Todo poeta é leitor. Algum leitor não é músico. Logo, algum poeta não é músico."
   ],
   "ans": "B",
   "comment": "Em B, poetas estão dentro dos leitores e músicos estão fora: nenhum músico é poeta. Nas outras, há desenhos com premissas verdadeiras e conclusão falsa.",
   "trap": "D: dois \"nenhum\" não permitem concluir nada.",
   "n": 72
  },
  {
   "sec": "Analogias",
   "nivel": "Fácil",
   "cmd": "O raciocínio que parte de premissas gerais e chega a uma conclusão necessária sobre um caso particular é chamado de:",
   "stem": [],
   "alts": [
    "indução.",
    "dedução.",
    "analogia.",
    "generalização.",
    "hipótese."
   ],
   "ans": "B",
   "comment": "Dedução: do geral ao caso, com conclusão necessária.",
   "trap": "",
   "n": 73
  },
  {
   "sec": "Analogias",
   "nivel": "Fácil",
   "cmd": "O raciocínio que parte de casos observados para chegar a uma regra geral é chamado de:",
   "stem": [],
   "alts": [
    "dedução.",
    "modus ponens.",
    "indução.",
    "silogismo.",
    "contrapositiva."
   ],
   "ans": "C",
   "comment": "Indução: dos casos ao geral, com conclusão provável.",
   "trap": "",
   "n": 74
  },
  {
   "sec": "Analogias",
   "nivel": "Fácil",
   "cmd": "A palavra que completa corretamente a analogia é:",
   "stem": [
    "Considere a analogia:",
    "\"Professor está para escola assim como médico está para ______.\""
   ],
   "alts": [
    "remédio.",
    "hospital.",
    "paciente.",
    "doença.",
    "jaleco."
   ],
   "ans": "B",
   "comment": "A relação é \"lugar onde trabalha\": o professor trabalha na escola; o médico, no hospital.",
   "trap": "As outras palavras têm a ver com médico, mas não pela mesma relação.",
   "n": 75
  },
  {
   "sec": "Analogias",
   "nivel": "Fácil",
   "cmd": "A palavra que completa corretamente a analogia é:",
   "stem": [
    "Considere a analogia:",
    "\"Degrau está para escada assim como elo está para ______.\""
   ],
   "alts": [
    "corrente.",
    "ferro.",
    "porta.",
    "chave.",
    "cadeado."
   ],
   "ans": "A",
   "comment": "Parte e todo: o degrau é parte da escada; o elo, da corrente.",
   "trap": "",
   "n": 76
  },
  {
   "sec": "Analogias",
   "nivel": "Fácil",
   "cmd": "A palavra que completa corretamente a analogia é:",
   "stem": [
    "Considere a analogia:",
    "\"Quente está para frio assim como alto está para ______.\""
   ],
   "alts": [
    "grande.",
    "baixo.",
    "longe.",
    "forte.",
    "largo."
   ],
   "ans": "B",
   "comment": "A relação é de opostos.",
   "trap": "",
   "n": 77
  },
  {
   "sec": "Analogias",
   "nivel": "Fácil",
   "cmd": "Em um argumento por analogia, a conclusão é:",
   "stem": [],
   "alts": [
    "sempre certa.",
    "provável, pois se apoia em semelhanças entre casos.",
    "sempre falsa.",
    "obtida por modus tollens.",
    "uma tautologia."
   ],
   "ans": "B",
   "comment": "A analogia transfere uma característica de um caso para outro parecido: a conclusão é provável.",
   "trap": "",
   "n": 78
  },
  {
   "sec": "Analogias",
   "nivel": "Médio",
   "cmd": "Esse raciocínio é um exemplo de:",
   "stem": [
    "Considere o raciocínio:",
    "\"Todo servidor efetivo tem matrícula. Ana é servidora efetiva. Logo, Ana tem matrícula.\""
   ],
   "alts": [
    "indução.",
    "analogia.",
    "dedução.",
    "generalização a partir de casos.",
    "falácia de afirmar a segunda parte."
   ],
   "ans": "C",
   "comment": "Parte de uma regra geral e conclui com certeza sobre um caso: dedução.",
   "trap": "",
   "n": 79
  },
  {
   "sec": "Analogias",
   "nivel": "Médio",
   "cmd": "Assinale a informação que mais ENFRAQUECE esse raciocínio:",
   "stem": [
    "Considere o raciocínio:",
    "\"O programa de leitura deu certo na escola Alfa. A escola Beta tem o mesmo número de alunos, a mesma faixa etária e a mesma estrutura. Logo, o programa deve dar certo na escola Beta.\""
   ],
   "alts": [
    "As duas escolas têm bibliotecas do mesmo tamanho.",
    "Na escola Alfa, o programa foi conduzido por professores treinados, e a escola Beta não tem esses professores.",
    "As duas escolas ficam em Porto Alegre.",
    "O programa existe há cinco anos.",
    "Os alunos das duas escolas usam uniforme."
   ],
   "ans": "B",
   "comment": "B mostra uma diferença justamente em um ponto que importa para o sucesso do programa.",
   "trap": "A e C são semelhanças: não enfraquecem.",
   "n": 80
  },
  {
   "sec": "Analogias",
   "nivel": "Médio",
   "cmd": "Assinale a informação que mais FORTALECE esse raciocínio:",
   "stem": [
    "Considere o raciocínio:",
    "\"A campanha de doação de livros foi um sucesso no bairro Centro. Logo, também deve ser um sucesso no bairro Sul.\""
   ],
   "alts": [
    "Os dois bairros têm escolas, público leitor e pontos de coleta parecidos.",
    "O bairro Sul é maior em área.",
    "A campanha no Centro aconteceu em março.",
    "O bairro Centro tem mais prédios antigos.",
    "No bairro Sul, quase ninguém tem livros para doar."
   ],
   "ans": "A",
   "comment": "A aponta semelhanças relevantes para o sucesso de uma doação de livros.",
   "trap": "E enfraquece o raciocínio.",
   "n": 81
  },
  {
   "sec": "Analogias",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa em que o par apresenta a MESMA relação:",
   "stem": [
    "Considere a relação entre as palavras do par \"tesoura – cortar\"."
   ],
   "alts": [
    "régua – medir",
    "papel – caderno",
    "mesa – cadeira",
    "livro – biblioteca",
    "pão – padeiro"
   ],
   "ans": "A",
   "comment": "Instrumento e função: a tesoura serve para cortar; a régua, para medir.",
   "trap": "",
   "n": 82
  },
  {
   "sec": "Analogias",
   "nivel": "Médio",
   "cmd": "Assinale a alternativa em que o par apresenta a MESMA relação:",
   "stem": [
    "Considere a relação entre as palavras do par \"autor – livro\"."
   ],
   "alts": [
    "leitor – livro",
    "escultor – estátua",
    "estante – livro",
    "museu – quadro",
    "tinta – pintura"
   ],
   "ans": "B",
   "comment": "Quem faz e o que faz: o autor cria o livro; o escultor, a estátua.",
   "trap": "Leitor usa o livro, não o cria.",
   "n": 83
  },
  {
   "sec": "Analogias",
   "nivel": "Médio",
   "cmd": "Esse raciocínio é:",
   "stem": [
    "Considere o raciocínio:",
    "\"Nos últimos quatro anos, a procura pela biblioteca aumentou em janeiro. Portanto, no próximo janeiro a procura também deve aumentar.\""
   ],
   "alts": [
    "dedutivo, e a conclusão é certa.",
    "indutivo, e a conclusão é provável.",
    "uma analogia de relação do tipo \"A está para B\".",
    "um modus tollens.",
    "inválido por negar a primeira parte de um condicional."
   ],
   "ans": "B",
   "comment": "Generaliza a partir de casos observados: indução, conclusão provável.",
   "trap": "",
   "n": 84
  },
  {
   "sec": "Analogias",
   "nivel": "Médio",
   "cmd": "Está correto o que se afirma:",
   "stem": [
    "Analise os itens a seguir:",
    "I. Em uma dedução válida, premissas verdadeiras garantem a conclusão.",
    "II. Em uma indução, a conclusão pode ser falsa mesmo com premissas verdadeiras.",
    "III. A analogia sempre leva a uma conclusão certa."
   ],
   "alts": [
    "Apenas I.",
    "Apenas III.",
    "Apenas I e II.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "C",
   "comment": "Só a dedução garante a conclusão. Indução e analogia dão conclusões prováveis.",
   "trap": "",
   "n": 85
  },
  {
   "sec": "Analogias",
   "nivel": "Difícil",
   "cmd": "A palavra que completa corretamente a analogia é:",
   "stem": [
    "Considere a analogia:",
    "\"Livro está para leitor assim como música está para ______.\""
   ],
   "alts": [
    "compositor.",
    "ouvinte.",
    "partitura.",
    "instrumento.",
    "rádio."
   ],
   "ans": "B",
   "comment": "A relação é \"obra e quem a aproveita\": o leitor lê o livro; o ouvinte ouve a música.",
   "trap": "Compositor faz a música; o leitor não faz o livro.",
   "n": 86
  },
  {
   "sec": "Analogias",
   "nivel": "Difícil",
   "cmd": "A palavra que completa corretamente a analogia é:",
   "stem": [
    "Considere a analogia:",
    "\"Lagarta está para borboleta assim como girino está para ______.\""
   ],
   "alts": [
    "sapo.",
    "lagoa.",
    "peixe.",
    "água.",
    "ovo."
   ],
   "ans": "A",
   "comment": "A relação é \"fase jovem e forma adulta\": a lagarta vira borboleta; o girino vira sapo.",
   "trap": "Lagoa é onde o girino vive: outra relação.",
   "n": 87
  },
  {
   "sec": "Analogias",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa em que o par apresenta a MESMA relação, na mesma ordem:",
   "stem": [
    "Considere a relação entre as palavras do par \"arquivo – documento\", nessa ordem."
   ],
   "alts": [
    "garagem – carro",
    "carta – envelope",
    "chave – porta",
    "arquivista – documento",
    "papel – documento"
   ],
   "ans": "A",
   "comment": "O arquivo guarda o documento; a garagem guarda o carro. Em B a ordem está invertida (o envelope guarda a carta).",
   "trap": "Confira a ordem do par.",
   "n": 88
  },
  {
   "sec": "Analogias",
   "nivel": "Difícil",
   "cmd": "Os raciocínios I, II e III são, respectivamente, exemplos de:",
   "stem": [
    "Considere os raciocínios a seguir:",
    "I. Todo número terminado em 0 é divisível por 5. O número 120 termina em 0. Logo, 120 é divisível por 5.",
    "II. Os 50 livros sorteados do acervo estavam catalogados. Logo, todos os livros do acervo estão catalogados.",
    "III. Um método de organização funcionou na biblioteca de uma escola. A biblioteca de outra escola é muito parecida. Logo, o método deve funcionar nela."
   ],
   "alts": [
    "dedução, indução e analogia.",
    "indução, dedução e analogia.",
    "analogia, indução e dedução.",
    "dedução, analogia e indução.",
    "indução, analogia e dedução."
   ],
   "ans": "A",
   "comment": "I vai da regra ao caso (dedução); II vai de alguns casos ao todo (indução); III compara casos parecidos (analogia).",
   "trap": "",
   "n": 89
  },
  {
   "sec": "Analogias",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa correta sobre os tipos de raciocínio:",
   "stem": [],
   "alts": [
    "Uma indução com muitos casos observados torna a conclusão certa.",
    "Uma analogia é mais forte quando os casos se parecem em pontos ligados à conclusão.",
    "Toda dedução tem conclusão verdadeira, mesmo com premissas falsas.",
    "Na analogia, quanto mais diferentes os casos, mais forte é o argumento.",
    "Indução e dedução sempre levam à mesma conclusão."
   ],
   "ans": "B",
   "comment": "A força da analogia está nas semelhanças relevantes. Muitos casos tornam a indução mais provável, mas não certa.",
   "trap": "C: dedução válida com premissa falsa pode ter conclusão falsa.",
   "n": 90
  }
 ]
});
