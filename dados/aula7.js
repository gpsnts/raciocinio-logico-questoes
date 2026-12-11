// Questões da Aula 7 no formato da Fundação La Salle, nos mesmos blocos da apresentação.
// Contagens conferidas por enumeração (listando os casos); o bloco Simulado revisa as Aulas 1 a 7.
window.AULAS = window.AULAS || [];
window.AULAS.push({
 "id": "aula7",
 "titulo": "Aula 7 · Contagem e simulado",
 "formato": "banca",
 "blocos": [
  "Multiplicar e somar",
  "Ordem e restrições",
  "Grupos sem ordem",
  "Casa dos pombos",
  "Simulado"
 ],
 "questoes": [
  {
   "sec": "Multiplicar e somar",
   "nivel": "Fácil",
   "cmd": "O número de conjuntos diferentes que ele pode montar é:",
   "stem": [
    "Um estudante tem 4 pares de tênis e 2 mochilas, todos diferentes. Ele vai montar um conjunto com uma peça de cada tipo."
   ],
   "alts": [
    "8",
    "6",
    "12",
    "4",
    "16"
   ],
   "ans": "A",
   "comment": "São escolhas feitas juntas (\"e\"): 4 × 2 = 8.",
   "trap": "A soma só valeria para escolher uma peça OU outra.",
   "n": 1
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Fácil",
   "cmd": "O número de escolhas possíveis é:",
   "stem": [
    "Uma estante tem 4 romances, 7 livros de poesia e 5 livros de contos, todos diferentes. Uma leitora vai pegar um único livro."
   ],
   "alts": [
    "33",
    "16",
    "11",
    "140",
    "17"
   ],
   "ans": "B",
   "comment": "Um livro só: romance OU poesia OU contos. Soma: 4 + 7 + 5 = 16.",
   "trap": "Uma escolha OU outra soma; não multiplique.",
   "n": 2
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Fácil",
   "cmd": "O número de maneiras de ir da biblioteca até a escola passando pela praça é:",
   "stem": [
    "Da biblioteca até a praça há 2 caminhos diferentes, e da praça até a escola há 2 caminhos diferentes."
   ],
   "alts": [
    "8",
    "6",
    "4",
    "5",
    "3"
   ],
   "ans": "C",
   "comment": "Ir até a praça E depois até a escola: 2 × 2 = 4.",
   "trap": "\"E depois\" multiplica.",
   "n": 3
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Fácil",
   "cmd": "O número de conjuntos diferentes que ele pode montar é:",
   "stem": [
    "Um estudante tem 5 calças, 3 pares de tênis e 5 bonés, todos diferentes. Ele vai montar um conjunto com uma peça de cada tipo."
   ],
   "alts": [
    "15",
    "70",
    "13",
    "150",
    "75"
   ],
   "ans": "E",
   "comment": "São escolhas feitas juntas (\"e\"): 5 × 3 × 5 = 75.",
   "trap": "A soma só valeria para escolher uma peça OU outra.",
   "n": 4
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Fácil",
   "cmd": "O número de senhas diferentes é:",
   "stem": [
    "Uma senha é formada por duas letras (entre as 26 do alfabeto) seguidas de dois algarismos (de 0 a 9). Letras e algarismos podem se repetir."
   ],
   "alts": [
    "6.760",
    "26.000",
    "58.500",
    "67.600",
    "72"
   ],
   "ans": "D",
   "comment": "Tracinhos: 26 × 26 × 10 × 10 = 67.600.",
   "trap": "58.500 proibiria repetir, mas o enunciado permite.",
   "n": 5
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Fácil",
   "cmd": "O número de escolhas possíveis é:",
   "stem": [
    "Uma estante tem 5 romances, 6 livros de poesia e 2 livros de contos, todos diferentes. Uma leitora vai pegar um único livro."
   ],
   "alts": [
    "60",
    "13",
    "32",
    "14",
    "11"
   ],
   "ans": "B",
   "comment": "Um livro só: romance OU poesia OU contos. Soma: 5 + 6 + 2 = 13.",
   "trap": "Uma escolha OU outra soma; não multiplique.",
   "n": 6
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Médio",
   "cmd": "O número de senhas diferentes é:",
   "stem": [
    "Uma senha é formada por duas letras (entre as 26 do alfabeto) seguidas de dois algarismos (de 0 a 9). Letras e algarismos podem se repetir."
   ],
   "alts": [
    "26.000",
    "72",
    "6.760",
    "58.500",
    "67.600"
   ],
   "ans": "E",
   "comment": "Tracinhos: 26 × 26 × 10 × 10 = 67.600.",
   "trap": "58.500 proibiria repetir, mas o enunciado permite.",
   "n": 7
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Médio",
   "cmd": "Está correto o que se afirma:",
   "stem": [
    "Uma lanchonete oferece 7 tipos de sanduíche e 5 tipos de suco.",
    "Analise os itens a seguir:",
    "I. Há 35 maneiras de escolher um sanduíche e um suco.",
    "II. Há 12 maneiras de escolher um único item (um sanduíche ou um suco).",
    "III. Há 70 maneiras de escolher um sanduíche e um suco, se o suco puder ser servido quente ou gelado."
   ],
   "alts": [
    "Apenas II.",
    "Apenas III.",
    "Apenas I e II.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "E",
   "comment": "I: sanduíche E suco = 7 × 5 = 35. II: um item só = 7 + 5 = 12. III: sanduíche, suco e temperatura = 7 × 5 × 2 = 70.",
   "trap": "\"E\" multiplica; \"ou\" soma.",
   "n": 8
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Médio",
   "cmd": "O número de conjuntos diferentes que ele pode montar é:",
   "stem": [
    "Um estudante tem 3 camisetas, 6 pares de tênis, 6 calças e 3 mochilas, todos diferentes. Ele vai montar um conjunto com uma peça de cada tipo."
   ],
   "alts": [
    "18",
    "648",
    "324",
    "321",
    "108"
   ],
   "ans": "C",
   "comment": "São escolhas feitas juntas (\"e\"): 3 × 6 × 6 × 3 = 324.",
   "trap": "A soma só valeria para escolher uma peça OU outra.",
   "n": 9
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Médio",
   "cmd": "O número de maneiras de ir da biblioteca até a escola e voltar, passando pela praça e sem repetir, na volta, nenhum caminho usado na ida, é:",
   "stem": [
    "Da biblioteca até a praça há 2 caminhos diferentes, e da praça até a escola há 2 caminhos diferentes."
   ],
   "alts": [
    "4",
    "8",
    "5",
    "12",
    "16"
   ],
   "ans": "A",
   "comment": "Ida: 2 × 2. Volta sem repetir: 1 × 1. Total: 2 × 2 × 1 × 1 = 4.",
   "trap": "16 deixaria repetir caminhos na volta.",
   "n": 10
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Médio",
   "cmd": "O número de códigos possíveis é:",
   "stem": [
    "Um código tem duas letras diferentes, escolhidas entre A, B, C, D e E, seguidas de um algarismo ímpar (de 0 a 9)."
   ],
   "alts": [
    "101",
    "125",
    "50",
    "100",
    "200"
   ],
   "ans": "D",
   "comment": "Letras diferentes: 5 × 4. Algarismo ímpar: 5 opções (1, 3, 5, 7, 9). Total: 5 × 4 × 5 = 100.",
   "trap": "Duas restrições: letras diferentes e algarismo com paridade definida.",
   "n": 11
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Médio",
   "cmd": "O número de senhas diferentes é:",
   "stem": [
    "Uma senha é formada por quatro algarismos (de 0 a 9). Letras e algarismos podem se repetir."
   ],
   "alts": [
    "5.000",
    "40",
    "1.000",
    "10.000",
    "5.040"
   ],
   "ans": "D",
   "comment": "Tracinhos: 10 × 10 × 10 × 10 = 10.000.",
   "trap": "5.040 proibiria repetir, mas o enunciado permite.",
   "n": 12
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Médio",
   "cmd": "Está correto o que se afirma:",
   "stem": [
    "Uma lanchonete oferece 3 tipos de sanduíche e 3 tipos de suco.",
    "Analise os itens a seguir:",
    "I. Há 9 maneiras de escolher um sanduíche e um suco.",
    "II. Há 9 maneiras de escolher um único item (um sanduíche ou um suco).",
    "III. Há 11 maneiras de escolher um sanduíche e um suco, se o suco puder ser servido quente ou gelado."
   ],
   "alts": [
    "Apenas I.",
    "Apenas II.",
    "Apenas III.",
    "Apenas I e III.",
    "I, II e III."
   ],
   "ans": "A",
   "comment": "I: sanduíche E suco = 3 × 3 = 9. II: um item só = 3 + 3 = 6. III: sanduíche, suco e temperatura = 3 × 3 × 2 = 18.",
   "trap": "\"E\" multiplica; \"ou\" soma.",
   "n": 13
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Difícil",
   "cmd": "O número de maneiras de ir da biblioteca até a escola e voltar, passando pela praça e sem repetir, na volta, nenhum caminho usado na ida, é:",
   "stem": [
    "Da biblioteca até a praça há 4 caminhos diferentes, e da praça até a escola há 3 caminhos diferentes."
   ],
   "alts": [
    "132",
    "144",
    "72",
    "73",
    "24"
   ],
   "ans": "C",
   "comment": "Ida: 4 × 3. Volta sem repetir: 2 × 3. Total: 4 × 3 × 2 × 3 = 72.",
   "trap": "144 deixaria repetir caminhos na volta.",
   "n": 14
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Difícil",
   "cmd": "O número de códigos possíveis é:",
   "stem": [
    "Um código tem duas letras diferentes, escolhidas entre A, B, C e D, seguidas de um algarismo par (de 0 a 9)."
   ],
   "alts": [
    "61",
    "60",
    "30",
    "120",
    "80"
   ],
   "ans": "B",
   "comment": "Letras diferentes: 4 × 3. Algarismo par: 5 opções (0, 2, 4, 6, 8). Total: 4 × 3 × 5 = 60.",
   "trap": "Duas restrições: letras diferentes e algarismo com paridade definida.",
   "n": 15
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Difícil",
   "cmd": "Está correto o que se afirma:",
   "stem": [
    "Uma lanchonete oferece 6 tipos de sanduíche e 5 tipos de suco.",
    "Analise os itens a seguir:",
    "I. Há 11 maneiras de escolher um sanduíche e um suco.",
    "II. Há 11 maneiras de escolher um único item (um sanduíche ou um suco).",
    "III. Há 60 maneiras de escolher um sanduíche e um suco, se o suco puder ser servido quente ou gelado."
   ],
   "alts": [
    "Apenas II.",
    "Apenas III.",
    "Apenas I e II.",
    "Apenas I e III.",
    "Apenas II e III."
   ],
   "ans": "E",
   "comment": "I: sanduíche E suco = 6 × 5 = 30. II: um item só = 6 + 5 = 11. III: sanduíche, suco e temperatura = 6 × 5 × 2 = 60.",
   "trap": "\"E\" multiplica; \"ou\" soma.",
   "n": 16
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Difícil",
   "cmd": "O número de senhas diferentes é:",
   "stem": [
    "Uma senha é formada por quatro algarismos (de 0 a 9). Letras e algarismos podem se repetir."
   ],
   "alts": [
    "5.040",
    "5.000",
    "40",
    "10.000",
    "1.000"
   ],
   "ans": "D",
   "comment": "Tracinhos: 10 × 10 × 10 × 10 = 10.000.",
   "trap": "5.040 proibiria repetir, mas o enunciado permite.",
   "n": 17
  },
  {
   "sec": "Multiplicar e somar",
   "nivel": "Difícil",
   "cmd": "O número de códigos possíveis é:",
   "stem": [
    "Um código tem duas letras diferentes, escolhidas entre A, B, C e D, seguidas de um algarismo par (de 0 a 9)."
   ],
   "alts": [
    "60",
    "120",
    "80",
    "30",
    "61"
   ],
   "ans": "A",
   "comment": "Letras diferentes: 4 × 3. Algarismo par: 5 opções (0, 2, 4, 6, 8). Total: 4 × 3 × 5 = 60.",
   "trap": "Duas restrições: letras diferentes e algarismo com paridade definida.",
   "n": 18
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Fácil",
   "cmd": "O número de maneiras diferentes de organizar essa fila é:",
   "stem": [
    "Ana, Bruno, Carla, Davi e Elisa vão formar uma fila."
   ],
   "alts": [
    "24",
    "120",
    "25",
    "121",
    "3.125"
   ],
   "ans": "B",
   "comment": "Fila de 5: 5! = 5 × 4 × 3 × 2 × 1 = 120.",
   "trap": "Fila: a ordem importa.",
   "n": 19
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Fácil",
   "cmd": "O número total de anagramas dessa palavra é:",
   "stem": [
    "Considere os anagramas da palavra PRAZO, isto é, as palavras (com ou sem sentido) formadas com as mesmas letras."
   ],
   "alts": [
    "24",
    "25",
    "120",
    "119",
    "121"
   ],
   "ans": "C",
   "comment": "5 letras diferentes: 5! = 120.",
   "trap": "Anagrama é uma fila de letras.",
   "n": 20
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Fácil",
   "cmd": "A quantidade desses números que são ímpares é:",
   "stem": [
    "Com os algarismos 1, 3, 5, 6, 8 e 9, sem repeti-los, formam-se números de 3 algarismos."
   ],
   "alts": [
    "80",
    "160",
    "81",
    "120",
    "216"
   ],
   "ans": "A",
   "comment": "Último algarismo ímpar: 4 opções (1, 3, 5, 9). Depois: 5 × 4. Total: 4 × 5 × 4 = 80.",
   "trap": "Preencha primeiro a casa com regra; não repita algarismos.",
   "n": 21
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Fácil",
   "cmd": "O número de filas diferentes que podem ser formadas é:",
   "stem": [
    "Ana, Bruno, Carla, Davi e Elisa vão formar uma fila. Ana deve ser sempre a primeira pessoa da fila."
   ],
   "alts": [
    "25",
    "120",
    "24",
    "48",
    "4"
   ],
   "ans": "C",
   "comment": "Ana fica fixa no 1º lugar. Os outros 4 formam uma fila: 4! = 24.",
   "trap": "Trate a restrição primeiro.",
   "n": 22
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Fácil",
   "cmd": "O número total de anagramas dessa palavra é:",
   "stem": [
    "Considere os anagramas da palavra FICHA, isto é, as palavras (com ou sem sentido) formadas com as mesmas letras."
   ],
   "alts": [
    "24",
    "120",
    "119",
    "121",
    "25"
   ],
   "ans": "B",
   "comment": "5 letras diferentes: 5! = 120.",
   "trap": "Anagrama é uma fila de letras.",
   "n": 23
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Fácil",
   "cmd": "A quantidade desses números que são ímpares é:",
   "stem": [
    "Com os algarismos 1, 2, 3, 4 e 5, sem repeti-los, formam-se números de 3 algarismos."
   ],
   "alts": [
    "125",
    "37",
    "60",
    "36",
    "72"
   ],
   "ans": "D",
   "comment": "Último algarismo ímpar: 3 opções (1, 3, 5). Depois: 4 × 3. Total: 3 × 4 × 3 = 36.",
   "trap": "Preencha primeiro a casa com regra; não repita algarismos.",
   "n": 24
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Médio",
   "cmd": "O número de filas diferentes que podem ser formadas é:",
   "stem": [
    "Ana, Bruno, Carla, Davi, Elisa e Fábio vão formar uma fila. Ana e Bruno devem ficar sempre lado a lado."
   ],
   "alts": [
    "241",
    "720",
    "480",
    "120",
    "240"
   ],
   "ans": "E",
   "comment": "Ana e Bruno formam um bloco: 5 elementos em fila = 5! = 120. Dentro do bloco, 2 ordens: 120 × 2 = 240.",
   "trap": "Trate a restrição primeiro.",
   "n": 25
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Médio",
   "cmd": "A quantidade de anagramas dessa palavra que começam com vogal é:",
   "stem": [
    "Considere os anagramas da palavra MESA, isto é, as palavras (com ou sem sentido) formadas com as mesmas letras."
   ],
   "alts": [
    "6",
    "13",
    "24",
    "11",
    "12"
   ],
   "ans": "E",
   "comment": "A 1ª letra é A ou E (2 opções). As outras 3 letras formam uma fila: 3! = 6. Total: 2 × 6 = 12.",
   "trap": "Preencha primeiro a posição com regra.",
   "n": 26
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Médio",
   "cmd": "A quantidade de números que podem ser formados é:",
   "stem": [
    "Com os algarismos 4, 6, 7 e 8, sem repeti-los, formam-se números de 3 algarismos."
   ],
   "alts": [
    "25",
    "24",
    "48",
    "64",
    "23"
   ],
   "ans": "B",
   "comment": "Sem repetir: 4 × 3 × 2. Total: 24.",
   "trap": "Preencha primeiro a casa com regra; não repita algarismos.",
   "n": 27
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Médio",
   "cmd": "O número total de anagramas dessa palavra é:",
   "stem": [
    "Considere os anagramas da palavra BANANA, isto é, as palavras (com ou sem sentido) formadas com as mesmas letras."
   ],
   "alts": [
    "360",
    "61",
    "60",
    "36",
    "720"
   ],
   "ans": "C",
   "comment": "6! = 720 filas de letras, mas há letras repetidas (A 3 vezes, N 2 vezes): divida por 3! × 2! = 12. Total: 60.",
   "trap": "Letras repetidas: divida pelas trocas que não mudam nada.",
   "n": 28
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Médio",
   "cmd": "O número de filas diferentes que podem ser formadas é:",
   "stem": [
    "Ana, Bruno, Carla e Davi vão formar uma fila. Ana deve ser sempre a primeira pessoa da fila."
   ],
   "alts": [
    "6",
    "3",
    "12",
    "7",
    "24"
   ],
   "ans": "A",
   "comment": "Ana fica fixa no 1º lugar. Os outros 3 formam uma fila: 3! = 6.",
   "trap": "Trate a restrição primeiro.",
   "n": 29
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Médio",
   "cmd": "A quantidade desses números que são ímpares é:",
   "stem": [
    "Com os algarismos 0, 2, 3, 4, 5 e 9, sem repeti-los, formam-se números de 3 algarismos (o primeiro algarismo não pode ser 0)."
   ],
   "alts": [
    "96",
    "100",
    "216",
    "48",
    "120"
   ],
   "ans": "D",
   "comment": "Comece pela casa com regra e depois preencha as outras sem repetir. Contando caso a caso, são 48 números.",
   "trap": "Preencha primeiro a casa com regra; não repita algarismos.",
   "n": 30
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Médio",
   "cmd": "A quantidade de anagramas dessa palavra que começam com consoante é:",
   "stem": [
    "Considere os anagramas da palavra FICHA, isto é, as palavras (com ou sem sentido) formadas com as mesmas letras."
   ],
   "alts": [
    "72",
    "24",
    "120",
    "73",
    "48"
   ],
   "ans": "A",
   "comment": "A 1ª letra é C ou F ou H (3 opções). As outras 4 letras formam uma fila: 4! = 24. Total: 3 × 24 = 72.",
   "trap": "Preencha primeiro a posição com regra.",
   "n": 31
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Difícil",
   "cmd": "O número de filas diferentes que podem ser formadas é:",
   "stem": [
    "Ana, Bruno, Carla, Davi, Elisa e Fábio vão formar uma fila. Ana e Bruno não podem ficar lado a lado."
   ],
   "alts": [
    "600",
    "240",
    "481",
    "480",
    "720"
   ],
   "ans": "D",
   "comment": "Total de filas: 6! = 720. Filas com os dois juntos: 5! × 2 = 240. Separados: 720 − 240 = 480.",
   "trap": "Trate a restrição primeiro.",
   "n": 32
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Difícil",
   "cmd": "O número total de anagramas dessa palavra é:",
   "stem": [
    "Considere os anagramas da palavra ARARA, isto é, as palavras (com ou sem sentido) formadas com as mesmas letras."
   ],
   "alts": [
    "25",
    "120",
    "10",
    "60",
    "11"
   ],
   "ans": "C",
   "comment": "5! = 120 filas de letras, mas há letras repetidas (A 3 vezes, R 2 vezes): divida por 3! × 2! = 12. Total: 10.",
   "trap": "Letras repetidas: divida pelas trocas que não mudam nada.",
   "n": 33
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Difícil",
   "cmd": "A quantidade desses números que são pares é:",
   "stem": [
    "Com os algarismos 1, 2, 3, 5 e 9, sem repeti-los, formam-se números de 3 algarismos."
   ],
   "alts": [
    "60",
    "24",
    "125",
    "13",
    "12"
   ],
   "ans": "E",
   "comment": "Último algarismo par: 1 opções (2). Depois: 4 × 3. Total: 1 × 4 × 3 = 12.",
   "trap": "Preencha primeiro a casa com regra; não repita algarismos.",
   "n": 34
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Difícil",
   "cmd": "O número de filas diferentes que podem ser formadas é:",
   "stem": [
    "Ana, Bruno, Carla, Davi, Elisa, Fábio e Gabi vão formar uma fila. Ana e Bruno devem ficar sempre lado a lado."
   ],
   "alts": [
    "3.600",
    "1.440",
    "1.441",
    "5.040",
    "720"
   ],
   "ans": "B",
   "comment": "Ana e Bruno formam um bloco: 6 elementos em fila = 6! = 720. Dentro do bloco, 2 ordens: 720 × 2 = 1.440.",
   "trap": "Trate a restrição primeiro.",
   "n": 35
  },
  {
   "sec": "Ordem e restrições",
   "nivel": "Difícil",
   "cmd": "A quantidade de números que podem ser formados é:",
   "stem": [
    "Com os algarismos 1, 3, 5 e 6, sem repeti-los, formam-se números de 3 algarismos."
   ],
   "alts": [
    "64",
    "23",
    "48",
    "24",
    "25"
   ],
   "ans": "D",
   "comment": "Sem repetir: 4 × 3 × 2. Total: 24.",
   "trap": "Preencha primeiro a casa com regra; não repita algarismos.",
   "n": 36
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Fácil",
   "cmd": "O número de comissões diferentes que podem ser formadas é:",
   "stem": [
    "Entre 6 servidores, serão escolhidos 2 para formar uma comissão, sem cargos diferentes entre eles."
   ],
   "alts": [
    "30",
    "21",
    "15",
    "36",
    "12"
   ],
   "ans": "C",
   "comment": "Como fila seriam 6 × 5 = 30. Cada grupo aparece em 2 ordens: 30 ÷ 2 = 15.",
   "trap": "30 trata a comissão como se a ordem importasse.",
   "n": 37
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Fácil",
   "cmd": "O número total de apertos de mão foi:",
   "stem": [
    "Em uma reunião com 12 pessoas, cada pessoa cumprimentou todas as outras com um aperto de mão, uma única vez."
   ],
   "alts": [
    "66",
    "55",
    "144",
    "132",
    "78"
   ],
   "ans": "A",
   "comment": "Cada par conta uma vez: (12 × 11) ÷ 2 = 66.",
   "trap": "132 conta cada par duas vezes.",
   "n": 38
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Fácil",
   "cmd": "O número de maneiras de fazer essa escolha é:",
   "stem": [
    "Entre 9 associados de uma biblioteca comunitária, serão escolhidos um presidente e um vice-presidente (pessoas diferentes)."
   ],
   "alts": [
    "18",
    "72",
    "81",
    "73",
    "36"
   ],
   "ans": "B",
   "comment": "Os cargos são diferentes, então a ordem importa: 9 × 8 = 72.",
   "trap": "36 dividiria por 2, mas presidente e vice não são a mesma coisa.",
   "n": 39
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Fácil",
   "cmd": "O número de comissões diferentes que podem ser formadas é:",
   "stem": [
    "Entre 7 servidores, serão escolhidos 2 para formar uma comissão, sem cargos diferentes entre eles."
   ],
   "alts": [
    "42",
    "28",
    "49",
    "14",
    "21"
   ],
   "ans": "E",
   "comment": "Como fila seriam 7 × 6 = 42. Cada grupo aparece em 2 ordens: 42 ÷ 2 = 21.",
   "trap": "42 trata a comissão como se a ordem importasse.",
   "n": 40
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Fácil",
   "cmd": "O número total de partidas do torneio é:",
   "stem": [
    "Em um torneio de xadrez com 15 participantes, cada participante joga uma única partida contra cada um dos outros."
   ],
   "alts": [
    "120",
    "105",
    "210",
    "91",
    "225"
   ],
   "ans": "B",
   "comment": "Cada par conta uma vez: (15 × 14) ÷ 2 = 105.",
   "trap": "210 conta cada par duas vezes.",
   "n": 41
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Fácil",
   "cmd": "O número de maneiras de fazer essa escolha é:",
   "stem": [
    "Entre 7 associados de uma biblioteca comunitária, serão escolhidos um presidente e um vice-presidente (pessoas diferentes)."
   ],
   "alts": [
    "49",
    "43",
    "14",
    "21",
    "42"
   ],
   "ans": "E",
   "comment": "Os cargos são diferentes, então a ordem importa: 7 × 6 = 42.",
   "trap": "21 dividiria por 2, mas presidente e vice não são a mesma coisa.",
   "n": 42
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Médio",
   "cmd": "O número de comissões diferentes que podem ser formadas é:",
   "stem": [
    "Entre 6 servidores, serão escolhidos 3 para formar uma comissão, sem cargos diferentes entre eles."
   ],
   "alts": [
    "20",
    "26",
    "120",
    "216",
    "18"
   ],
   "ans": "A",
   "comment": "Como fila seriam 6 × 5 × 4 = 120. Cada grupo aparece em 6 ordens: 120 ÷ 6 = 20.",
   "trap": "120 trata a comissão como se a ordem importasse.",
   "n": 43
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Médio",
   "cmd": "O número de escolhas possíveis é:",
   "stem": [
    "Uma bibliotecária vai escolher 3 livros diferentes, entre 7, para uma exposição. A ordem dos livros não importa."
   ],
   "alts": [
    "343",
    "70",
    "35",
    "21",
    "210"
   ],
   "ans": "C",
   "comment": "Como fila: 7 × 6 × 5 = 210. Cada grupo de 3 aparece em 6 ordens: 210 ÷ 6 = 35.",
   "trap": "210 conta as ordens.",
   "n": 44
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Médio",
   "cmd": "O número de comissões diferentes que podem ser formadas é:",
   "stem": [
    "Entre 8 servidores, entre eles Ana, será formada uma comissão de 3 pessoas. Ana deve fazer parte da comissão."
   ],
   "alts": [
    "7",
    "35",
    "42",
    "21",
    "56"
   ],
   "ans": "D",
   "comment": "Ana já está garantida. Falta escolher 2 entre os outros 7: (7 × 6) ÷ 2 = 21.",
   "trap": "Fixe quem é obrigatório e conte só o que falta escolher.",
   "n": 45
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Médio",
   "cmd": "O número total de apertos de mão foi:",
   "stem": [
    "Em uma reunião com 10 pessoas, cada pessoa cumprimentou todas as outras com um aperto de mão, uma única vez."
   ],
   "alts": [
    "55",
    "100",
    "90",
    "36",
    "45"
   ],
   "ans": "E",
   "comment": "Cada par conta uma vez: (10 × 9) ÷ 2 = 45.",
   "trap": "90 conta cada par duas vezes.",
   "n": 46
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Médio",
   "cmd": "O número de equipes diferentes que podem ser formadas é:",
   "stem": [
    "Um setor tem 6 homens e 4 mulheres. Será formada uma equipe com 2 homens e 1 mulher."
   ],
   "alts": [
    "61",
    "60",
    "19",
    "24",
    "120"
   ],
   "ans": "B",
   "comment": "Dupla de homens: (6 × 5) ÷ 2 = 15. Uma mulher: 4. Escolhas juntas: 15 × 4 = 60.",
   "trap": "Combine as partes com \"e\" (multiplique).",
   "n": 47
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Médio",
   "cmd": "O número de comissões diferentes que podem ser formadas é:",
   "stem": [
    "Entre 6 servidores, serão escolhidos 3 para formar uma comissão, sem cargos diferentes entre eles."
   ],
   "alts": [
    "20",
    "216",
    "120",
    "18",
    "26"
   ],
   "ans": "A",
   "comment": "Como fila seriam 6 × 5 × 4 = 120. Cada grupo aparece em 6 ordens: 120 ÷ 6 = 20.",
   "trap": "120 trata a comissão como se a ordem importasse.",
   "n": 48
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Médio",
   "cmd": "O número de escolhas possíveis é:",
   "stem": [
    "Uma bibliotecária vai escolher 3 livros diferentes, entre 9, para uma exposição. A ordem dos livros não importa."
   ],
   "alts": [
    "504",
    "168",
    "36",
    "84",
    "729"
   ],
   "ans": "D",
   "comment": "Como fila: 9 × 8 × 7 = 504. Cada grupo de 3 aparece em 6 ordens: 504 ÷ 6 = 84.",
   "trap": "504 conta as ordens.",
   "n": 49
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Difícil",
   "cmd": "O número de equipes diferentes que podem ser formadas é:",
   "stem": [
    "Um setor tem 5 homens e 5 mulheres. Será formada uma equipe com 2 homens e 1 mulher."
   ],
   "alts": [
    "15",
    "100",
    "50",
    "25",
    "120"
   ],
   "ans": "C",
   "comment": "Dupla de homens: (5 × 4) ÷ 2 = 10. Uma mulher: 5. Escolhas juntas: 10 × 5 = 50.",
   "trap": "Combine as partes com \"e\" (multiplique).",
   "n": 50
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Difícil",
   "cmd": "O número de comissões diferentes que podem ser formadas é:",
   "stem": [
    "Entre 7 servidores, entre eles Ana, será formada uma comissão de 3 pessoas. Ana deve fazer parte da comissão."
   ],
   "alts": [
    "30",
    "35",
    "6",
    "15",
    "20"
   ],
   "ans": "D",
   "comment": "Ana já está garantida. Falta escolher 2 entre os outros 6: (6 × 5) ÷ 2 = 15.",
   "trap": "Fixe quem é obrigatório e conte só o que falta escolher.",
   "n": 51
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Difícil",
   "cmd": "O número de equipes diferentes que podem ser formadas é:",
   "stem": [
    "Um setor tem 5 homens e 4 mulheres. Será formada uma equipe com 2 homens e 1 mulher."
   ],
   "alts": [
    "20",
    "40",
    "84",
    "80",
    "14"
   ],
   "ans": "B",
   "comment": "Dupla de homens: (5 × 4) ÷ 2 = 10. Uma mulher: 4. Escolhas juntas: 10 × 4 = 40.",
   "trap": "Combine as partes com \"e\" (multiplique).",
   "n": 52
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Difícil",
   "cmd": "O número de escolhas possíveis é:",
   "stem": [
    "Uma bibliotecária vai escolher 3 livros diferentes, entre 9, para uma exposição. A ordem dos livros não importa."
   ],
   "alts": [
    "84",
    "168",
    "729",
    "504",
    "36"
   ],
   "ans": "A",
   "comment": "Como fila: 9 × 8 × 7 = 504. Cada grupo de 3 aparece em 6 ordens: 504 ÷ 6 = 84.",
   "trap": "504 conta as ordens.",
   "n": 53
  },
  {
   "sec": "Grupos sem ordem",
   "nivel": "Difícil",
   "cmd": "O número de comissões diferentes que podem ser formadas é:",
   "stem": [
    "Entre 8 servidores, entre eles Ana, será formada uma comissão de 3 pessoas. Ana deve fazer parte da comissão."
   ],
   "alts": [
    "56",
    "7",
    "42",
    "35",
    "21"
   ],
   "ans": "E",
   "comment": "Ana já está garantida. Falta escolher 2 entre os outros 7: (7 × 6) ÷ 2 = 21.",
   "trap": "Fixe quem é obrigatório e conte só o que falta escolher.",
   "n": 54
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Fácil",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter 2 da mesma cor é:",
   "stem": [
    "Em uma caixa há muitas canetas azuis, pretas, vermelhas, verdes, amarelas e brancas. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "8",
    "2",
    "7",
    "6",
    "12"
   ],
   "ans": "C",
   "comment": "No pior caso, tira 1 de cada uma das 6 cores sem completar 2 iguais: 6. A próxima garante: 6 + 1 = 7.",
   "trap": "2 só funciona com sorte; \"ter certeza\" pede o pior caso.",
   "n": 55
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Fácil",
   "cmd": "O menor número de pessoas que o grupo precisa ter para garantir que pelo menos 2 delas façam aniversário no mesmo dia da semana (no ano atual) é:",
   "stem": [
    "Considere um grupo de pessoas e os 7 dias da semana."
   ],
   "alts": [
    "8",
    "14",
    "15",
    "7",
    "9"
   ],
   "ans": "A",
   "comment": "No pior caso, 1 pessoas em cada dia: 7, sem 2 iguais. A próxima garante: 8.",
   "trap": "Pior caso + 1.",
   "n": 56
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Fácil",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter 2 da mesma cor é:",
   "stem": [
    "Em uma caixa há muitas canetas azuis, pretas, vermelhas, verdes, amarelas e brancas. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "8",
    "7",
    "12",
    "6",
    "2"
   ],
   "ans": "B",
   "comment": "No pior caso, tira 1 de cada uma das 6 cores sem completar 2 iguais: 6. A próxima garante: 6 + 1 = 7.",
   "trap": "2 só funciona com sorte; \"ter certeza\" pede o pior caso.",
   "n": 57
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Fácil",
   "cmd": "O menor número de pessoas que o grupo precisa ter para garantir que pelo menos 2 delas façam aniversário no mesmo dia da semana (no ano atual) é:",
   "stem": [
    "Considere um grupo de pessoas e os 7 dias da semana."
   ],
   "alts": [
    "7",
    "14",
    "9",
    "15",
    "8"
   ],
   "ans": "E",
   "comment": "No pior caso, 1 pessoas em cada dia: 7, sem 2 iguais. A próxima garante: 8.",
   "trap": "Pior caso + 1.",
   "n": 58
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Fácil",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter 3 da mesma cor é:",
   "stem": [
    "Em uma caixa há muitas canetas azuis, pretas, vermelhas, verdes e amarelas. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "10",
    "3",
    "5",
    "11",
    "12"
   ],
   "ans": "D",
   "comment": "No pior caso, tira 2 de cada uma das 5 cores sem completar 3 iguais: 10. A próxima garante: 10 + 1 = 11.",
   "trap": "3 só funciona com sorte; \"ter certeza\" pede o pior caso.",
   "n": 59
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Fácil",
   "cmd": "O menor número de pessoas que o grupo precisa ter para garantir que pelo menos 4 delas façam aniversário no mesmo mês é:",
   "stem": [
    "Considere um grupo de pessoas e os 12 meses do ano."
   ],
   "alts": [
    "48",
    "13",
    "37",
    "36",
    "49"
   ],
   "ans": "C",
   "comment": "No pior caso, 3 pessoas em cada mês: 36, sem 4 iguais. A próxima garante: 37.",
   "trap": "Pior caso + 1.",
   "n": 60
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Médio",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter 3 da mesma cor é:",
   "stem": [
    "Em uma caixa há muitas canetas azuis, pretas e vermelhas. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "6",
    "7",
    "9",
    "8",
    "3"
   ],
   "ans": "B",
   "comment": "No pior caso, tira 2 de cada uma das 3 cores sem completar 3 iguais: 6. A próxima garante: 6 + 1 = 7.",
   "trap": "3 só funciona com sorte; \"ter certeza\" pede o pior caso.",
   "n": 61
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Médio",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter 3 da mesma cor é:",
   "stem": [
    "Em uma caixa há 5 canetas vermelhas, 4 azuis e 3 pretas. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "9",
    "12",
    "7",
    "6",
    "3"
   ],
   "ans": "C",
   "comment": "No pior caso, tira no máximo 2 de cada cor: 2 + 2 + 2 = 6 canetas sem 3 iguais. A próxima garante: 7.",
   "trap": "Imagine o azar máximo antes de somar 1.",
   "n": 62
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Médio",
   "cmd": "O menor número de pessoas que o grupo precisa ter para garantir que pelo menos 4 delas façam aniversário no mesmo mês é:",
   "stem": [
    "Considere um grupo de pessoas e os 12 meses do ano."
   ],
   "alts": [
    "37",
    "13",
    "49",
    "48",
    "36"
   ],
   "ans": "A",
   "comment": "No pior caso, 3 pessoas em cada mês: 36, sem 4 iguais. A próxima garante: 37.",
   "trap": "Pior caso + 1.",
   "n": 63
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Médio",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter pelo menos uma de cada cor é:",
   "stem": [
    "Em uma caixa há 6 canetas verdes, 5 vermelhas e 2 azuis. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "13",
    "11",
    "7",
    "3",
    "12"
   ],
   "ans": "E",
   "comment": "No pior caso, saem primeiro todas as 6 verdes e todas as 5 vermelhas: 11 canetas sem a terceira cor. A próxima garante: 12.",
   "trap": "Imagine o azar máximo antes de somar 1.",
   "n": 64
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Médio",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter 4 da mesma cor é:",
   "stem": [
    "Em uma caixa há muitas canetas azuis, pretas, vermelhas e verdes. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "16",
    "4",
    "12",
    "13",
    "14"
   ],
   "ans": "D",
   "comment": "No pior caso, tira 3 de cada uma das 4 cores sem completar 4 iguais: 12. A próxima garante: 12 + 1 = 13.",
   "trap": "4 só funciona com sorte; \"ter certeza\" pede o pior caso.",
   "n": 65
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Médio",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter 3 da mesma cor é:",
   "stem": [
    "Em uma caixa há 4 canetas vermelhas, 3 verdes e 2 azuis. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "7",
    "6",
    "8",
    "9",
    "3"
   ],
   "ans": "A",
   "comment": "No pior caso, tira no máximo 2 de cada cor: 2 + 2 + 2 = 6 canetas sem 3 iguais. A próxima garante: 7.",
   "trap": "Imagine o azar máximo antes de somar 1.",
   "n": 66
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Médio",
   "cmd": "O menor número de pessoas que o grupo precisa ter para garantir que pelo menos 3 delas façam aniversário no mesmo dia da semana (no ano atual) é:",
   "stem": [
    "Considere um grupo de pessoas e os 7 dias da semana."
   ],
   "alts": [
    "14",
    "15",
    "21",
    "8",
    "22"
   ],
   "ans": "B",
   "comment": "No pior caso, 2 pessoas em cada dia: 14, sem 3 iguais. A próxima garante: 15.",
   "trap": "Pior caso + 1.",
   "n": 67
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Difícil",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter pelo menos uma de cada cor é:",
   "stem": [
    "Em uma caixa há 7 canetas azuis, 6 verdes e 4 pretas. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "17",
    "13",
    "3",
    "8",
    "14"
   ],
   "ans": "E",
   "comment": "No pior caso, saem primeiro todas as 7 azuis e todas as 6 verdes: 13 canetas sem a terceira cor. A próxima garante: 14.",
   "trap": "Imagine o azar máximo antes de somar 1.",
   "n": 68
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Difícil",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter pelo menos duas pretas é:",
   "stem": [
    "Em uma caixa há 5 canetas azuis, 4 vermelhas e 2 pretas. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "3",
    "12",
    "2",
    "11",
    "9"
   ],
   "ans": "D",
   "comment": "No pior caso, saem primeiro todas as 5 azuis e todas as 4 vermelhas. Depois vêm as pretas: 9 + 2 = 11.",
   "trap": "Imagine o azar máximo antes de somar 1.",
   "n": 69
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Difícil",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter pelo menos uma de cada cor é:",
   "stem": [
    "Em uma caixa há 6 canetas azuis, 5 verdes e 4 pretas. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "15",
    "11",
    "12",
    "7",
    "3"
   ],
   "ans": "C",
   "comment": "No pior caso, saem primeiro todas as 6 azuis e todas as 5 verdes: 11 canetas sem a terceira cor. A próxima garante: 12.",
   "trap": "Imagine o azar máximo antes de somar 1.",
   "n": 70
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Difícil",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter pelo menos duas verdes é:",
   "stem": [
    "Em uma caixa há 6 canetas vermelhas, 5 azuis e 2 verdes. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "11",
    "14",
    "13",
    "2",
    "3"
   ],
   "ans": "C",
   "comment": "No pior caso, saem primeiro todas as 6 vermelhas e todas as 5 azuis. Depois vêm as verdes: 11 + 2 = 13.",
   "trap": "Imagine o azar máximo antes de somar 1.",
   "n": 71
  },
  {
   "sec": "Casa dos pombos",
   "nivel": "Difícil",
   "cmd": "O menor número de canetas que ela precisa retirar para ter certeza de obter 3 da mesma cor é:",
   "stem": [
    "Em uma caixa há 7 canetas verdes, 5 azuis e 4 vermelhas. Uma pessoa vai retirar canetas sem olhar."
   ],
   "alts": [
    "7",
    "3",
    "9",
    "16",
    "6"
   ],
   "ans": "A",
   "comment": "No pior caso, tira no máximo 2 de cada cor: 2 + 2 + 2 = 6 canetas sem 3 iguais. A próxima garante: 7.",
   "trap": "Imagine o azar máximo antes de somar 1.",
   "n": 72
  },
  {
   "sec": "Simulado",
   "nivel": "Fácil",
   "cmd": "Essa proposição é corretamente representada por:",
   "stem": [
    "Considere as proposições:",
    "p: \"A sala está aberta.\"",
    "q: \"O monitor chegou.\"",
    "Considere, agora, a proposição: \"A sala está aberta ou o monitor não chegou.\""
   ],
   "alts": [
    "¬p ∨ q",
    "¬(p ∨ q)",
    "p → ¬q",
    "p ∧ ¬q",
    "p ∨ ¬q"
   ],
   "ans": "E",
   "comment": "\"Ou\" é ∨; \"o monitor não chegou\" é ¬q: p ∨ ¬q.",
   "trap": "Aula 1. Confira o conectivo e em qual parte está o \"não\".",
   "n": 73
  },
  {
   "sec": "Simulado",
   "nivel": "Fácil",
   "cmd": "A negação dessa afirmação é:",
   "stem": [
    "Considere a afirmação: \"O livro foi devolvido ou a multa foi paga.\""
   ],
   "alts": [
    "O livro não foi devolvido ou a multa não foi paga.",
    "O livro não foi devolvido e a multa não foi paga.",
    "O livro não foi devolvido e a multa foi paga.",
    "O livro foi devolvido e a multa foi paga.",
    "Se o livro não foi devolvido, então a multa foi paga."
   ],
   "ans": "B",
   "comment": "Negar \"ou\": troca por \"e\" e nega as duas partes: ¬(p ∨ q) ≡ ¬p ∧ ¬q.",
   "trap": "Aula 2. B mantém o \"ou\".",
   "n": 74
  },
  {
   "sec": "Simulado",
   "nivel": "Fácil",
   "cmd": "A negação dessa afirmação é:",
   "stem": [
    "Considere a afirmação: \"Algum servidor faltou à reunião.\""
   ],
   "alts": [
    "Algum servidor não faltou à reunião.",
    "Todos os servidores faltaram à reunião.",
    "Algum servidor compareceu à reunião.",
    "Nenhum servidor faltou à reunião.",
    "Pelo menos um servidor faltou à reunião."
   ],
   "ans": "D",
   "comment": "A negação de \"algum… é\" é \"nenhum… é\".",
   "trap": "Aula 3. B não contradiz a frase: as duas podem ser verdadeiras juntas.",
   "n": 75
  },
  {
   "sec": "Simulado",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Ana, Beto e Caio fazem plantão na segunda, na terça e na quarta-feira, um por dia. Sabe-se que:",
    "• Beto não faz plantão na segunda nem na quarta-feira;",
    "• Caio não faz plantão na segunda-feira."
   ],
   "alts": [
    "Ana faz plantão na quarta-feira.",
    "Beto faz plantão na quarta-feira.",
    "Ana faz plantão na segunda-feira.",
    "Caio faz plantão na terça-feira.",
    "Caio faz plantão na segunda-feira."
   ],
   "ans": "C",
   "comment": "Beto só pode ficar com a terça. Caio não fica com a segunda: quarta. Sobra a segunda para Ana.",
   "trap": "Aula 5. Comece por quem tem só uma opção (Beto).",
   "n": 76
  },
  {
   "sec": "Simulado",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, o 20º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 7, 12, 17, 22, …"
   ],
   "alts": [
    "107",
    "100",
    "95",
    "97",
    "102"
   ],
   "ans": "E",
   "comment": "O passo é +5. Do 1º ao 20º termo há 19 passos: 7 + 19 × 5 = 102.",
   "trap": "Aula 6. 107 conta 20 passos.",
   "n": 77
  },
  {
   "sec": "Simulado",
   "nivel": "Fácil",
   "cmd": "O número de refeições diferentes é:",
   "stem": [
    "Um restaurante oferece 3 entradas e 5 pratos principais diferentes. Uma refeição tem uma entrada e um prato principal."
   ],
   "alts": [
    "15",
    "8",
    "30",
    "35",
    "25"
   ],
   "ans": "A",
   "comment": "\"E\" multiplica: 3 × 5 = 15.",
   "trap": "Aula 7. 8 somaria em vez de multiplicar.",
   "n": 78
  },
  {
   "sec": "Simulado",
   "nivel": "Médio",
   "cmd": "Na tabela-verdade dessa proposição, o número de linhas em que ela é verdadeira é:",
   "stem": [
    "Considere a proposição composta (p ∨ q) → q, em que p e q são proposições simples."
   ],
   "alts": [
    "0",
    "1",
    "2",
    "3",
    "4"
   ],
   "ans": "D",
   "comment": "Só é falsa quando p ∨ q é V e q é F: linha p V, q F. As outras 3 linhas são verdadeiras.",
   "trap": "Aula 1. O condicional só é falso quando vai de V para F.",
   "n": 79
  },
  {
   "sec": "Simulado",
   "nivel": "Médio",
   "cmd": "É logicamente equivalente a essa proposição:",
   "stem": [
    "Considere a proposição: \"Se chove, então a feira é adiada.\""
   ],
   "alts": [
    "Chove e a feira não é adiada.",
    "Não chove ou a feira é adiada.",
    "Chove ou a feira não é adiada.",
    "Se a feira é adiada, então chove.",
    "Se não chove, então a feira não é adiada."
   ],
   "ans": "B",
   "comment": "p → q ≡ ¬p ∨ q: \"não chove ou a feira é adiada\". C é a recíproca e D é a inversa.",
   "trap": "Aula 2. B é a negação, não a equivalente.",
   "n": 80
  },
  {
   "sec": "Simulado",
   "nivel": "Médio",
   "cmd": "O número de leitores desse grupo que leem apenas poesia é:",
   "stem": [
    "Em um grupo de 50 leitores, 30 leem romances, 25 leem poesia e 12 leem os dois gêneros."
   ],
   "alts": [
    "7",
    "18",
    "12",
    "25",
    "13"
   ],
   "ans": "E",
   "comment": "Apenas poesia: 25 − 12 = 13.",
   "trap": "Aula 3. 25 inclui os 12 que leem os dois.",
   "n": 81
  },
  {
   "sec": "Simulado",
   "nivel": "Médio",
   "cmd": "A partir dessas proposições, é correto afirmar que:",
   "stem": [
    "Considere verdadeiras as proposições a seguir:",
    "I. Todo bibliotecário é organizado.",
    "II. Marta não é organizada.",
    "III. Rui é organizado."
   ],
   "alts": [
    "Marta não é bibliotecária, e Rui também não é.",
    "Marta não é bibliotecária, e Rui pode ser bibliotecário.",
    "Marta é bibliotecária, e Rui não é.",
    "Marta e Rui são bibliotecários.",
    "Marta pode ser bibliotecária, e Rui é bibliotecário."
   ],
   "ans": "B",
   "comment": "Marta está fora dos organizados, então está fora dos bibliotecários. Rui está entre os organizados, onde há bibliotecários e não bibliotecários: pode ser.",
   "trap": "Aula 4. E afirma com certeza algo que fica em aberto.",
   "n": 82
  },
  {
   "sec": "Simulado",
   "nivel": "Médio",
   "cmd": "Quem ocupa a 3ª posição da fila?",
   "stem": [
    "Lia, Mel, Nei e Otto estão em uma fila. Sabe-se que:",
    "• Mel é a primeira da fila;",
    "• Nei está imediatamente atrás de Lia;",
    "• Otto não é o último da fila."
   ],
   "alts": [
    "Lia",
    "Mel",
    "Nei",
    "Otto",
    "Não é possível saber."
   ],
   "ans": "A",
   "comment": "Mel é a 1ª. Lia e Nei ficam colados: posições 2 e 3 ou 3 e 4. Se fossem 2 e 3, Otto seria o último, o que é proibido. Então Otto é o 2º, Lia a 3ª e Nei o 4º.",
   "trap": "Aula 5. Teste as duas posições possíveis do par Lia-Nei.",
   "n": 83
  },
  {
   "sec": "Simulado",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, o próximo termo dessa sequência é:",
   "stem": [
    "Considere a sequência: B2, D4, F8, H16, …"
   ],
   "alts": [
    "J24",
    "J18",
    "I32",
    "J32",
    "K32"
   ],
   "ans": "D",
   "comment": "Letras: +2 (B, D, F, H, J). Números: dobram (2, 4, 8, 16, 32). Próximo: J32.",
   "trap": "Aula 6. Resolva a letra e o número separadamente.",
   "n": 84
  },
  {
   "sec": "Simulado",
   "nivel": "Médio",
   "cmd": "O número de arrumações possíveis é:",
   "stem": [
    "Seis livros diferentes, entre eles um dicionário, serão arrumados lado a lado em uma prateleira. O dicionário deve ficar sempre na ponta esquerda."
   ],
   "alts": [
    "5",
    "720",
    "120",
    "600",
    "30"
   ],
   "ans": "C",
   "comment": "O dicionário fica fixo. Os outros 5 livros formam uma fila: 5! = 120.",
   "trap": "Aula 7. 720 ignora a restrição do dicionário.",
   "n": 85
  },
  {
   "sec": "Simulado",
   "nivel": "Difícil",
   "cmd": "Logo, é correto afirmar que:",
   "stem": [
    "Sabe-se que a proposição \"Se Ana estuda, então Bia passa\" é falsa."
   ],
   "alts": [
    "Ana estuda e Bia passa.",
    "Ana não estuda e Bia passa.",
    "Ana não estuda e Bia não passa.",
    "Ana não estuda ou Bia passa.",
    "Ana estuda e Bia não passa."
   ],
   "ans": "E",
   "comment": "Um condicional só é falso quando a primeira parte é V e a segunda é F: Ana estuda (V) e Bia não passa.",
   "trap": "Aula 1. E é equivalente ao condicional, que é falso.",
   "n": 86
  },
  {
   "sec": "Simulado",
   "nivel": "Difícil",
   "cmd": "O número de leitores que não leem nenhum dos três gêneros é:",
   "stem": [
    "Em uma pesquisa com 100 leitores, 50 leem romances, 40 leem poesia e 30 leem contos. Além disso, 15 leem romances e poesia, 10 leem romances e contos, 12 leem poesia e contos, e 5 leem os três gêneros."
   ],
   "alts": [
    "8",
    "22",
    "5",
    "12",
    "17"
   ],
   "ans": "D",
   "comment": "Leem pelo menos um: 50 + 40 + 30 − 15 − 10 − 12 + 5 = 88. Nenhum: 100 − 88 = 12.",
   "trap": "Aula 3. Comece pelo centro (os 5 que leem os três).",
   "n": 87
  },
  {
   "sec": "Simulado",
   "nivel": "Difícil",
   "cmd": "Assinale a alternativa que apresenta um argumento válido:",
   "stem": [],
   "alts": [
    "Se estudo, passo. Não passei. Logo, não estudei.",
    "Se estudo, passo. Logo, se passo, estudo.",
    "Se estudo, passo. Passei. Logo, estudei.",
    "Estudo ou trabalho. Estudo. Logo, não trabalho.",
    "Se estudo, passo. Não estudei. Logo, não passei."
   ],
   "ans": "A",
   "comment": "C é modus tollens. A afirma a segunda parte; B nega a primeira; D esquece que o \"ou\" pode ter as duas partes verdadeiras; E troca pela recíproca.",
   "trap": "Aula 4. A e B são as duas falácias do \"se… então\".",
   "n": 88
  },
  {
   "sec": "Simulado",
   "nivel": "Difícil",
   "cmd": "O termo que ocupa a 9ª posição dessa sequência é:",
   "stem": [
    "Considere a sequência: 5, 9, 17, 33, 65, …, em que cada termo, a partir do segundo, é obtido aplicando a mesma regra ao termo anterior."
   ],
   "alts": [
    "1.026",
    "1.025",
    "513",
    "1.023",
    "2.049"
   ],
   "ans": "B",
   "comment": "Regra: vezes 2, menos 1. 65 → 129 (6º) → 257 (7º) → 513 (8º) → 1.025 (9º).",
   "trap": "Aula 6. 513 é o 8º termo.",
   "n": 89
  },
  {
   "sec": "Simulado",
   "nivel": "Difícil",
   "cmd": "O número de comissões diferentes que podem ser formadas é:",
   "stem": [
    "Entre 8 servidores, entre eles Ana, será formada uma comissão de 3 pessoas. Ana deve fazer parte da comissão."
   ],
   "alts": [
    "42",
    "35",
    "21",
    "56",
    "28"
   ],
   "ans": "C",
   "comment": "Ana já está garantida. Faltam 2 entre os outros 7: (7 × 6) ÷ 2 = 21.",
   "trap": "Aula 7. 56 conta todas as comissões de 3, com ou sem Ana.",
   "n": 90
  }
 ]
});
