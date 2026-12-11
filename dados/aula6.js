// Questões da Aula 6 no formato da Fundação La Salle, nos mesmos blocos da apresentação.
// Cada resposta foi conferida por um verificador que testa todas as regras simples que explicam os termos dados.
window.AULAS = window.AULAS || [];
window.AULAS.push({
 "id": "aula6",
 "titulo": "Aula 6 · Sequências e regularidades",
 "formato": "banca",
 "blocos": [
  "Diferenças e razões",
  "Recorrência",
  "Letras",
  "Figuras e ciclos",
  "Transformações"
 ],
 "questoes": [
  {
   "sec": "Diferenças e razões",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, o próximo termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 117, 110, 103, 96, 89, …"
   ],
   "alts": [
    "83",
    "89",
    "75",
    "81",
    "82"
   ],
   "ans": "E",
   "comment": "A diferença entre termos vizinhos é sempre −7. Próximo: 89 − 7 = 82.",
   "trap": "Confira a diferença em todos os pares de vizinhos.",
   "n": 1
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, o próximo termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 21, 28, 35, 42, 49, …"
   ],
   "alts": [
    "49",
    "63",
    "57",
    "56",
    "55"
   ],
   "ans": "D",
   "comment": "A diferença entre termos vizinhos é sempre +7. Próximo: 49 + 7 = 56.",
   "trap": "Confira a diferença em todos os pares de vizinhos.",
   "n": 2
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, o próximo termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 25, 34, 43, 52, 61, …"
   ],
   "alts": [
    "70",
    "69",
    "71",
    "61",
    "79"
   ],
   "ans": "A",
   "comment": "A diferença entre termos vizinhos é sempre +9. Próximo: 61 + 9 = 70.",
   "trap": "Confira a diferença em todos os pares de vizinhos.",
   "n": 3
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, o 14º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 16, 20, 24, 28, 32, …"
   ],
   "alts": [
    "69",
    "68",
    "72",
    "64",
    "56"
   ],
   "ans": "B",
   "comment": "O passo é +4. Do 1º ao 14º termo há 13 passos: 16 + 13 × 4 = 68.",
   "trap": "72 conta 14 passos em vez de 13.",
   "n": 4
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, o 6º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 2, 4, 8, 16, …"
   ],
   "alts": [
    "128",
    "66",
    "64",
    "32",
    "12"
   ],
   "ans": "C",
   "comment": "Cada termo é o anterior vezes 2. 2, 4, 8, 16, 32, 64: o 6º termo é 64.",
   "trap": "128 é o 7º termo: conte as posições.",
   "n": 5
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, o 24º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 9, 18, 27, 36, 45, …"
   ],
   "alts": [
    "207",
    "217",
    "215",
    "216",
    "225"
   ],
   "ans": "D",
   "comment": "O passo é +9. Do 1º ao 24º termo há 23 passos: 9 + 23 × 9 = 216.",
   "trap": "225 conta 24 passos em vez de 23.",
   "n": 6
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Médio",
   "cmd": "O número 166 ocupa, nessa sequência, a posição:",
   "stem": [
    "Considere a sequência: 6, 11, 16, 21, 26, …"
   ],
   "alts": [
    "34",
    "32",
    "33",
    "35",
    "31"
   ],
   "ans": "C",
   "comment": "O passo é +5. De 6 até 166 são (166 − 6) ÷ 5 = 32 passos. A posição é 32 + 1 = 33.",
   "trap": "32 esquece de contar a posição de partida.",
   "n": 7
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, o 7º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 3, 9, 27, 81, …"
   ],
   "alts": [
    "6.561",
    "2.187",
    "39",
    "2.190",
    "729"
   ],
   "ans": "B",
   "comment": "Cada termo é o anterior vezes 3. 3, 9, 27, 81, 243, 729, 2.187: o 7º termo é 2.187.",
   "trap": "6.561 é o 8º termo: conte as posições.",
   "n": 8
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, os dois próximos termos dessa sequência são, respectivamente:",
   "stem": [
    "Considere a sequência: 13, 16, 20, 25, 31, 38, …"
   ],
   "alts": [
    "46 e 55",
    "45 e 53",
    "46 e 54",
    "46 e 56",
    "47 e 56"
   ],
   "ans": "A",
   "comment": "As diferenças são +3, +4, +5, +6, +7: aumentam de 1 em 1. As próximas são +8 e +9: 46 e 55.",
   "trap": "A diferença também muda de um passo para o outro.",
   "n": 9
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, o 44º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 7, 14, 21, 28, 35, …"
   ],
   "alts": [
    "315",
    "309",
    "301",
    "307",
    "308"
   ],
   "ans": "E",
   "comment": "O passo é +7. Do 1º ao 44º termo há 43 passos: 7 + 43 × 7 = 308.",
   "trap": "315 conta 44 passos em vez de 43.",
   "n": 10
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, os dois próximos termos dessa sequência são, respectivamente:",
   "stem": [
    "Considere a sequência: 10, 12, 16, 22, 30, 40, …"
   ],
   "alts": [
    "52 e 68",
    "52 e 66",
    "50 e 62",
    "54 e 68",
    "52 e 64"
   ],
   "ans": "B",
   "comment": "As diferenças são +2, +4, +6, +8, +10: aumentam de 2 em 2. As próximas são +12 e +14: 52 e 66.",
   "trap": "A diferença também muda de um passo para o outro.",
   "n": 11
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, os valores de N e P são, respectivamente:",
   "stem": [
    "Considere a sequência: 9, 14, 24, 44, 84, N, P, …"
   ],
   "alts": [
    "159 e 319",
    "164 e 328",
    "168 e 336",
    "164 e 324",
    "164 e 244"
   ],
   "ans": "D",
   "comment": "As diferenças são +5, +10, +20, +40: dobram a cada passo. As próximas são +80 e +160: N = 164 e P = 324.",
   "trap": "As diferenças dobram; os termos não.",
   "n": 12
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Médio",
   "cmd": "O número 292 ocupa, nessa sequência, a posição:",
   "stem": [
    "Considere a sequência: 12, 17, 22, 27, 32, …"
   ],
   "alts": [
    "57",
    "59",
    "56",
    "55",
    "58"
   ],
   "ans": "A",
   "comment": "O passo é +5. De 12 até 292 são (292 − 12) ÷ 5 = 56 passos. A posição é 56 + 1 = 57.",
   "trap": "56 esquece de contar a posição de partida.",
   "n": 13
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Difícil",
   "cmd": "Mantido o padrão, os valores de N e P são, respectivamente:",
   "stem": [
    "Considere a sequência: 8, 13, 23, 43, 83, N, P, …"
   ],
   "alts": [
    "163 e 243",
    "163 e 326",
    "163 e 323",
    "166 e 332",
    "158 e 318"
   ],
   "ans": "C",
   "comment": "As diferenças são +5, +10, +20, +40: dobram a cada passo. As próximas são +80 e +160: N = 163 e P = 323.",
   "trap": "As diferenças dobram; os termos não.",
   "n": 14
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Difícil",
   "cmd": "Está correto o que se afirma:",
   "stem": [
    "Considere a sequência: 5, 11, 17, 23, 29, …",
    "Analise os itens a seguir:",
    "I. O 25º termo é 155.",
    "II. O número 444 pertence à sequência.",
    "III. Todos os termos da sequência são ímpares."
   ],
   "alts": [
    "Apenas I.",
    "Apenas III.",
    "Apenas I e II.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "B",
   "comment": "I: 5 + 24 × 6 = 149, então I é falso. II: 444 − 5 não é múltiplo de 6, então II é falso. III: o passo 6 é par, então todos os termos mantêm a paridade do primeiro: III é verdadeiro.",
   "trap": "Um número pertence à sequência se (número − 1º termo) for múltiplo do passo.",
   "n": 15
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Difícil",
   "cmd": "Mantido o padrão, o 9º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 3, 6, 12, 24, …"
   ],
   "alts": [
    "1.536",
    "27",
    "384",
    "771",
    "768"
   ],
   "ans": "E",
   "comment": "Cada termo é o anterior vezes 2. 3, 6, 12, 24, 48, 96, 192, 384, 768: o 9º termo é 768.",
   "trap": "1.536 é o 10º termo: conte as posições.",
   "n": 16
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Difícil",
   "cmd": "Está correto o que se afirma:",
   "stem": [
    "Considere a sequência: 6, 11, 16, 21, 26, …",
    "Analise os itens a seguir:",
    "I. O 21º termo é 106.",
    "II. O número 322 pertence à sequência.",
    "III. Todos os termos da sequência são pares."
   ],
   "alts": [
    "Apenas I.",
    "Apenas II.",
    "Apenas III.",
    "Apenas II e III.",
    "I, II e III."
   ],
   "ans": "A",
   "comment": "I: 6 + 20 × 5 = 106, então I é verdadeiro. II: 322 − 6 não é múltiplo de 5, então II é falso. III: o passo 5 é ímpar, então os termos alternam entre par e ímpar: III é falso.",
   "trap": "Um número pertence à sequência se (número − 1º termo) for múltiplo do passo.",
   "n": 17
  },
  {
   "sec": "Diferenças e razões",
   "nivel": "Difícil",
   "cmd": "Mantido o padrão, os dois próximos termos dessa sequência são, respectivamente:",
   "stem": [
    "Considere a sequência: 8, 10, 14, 20, 28, 38, …"
   ],
   "alts": [
    "48 e 60",
    "52 e 66",
    "50 e 64",
    "50 e 62",
    "50 e 66"
   ],
   "ans": "C",
   "comment": "As diferenças são +2, +4, +6, +8, +10: aumentam de 2 em 2. As próximas são +12 e +14: 50 e 64.",
   "trap": "A diferença também muda de um passo para o outro.",
   "n": 18
  },
  {
   "sec": "Recorrência",
   "nivel": "Fácil",
   "cmd": "O termo que ocupa a 6ª posição dessa sequência é:",
   "stem": [
    "Considere a sequência: 2, 7, 22, 67, 202, …, em que cada termo, a partir do segundo, é obtido aplicando a mesma regra ao termo anterior."
   ],
   "alts": [
    "608",
    "606",
    "202",
    "1.822",
    "607"
   ],
   "ans": "E",
   "comment": "A regra é \"vezes 3, mais 1\" (× 3 + 1). Continuando: 5º = 202, 6º = 607.",
   "trap": "202 é o 5º termo: confira a posição.",
   "n": 19
  },
  {
   "sec": "Recorrência",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, os dois próximos termos dessa sequência são, respectivamente:",
   "stem": [
    "Considere a sequência: 3, 37, 5, 35, 7, 33, …"
   ],
   "alts": [
    "11 e 31",
    "59 e 85",
    "31 e 9",
    "9 e 31",
    "9 e 29"
   ],
   "ans": "D",
   "comment": "Posições ímpares: 3, 5, 7, 9 (+2). Posições pares: 37, 35, 33, 31 (−2). Os próximos ocupam as posições 7 e 8: 9 e 31.",
   "trap": "Veja se o próximo termo ocupa uma posição par ou ímpar.",
   "n": 20
  },
  {
   "sec": "Recorrência",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, o 8º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 4, 7, 11, 18, 29, 47, …"
   ],
   "alts": [
    "124",
    "199",
    "152",
    "123",
    "76"
   ],
   "ans": "D",
   "comment": "Cada termo é a soma dos dois anteriores: 6º = 47, 7º = 76, 8º = 123.",
   "trap": "76 é o 7º termo.",
   "n": 21
  },
  {
   "sec": "Recorrência",
   "nivel": "Fácil",
   "cmd": "O termo que ocupa a 7ª posição dessa sequência é:",
   "stem": [
    "Considere a sequência: 4, 5, 7, 11, 19, …, em que cada termo, a partir do segundo, é obtido aplicando a mesma regra ao termo anterior."
   ],
   "alts": [
    "67",
    "131",
    "68",
    "66",
    "35"
   ],
   "ans": "A",
   "comment": "A regra é \"vezes 2, menos 3\" (× 2 − 3). Continuando: 5º = 19, 6º = 35, 7º = 67.",
   "trap": "35 é o 6º termo: confira a posição.",
   "n": 22
  },
  {
   "sec": "Recorrência",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, os dois próximos termos dessa sequência são, respectivamente:",
   "stem": [
    "Considere a sequência: 4, 60, 6, 55, 8, 50, 10, …"
   ],
   "alts": [
    "-30 e -70",
    "45 e 12",
    "12 e 45",
    "45 e 14",
    "40 e 12"
   ],
   "ans": "B",
   "comment": "Posições ímpares: 4, 6, 8, 10, 12 (+2). Posições pares: 60, 55, 50, 45 (−5). Os próximos ocupam as posições 8 e 9: 45 e 12.",
   "trap": "Veja se o próximo termo ocupa uma posição par ou ímpar.",
   "n": 23
  },
  {
   "sec": "Recorrência",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, o 9º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 2, 6, 8, 14, 22, 36, …"
   ],
   "alts": [
    "153",
    "246",
    "94",
    "188",
    "152"
   ],
   "ans": "E",
   "comment": "Cada termo é a soma dos dois anteriores: 6º = 36, 7º = 58, 8º = 94, 9º = 152.",
   "trap": "94 é o 8º termo.",
   "n": 24
  },
  {
   "sec": "Recorrência",
   "nivel": "Médio",
   "cmd": "O termo que ocupa a 8ª posição dessa sequência é:",
   "stem": [
    "Considere a sequência: 7, 17, 37, 77, 157, …, em que cada termo, a partir do segundo, é obtido aplicando a mesma regra ao termo anterior."
   ],
   "alts": [
    "637",
    "2.557",
    "1.277",
    "1.278",
    "1.276"
   ],
   "ans": "C",
   "comment": "A regra é \"vezes 2, mais 3\" (× 2 + 3). Continuando: 5º = 157, 6º = 317, 7º = 637, 8º = 1.277.",
   "trap": "637 é o 7º termo: confira a posição.",
   "n": 25
  },
  {
   "sec": "Recorrência",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, os dois próximos termos dessa sequência são, respectivamente:",
   "stem": [
    "Considere a sequência: 7, 33, 10, 37, 13, 41, …"
   ],
   "alts": [
    "19 e 45",
    "16 e 45",
    "16 e 49",
    "69 e 97",
    "45 e 16"
   ],
   "ans": "B",
   "comment": "Posições ímpares: 7, 10, 13, 16 (+3). Posições pares: 33, 37, 41, 45 (+4). Os próximos ocupam as posições 7 e 8: 16 e 45.",
   "trap": "Veja se o próximo termo ocupa uma posição par ou ímpar.",
   "n": 26
  },
  {
   "sec": "Recorrência",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, o 11º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 1, 3, 4, 7, 11, 18, …"
   ],
   "alts": [
    "123",
    "322",
    "199",
    "246",
    "200"
   ],
   "ans": "C",
   "comment": "Cada termo é a soma dos dois anteriores: 6º = 18, 7º = 29, 8º = 47, 9º = 76, 10º = 123, 11º = 199.",
   "trap": "123 é o 10º termo.",
   "n": 27
  },
  {
   "sec": "Recorrência",
   "nivel": "Médio",
   "cmd": "O termo que ocupa a 9ª posição dessa sequência é:",
   "stem": [
    "Considere a sequência: 4, 13, 40, 121, 364, …, em que cada termo, a partir do segundo, é obtido aplicando a mesma regra ao termo anterior."
   ],
   "alts": [
    "29.524",
    "88.573",
    "9.841",
    "29.525",
    "29.523"
   ],
   "ans": "A",
   "comment": "A regra é \"vezes 3, mais 1\" (× 3 + 1). Continuando: 5º = 364, 6º = 1.093, 7º = 3.280, 8º = 9.841, 9º = 29.524.",
   "trap": "9.841 é o 8º termo: confira a posição.",
   "n": 28
  },
  {
   "sec": "Recorrência",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, o 30º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 4, 44, 8, 41, 12, 38, …"
   ],
   "alts": [
    "1",
    "3",
    "60",
    "4",
    "2"
   ],
   "ans": "E",
   "comment": "O 30º termo está numa posição par. Nas posições pares a sequência é 44, 41, 38, … (−3). A 30ª posição é o 15º termo dessa parte: 44 − 14 × 3 = 2.",
   "trap": "Separe as posições ímpares e pares antes de calcular.",
   "n": 29
  },
  {
   "sec": "Recorrência",
   "nivel": "Médio",
   "cmd": "O termo que ocupa a 8ª posição dessa sequência é:",
   "stem": [
    "Considere a sequência: 7, 20, 59, 176, 527, …, em que cada termo, a partir do segundo, é obtido aplicando a mesma regra ao termo anterior."
   ],
   "alts": [
    "14.217",
    "4.739",
    "14.215",
    "14.216",
    "42.647"
   ],
   "ans": "D",
   "comment": "A regra é \"vezes 3, menos 1\" (× 3 − 1). Continuando: 5º = 527, 6º = 1.580, 7º = 4.739, 8º = 14.216.",
   "trap": "4.739 é o 7º termo: confira a posição.",
   "n": 30
  },
  {
   "sec": "Recorrência",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, o 12º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 3, 5, 8, 13, 21, 34, …"
   ],
   "alts": [
    "377",
    "611",
    "987",
    "610",
    "754"
   ],
   "ans": "D",
   "comment": "Cada termo é a soma dos dois anteriores: 6º = 34, 7º = 55, 8º = 89, 9º = 144, 10º = 233, 11º = 377, 12º = 610.",
   "trap": "377 é o 11º termo.",
   "n": 31
  },
  {
   "sec": "Recorrência",
   "nivel": "Difícil",
   "cmd": "O termo que ocupa a 10ª posição dessa sequência é:",
   "stem": [
    "Considere a sequência: 4, 5, 7, 11, 19, …, em que cada termo, a partir do segundo, é obtido aplicando a mesma regra ao termo anterior."
   ],
   "alts": [
    "514",
    "259",
    "515",
    "1.027",
    "516"
   ],
   "ans": "C",
   "comment": "A regra é \"vezes 2, menos 3\" (× 2 − 3). Continuando: 5º = 19, 6º = 35, 7º = 67, 8º = 131, 9º = 259, 10º = 515.",
   "trap": "259 é o 9º termo: confira a posição.",
   "n": 32
  },
  {
   "sec": "Recorrência",
   "nivel": "Difícil",
   "cmd": "Mantido o padrão, o 20º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 5, 58, 9, 57, 13, 56, …"
   ],
   "alts": [
    "41",
    "49",
    "51",
    "48",
    "50"
   ],
   "ans": "B",
   "comment": "O 20º termo está numa posição par. Nas posições pares a sequência é 58, 57, 56, … (−1). A 20ª posição é o 10º termo dessa parte: 58 − 9 × 1 = 49.",
   "trap": "Separe as posições ímpares e pares antes de calcular.",
   "n": 33
  },
  {
   "sec": "Recorrência",
   "nivel": "Difícil",
   "cmd": "O termo que ocupa a 11ª posição dessa sequência é:",
   "stem": [
    "Considere a sequência: 7, 11, 19, 35, 67, …, em que cada termo, a partir do segundo, é obtido aplicando a mesma regra ao termo anterior."
   ],
   "alts": [
    "4.098",
    "4.100",
    "8.195",
    "2.051",
    "4.099"
   ],
   "ans": "E",
   "comment": "A regra é \"vezes 2, menos 3\" (× 2 − 3). Continuando: 5º = 67, 6º = 131, 7º = 259, 8º = 515, 9º = 1.027, 10º = 2.051, 11º = 4.099.",
   "trap": "2.051 é o 10º termo: confira a posição.",
   "n": 34
  },
  {
   "sec": "Recorrência",
   "nivel": "Difícil",
   "cmd": "Mantido o padrão, o 30º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 5, 44, 8, 42, 11, 40, …"
   ],
   "alts": [
    "16",
    "47",
    "14",
    "17",
    "15"
   ],
   "ans": "A",
   "comment": "O 30º termo está numa posição par. Nas posições pares a sequência é 44, 42, 40, … (−2). A 30ª posição é o 15º termo dessa parte: 44 − 14 × 2 = 16.",
   "trap": "Separe as posições ímpares e pares antes de calcular.",
   "n": 35
  },
  {
   "sec": "Recorrência",
   "nivel": "Difícil",
   "cmd": "Mantido o padrão, o 14º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: 5, 7, 12, 19, 31, 50, …"
   ],
   "alts": [
    "2.352",
    "3.804",
    "2.351",
    "1.453",
    "2.906"
   ],
   "ans": "C",
   "comment": "Cada termo é a soma dos dois anteriores: 6º = 50, 7º = 81, 8º = 131, 9º = 212, 10º = 343, 11º = 555, 12º = 898, 13º = 1.453, 14º = 2.351.",
   "trap": "1.453 é o 13º termo.",
   "n": 36
  },
  {
   "sec": "Letras",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, a próxima letra da sequência é:",
   "stem": [
    "Considere a sequência de letras: D, F, H, J, L, …, no alfabeto de 26 letras."
   ],
   "alts": [
    "M",
    "L",
    "O",
    "N",
    "P"
   ],
   "ans": "D",
   "comment": "Em números: 4, 6, 8, 10, 12. O salto é +2: 14 = N.",
   "trap": "Use a tabela A = 1 … Z = 26, com K, W e Y.",
   "n": 37
  },
  {
   "sec": "Letras",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, o próximo termo dessa sequência é:",
   "stem": [
    "Considere a sequência: A2, B4, C6, D8, …"
   ],
   "alts": [
    "D8",
    "E10",
    "F12",
    "D10",
    "E8"
   ],
   "ans": "B",
   "comment": "Letras: +1 (A, B, C, D, E). Números: +2 (2, 4, 6, 8, 10). O próximo termo é E10.",
   "trap": "Resolva a letra e o número separadamente.",
   "n": 38
  },
  {
   "sec": "Letras",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, a próxima letra da sequência é:",
   "stem": [
    "Considere a sequência de letras: A, C, E, G, I, …, no alfabeto de 26 letras."
   ],
   "alts": [
    "M",
    "I",
    "L",
    "J",
    "K"
   ],
   "ans": "E",
   "comment": "Em números: 1, 3, 5, 7, 9. O salto é +2: 11 = K.",
   "trap": "Use a tabela A = 1 … Z = 26, com K, W e Y.",
   "n": 39
  },
  {
   "sec": "Letras",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, a próxima letra da sequência é:",
   "stem": [
    "Considere a sequência de letras: Y, U, Q, M, I, …, no alfabeto de 26 letras."
   ],
   "alts": [
    "E",
    "M",
    "D",
    "F",
    "C"
   ],
   "ans": "A",
   "comment": "Em números: 25, 21, 17, 13, 9. A sequência volta 4 posições a cada passo: 5 = E.",
   "trap": "A sequência pode andar para trás no alfabeto.",
   "n": 40
  },
  {
   "sec": "Letras",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, o próximo termo dessa sequência é:",
   "stem": [
    "Considere a sequência: C1, E3, G5, I7, …"
   ],
   "alts": [
    "I9",
    "K7",
    "I7",
    "K9",
    "M11"
   ],
   "ans": "D",
   "comment": "Letras: +2 (C, E, G, I, K). Números: +2 (1, 3, 5, 7, 9). O próximo termo é K9.",
   "trap": "Resolva a letra e o número separadamente.",
   "n": 41
  },
  {
   "sec": "Letras",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, a próxima letra da sequência é:",
   "stem": [
    "Considere a sequência de letras: D, G, J, M, P, …, no alfabeto de 26 letras."
   ],
   "alts": [
    "R",
    "S",
    "Q",
    "U",
    "T"
   ],
   "ans": "B",
   "comment": "Em números: 4, 7, 10, 13, 16. O salto é +3: 19 = S.",
   "trap": "Use a tabela A = 1 … Z = 26, com K, W e Y.",
   "n": 42
  },
  {
   "sec": "Letras",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, a próxima letra da sequência é:",
   "stem": [
    "Considere a sequência de letras: D, F, I, M, R, …, no alfabeto de 26 letras."
   ],
   "alts": [
    "V",
    "W",
    "Z",
    "Y",
    "X"
   ],
   "ans": "E",
   "comment": "Em números: 4, 6, 9, 13, 18. Os saltos são +2, +3, +4, +5; o próximo é +6: 24 = X.",
   "trap": "Os saltos aumentam: não repita o último salto.",
   "n": 43
  },
  {
   "sec": "Letras",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, a próxima letra da sequência é:",
   "stem": [
    "Considere a sequência de letras: S, V, Y, B, E, …, no alfabeto de 26 letras, em que, depois do Z, a contagem volta para o A."
   ],
   "alts": [
    "H",
    "G",
    "I",
    "F",
    "J"
   ],
   "ans": "A",
   "comment": "Em números: 19, 22, 25, 2, 5. O salto é +3: 8 = H. Passou de 26? Subtraia 26.",
   "trap": "Use a tabela A = 1 … Z = 26, com K, W e Y.",
   "n": 44
  },
  {
   "sec": "Letras",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, o 7º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: C2, D6, E10, F14, …"
   ],
   "alts": [
    "H22",
    "J30",
    "I26",
    "H26",
    "I22"
   ],
   "ans": "C",
   "comment": "Letras: +1 (C, D, E, F, G, H, I). Números: +4 (2, 6, 10, 14, 18, 22, 26). O 7º termo é I26.",
   "trap": "Resolva a letra e o número separadamente.",
   "n": 45
  },
  {
   "sec": "Letras",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, a próxima letra da sequência é:",
   "stem": [
    "Considere a sequência de letras: A, B, D, G, K, …, no alfabeto de 26 letras."
   ],
   "alts": [
    "P",
    "R",
    "N",
    "O",
    "Q"
   ],
   "ans": "A",
   "comment": "Em números: 1, 2, 4, 7, 11. Os saltos são +1, +2, +3, +4; o próximo é +5: 16 = P.",
   "trap": "Os saltos aumentam: não repita o último salto.",
   "n": 46
  },
  {
   "sec": "Letras",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, a próxima letra da sequência é:",
   "stem": [
    "Considere a sequência de letras: Z, V, R, N, J, …, no alfabeto de 26 letras."
   ],
   "alts": [
    "G",
    "E",
    "F",
    "D",
    "N"
   ],
   "ans": "C",
   "comment": "Em números: 26, 22, 18, 14, 10. A sequência volta 4 posições a cada passo: 6 = F.",
   "trap": "A sequência pode andar para trás no alfabeto.",
   "n": 47
  },
  {
   "sec": "Letras",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, a próxima letra da sequência é:",
   "stem": [
    "Considere a sequência de letras: U, Z, E, J, O, …, no alfabeto de 26 letras, em que, depois do Z, a contagem volta para o A."
   ],
   "alts": [
    "R",
    "T",
    "V",
    "U",
    "S"
   ],
   "ans": "B",
   "comment": "Em números: 21, 26, 5, 10, 15. O salto é +5: 20 = T. Passou de 26? Subtraia 26.",
   "trap": "Use a tabela A = 1 … Z = 26, com K, W e Y.",
   "n": 48
  },
  {
   "sec": "Letras",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, o 8º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: A1, C4, E7, G10, …"
   ],
   "alts": [
    "M19",
    "M22",
    "O19",
    "O22",
    "Q25"
   ],
   "ans": "D",
   "comment": "Letras: +2 (A, C, E, G, I, K, M, O). Números: +3 (1, 4, 7, 10, 13, 16, 19, 22). O 8º termo é O22.",
   "trap": "Resolva a letra e o número separadamente.",
   "n": 49
  },
  {
   "sec": "Letras",
   "nivel": "Difícil",
   "cmd": "Mantido o padrão, o próximo termo dessa sequência é:",
   "stem": [
    "Considere a sequência: C4, E8, H16, L32, Q64, …, formada por letras do alfabeto de 26 letras e números."
   ],
   "alts": [
    "W256",
    "X128",
    "W96",
    "V128",
    "W128"
   ],
   "ans": "E",
   "comment": "Letras em números: 3, 5, 8, 12, 17 (saltos +2, +3, +4, +5); o próximo salto é +6: 23 = W. Números: dobram (4, 8, 16, 32, 64, 128). Próximo termo: W128.",
   "trap": "Mesmo formato da prova de São Leopoldo (2026).",
   "n": 50
  },
  {
   "sec": "Letras",
   "nivel": "Difícil",
   "cmd": "Mantido o padrão, a próxima letra da sequência é:",
   "stem": [
    "Considere a sequência de letras: B, X, D, W, F, V, H, …, no alfabeto de 26 letras."
   ],
   "alts": [
    "I",
    "V",
    "J",
    "U",
    "T"
   ],
   "ans": "D",
   "comment": "Posições ímpares: B, D, F, H (anda +2). Posições pares: X, W, V, U (volta 1). A próxima ocupa a 8ª posição (par): U.",
   "trap": "Sobe e desce? Olhe de dois em dois.",
   "n": 51
  },
  {
   "sec": "Letras",
   "nivel": "Difícil",
   "cmd": "Mantido o padrão, o 8º termo dessa sequência é:",
   "stem": [
    "Considere a sequência: B5, D10, F15, H20, …"
   ],
   "alts": [
    "P40",
    "N40",
    "P35",
    "N35",
    "R45"
   ],
   "ans": "A",
   "comment": "Letras: +2 (B, D, F, H, J, L, N, P). Números: +5 (5, 10, 15, 20, 25, 30, 35, 40). O 8º termo é P40.",
   "trap": "Resolva a letra e o número separadamente.",
   "n": 52
  },
  {
   "sec": "Letras",
   "nivel": "Difícil",
   "cmd": "Mantido o padrão, o próximo termo dessa sequência é:",
   "stem": [
    "Considere a sequência: B5, C10, E20, H40, L80, …, formada por letras do alfabeto de 26 letras e números."
   ],
   "alts": [
    "R160",
    "P160",
    "Q120",
    "Q320",
    "Q160"
   ],
   "ans": "E",
   "comment": "Letras em números: 2, 3, 5, 8, 12 (saltos +1, +2, +3, +4); o próximo salto é +5: 17 = Q. Números: dobram (5, 10, 20, 40, 80, 160). Próximo termo: Q160.",
   "trap": "Mesmo formato da prova de São Leopoldo (2026).",
   "n": 53
  },
  {
   "sec": "Letras",
   "nivel": "Difícil",
   "cmd": "Mantido o padrão, a próxima letra da sequência é:",
   "stem": [
    "Considere a sequência de letras: C, W, D, V, E, U, F, …, no alfabeto de 26 letras."
   ],
   "alts": [
    "S",
    "T",
    "G",
    "V",
    "U"
   ],
   "ans": "B",
   "comment": "Posições ímpares: C, D, E, F (anda +1). Posições pares: W, V, U, T (volta 1). A próxima ocupa a 8ª posição (par): T.",
   "trap": "Sobe e desce? Olhe de dois em dois.",
   "n": 54
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Fácil",
   "cmd": "A figura que ocupa a 29ª posição dessa sequência é:",
   "stem": [
    "Uma sequência de figuras repete sempre o mesmo grupo: ●, ▲, ★, ●, ▲, ★, …"
   ],
   "alts": [
    "◆ (losango)",
    "■ (quadrado)",
    "▲ (triângulo)",
    "● (círculo)",
    "★ (estrela)"
   ],
   "ans": "C",
   "comment": "O ciclo tem 3 figuras. 29 ÷ 3 = 9, resto 2. Resto 2 = 2ª figura do ciclo: triângulo.",
   "trap": "Resto 0 é a última figura do ciclo.",
   "n": 55
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Fácil",
   "cmd": "O número de palitos da figura 32 é:",
   "stem": [
    "Com palitos, forma-se uma fileira de quadrados lado a lado: a figura 1 tem 1 quadrado (4 palitos), a figura 2 tem 2 quadrados (7 palitos), a figura 3 tem 3 quadrados (10 palitos), e assim por diante."
   ],
   "alts": [
    "96",
    "97",
    "98",
    "128",
    "94"
   ],
   "ans": "B",
   "comment": "Cada quadrado novo acrescenta 3 palitos: 4, 7, 10, … A figura n tem 3 × n + 1 palitos. Figura 32: 97.",
   "trap": "128 conta duas vezes os lados divididos.",
   "n": 56
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, a próxima palavra pode ser:",
   "stem": [
    "Uma bibliotecária escreveu, em ordem, as palavras: DICIONÁRIO, ENCICLOPÉDIA, FOLHETO, GIBI, …"
   ],
   "alts": [
    "HINÁRIO",
    "TESE",
    "LIVRO",
    "IMPRESSO",
    "MAPA"
   ],
   "ans": "A",
   "comment": "As iniciais seguem a ordem alfabética: D, E, F, G. A próxima começa com H: HINÁRIO.",
   "trap": "Compare o que muda de uma palavra para a outra.",
   "n": 57
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Fácil",
   "cmd": "A figura que ocupa a 50ª posição dessa sequência é:",
   "stem": [
    "Uma sequência de figuras repete sempre o mesmo grupo: ●, ■, ▲, ★, ●, ■, ▲, ★, …"
   ],
   "alts": [
    "● (círculo)",
    "◆ (losango)",
    "■ (quadrado)",
    "★ (estrela)",
    "▲ (triângulo)"
   ],
   "ans": "C",
   "comment": "O ciclo tem 4 figuras. 50 ÷ 4 = 12, resto 2. Resto 2 = 2ª figura do ciclo: quadrado.",
   "trap": "Resto 0 é a última figura do ciclo.",
   "n": 58
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Fácil",
   "cmd": "Mantido o padrão, a próxima palavra pode ser:",
   "stem": [
    "Considere a sequência de palavras: MESA, PRAZO, ESCOLA, PROJETO, …"
   ],
   "alts": [
    "CÉU",
    "SOL",
    "ESTANTE",
    "CATÁLOGO",
    "CADERNO"
   ],
   "ans": "D",
   "comment": "O número de letras aumenta de 1 em 1: 4, 5, 6, 7. A próxima palavra tem 8 letras: CATÁLOGO.",
   "trap": "Conte as letras de cada palavra.",
   "n": 59
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Fácil",
   "cmd": "O número de palitos da figura 23 é:",
   "stem": [
    "Com palitos, forma-se uma fileira de quadrados lado a lado: a figura 1 tem 1 quadrado (4 palitos), a figura 2 tem 2 quadrados (7 palitos), a figura 3 tem 3 quadrados (10 palitos), e assim por diante."
   ],
   "alts": [
    "69",
    "71",
    "92",
    "67",
    "70"
   ],
   "ans": "E",
   "comment": "Cada quadrado novo acrescenta 3 palitos: 4, 7, 10, … A figura n tem 3 × n + 1 palitos. Figura 23: 70.",
   "trap": "92 conta duas vezes os lados divididos.",
   "n": 60
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Médio",
   "cmd": "A figura que ocupa a 40ª posição dessa sequência é:",
   "stem": [
    "Uma sequência de figuras repete sempre o mesmo grupo: ●, ★, ◆, ▲, ●, ★, ◆, ▲, …"
   ],
   "alts": [
    "▲ (triângulo)",
    "■ (quadrado)",
    "◆ (losango)",
    "● (círculo)",
    "★ (estrela)"
   ],
   "ans": "A",
   "comment": "O ciclo tem 4 figuras. 40 ÷ 4 = 10, resto 0. Resto 0 = última figura do ciclo: triângulo.",
   "trap": "Resto 0 é a última figura do ciclo.",
   "n": 61
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Médio",
   "cmd": "Até a 61ª letra escrita (incluindo-a), a letra O aparece:",
   "stem": [
    "As letras da palavra LIVRO são escritas repetidamente, sempre na mesma ordem: L, I, V, R, O, L, I, V, …"
   ],
   "alts": [
    "13 vezes",
    "14 vezes",
    "10 vezes",
    "12 vezes",
    "11 vezes"
   ],
   "ans": "D",
   "comment": "O ciclo tem 5 letras. 61 = 12 ciclos completos (60 letras) + 1 letras (L). São 12 letras O nos ciclos completos: 12.",
   "trap": "Não esqueça as letras que sobram depois dos ciclos completos.",
   "n": 62
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, a próxima palavra pode ser:",
   "stem": [
    "Considere a sequência de palavras: SALA, PRAZO, LEITOR, ESTANTE, …"
   ],
   "alts": [
    "FOLHA",
    "LEITURAS",
    "MAR",
    "ESCOLA",
    "REVISTA"
   ],
   "ans": "B",
   "comment": "O número de letras aumenta de 1 em 1: 4, 5, 6, 7. A próxima palavra tem 8 letras: LEITURAS.",
   "trap": "Conte as letras de cada palavra.",
   "n": 63
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Médio",
   "cmd": "A figura que ocupa a 66ª posição dessa sequência é:",
   "stem": [
    "Uma sequência de figuras repete sempre o mesmo grupo: ●, ◆, ▲, ■, ★, ●, ◆, ▲, ■, ★, …"
   ],
   "alts": [
    "★ (estrela)",
    "▲ (triângulo)",
    "◆ (losango)",
    "■ (quadrado)",
    "● (círculo)"
   ],
   "ans": "E",
   "comment": "O ciclo tem 5 figuras. 66 ÷ 5 = 13, resto 1. Resto 1 = 1ª figura do ciclo: círculo.",
   "trap": "Resto 0 é a última figura do ciclo.",
   "n": 64
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Médio",
   "cmd": "O número de palitos da figura 25 é:",
   "stem": [
    "Com palitos, forma-se uma fileira de quadrados lado a lado: a figura 1 tem 1 quadrado (4 palitos), a figura 2 tem 2 quadrados (7 palitos), a figura 3 tem 3 quadrados (10 palitos), e assim por diante."
   ],
   "alts": [
    "100",
    "73",
    "76",
    "77",
    "75"
   ],
   "ans": "C",
   "comment": "Cada quadrado novo acrescenta 3 palitos: 4, 7, 10, … A figura n tem 3 × n + 1 palitos. Figura 25: 76.",
   "trap": "100 conta duas vezes os lados divididos.",
   "n": 65
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Médio",
   "cmd": "Mantido o padrão, a próxima palavra pode ser:",
   "stem": [
    "Uma bibliotecária escreveu, em ordem, as palavras: BOLETIM, CATÁLOGO, DICIONÁRIO, ENCICLOPÉDIA, …"
   ],
   "alts": [
    "GIBI",
    "FOLHETO",
    "LIVRO",
    "HINÁRIO",
    "REVISTA"
   ],
   "ans": "B",
   "comment": "As iniciais seguem a ordem alfabética: B, C, D, E. A próxima começa com F: FOLHETO.",
   "trap": "Compare o que muda de uma palavra para a outra.",
   "n": 66
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Médio",
   "cmd": "Até a 65ª letra escrita (incluindo-a), a letra I aparece:",
   "stem": [
    "As letras da palavra LEITOR são escritas repetidamente, sempre na mesma ordem: L, E, I, T, O, R, L, E, I, …"
   ],
   "alts": [
    "11 vezes",
    "12 vezes",
    "10 vezes",
    "9 vezes",
    "13 vezes"
   ],
   "ans": "A",
   "comment": "O ciclo tem 6 letras. 65 = 10 ciclos completos (60 letras) + 5 letras (L, E, I, T, O). São 10 letras I nos ciclos completos e mais 1 no pedaço final: 11.",
   "trap": "Não esqueça as letras que sobram depois dos ciclos completos.",
   "n": 67
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Difícil",
   "cmd": "Até a 86ª letra escrita (incluindo-a), a letra O aparece:",
   "stem": [
    "As letras da palavra ACERVO são escritas repetidamente, sempre na mesma ordem: A, C, E, R, V, O, A, C, E, …"
   ],
   "alts": [
    "12 vezes",
    "16 vezes",
    "13 vezes",
    "14 vezes",
    "15 vezes"
   ],
   "ans": "D",
   "comment": "O ciclo tem 6 letras. 86 = 14 ciclos completos (84 letras) + 2 letras (A, C). São 14 letras O nos ciclos completos: 14.",
   "trap": "Não esqueça as letras que sobram depois dos ciclos completos.",
   "n": 68
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Difícil",
   "cmd": "A figura que ocupa a 116ª posição dessa sequência é:",
   "stem": [
    "Uma sequência de figuras repete sempre o mesmo grupo: ◆, ▲, ●, ■, ★, ◆, ▲, ●, ■, ★, …"
   ],
   "alts": [
    "★ (estrela)",
    "▲ (triângulo)",
    "◆ (losango)",
    "● (círculo)",
    "■ (quadrado)"
   ],
   "ans": "C",
   "comment": "O ciclo tem 5 figuras. 116 ÷ 5 = 23, resto 1. Resto 1 = 1ª figura do ciclo: losango.",
   "trap": "Resto 0 é a última figura do ciclo.",
   "n": 69
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Difícil",
   "cmd": "Até a 81ª letra escrita (incluindo-a), a letra T aparece:",
   "stem": [
    "As letras da palavra LEITOR são escritas repetidamente, sempre na mesma ordem: L, E, I, T, O, R, L, E, I, …"
   ],
   "alts": [
    "12 vezes",
    "14 vezes",
    "15 vezes",
    "11 vezes",
    "13 vezes"
   ],
   "ans": "E",
   "comment": "O ciclo tem 6 letras. 81 = 13 ciclos completos (78 letras) + 3 letras (L, E, I). São 13 letras T nos ciclos completos: 13.",
   "trap": "Não esqueça as letras que sobram depois dos ciclos completos.",
   "n": 70
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Difícil",
   "cmd": "O número de palitos da figura 28 é:",
   "stem": [
    "Com palitos, forma-se uma fileira de triângulos encostados, alternando para cima e para baixo: a figura 1 tem 1 triângulo (3 palitos), a figura 2 tem 2 triângulos (5 palitos), a figura 3 tem 3 triângulos (7 palitos), e assim por diante."
   ],
   "alts": [
    "84",
    "56",
    "55",
    "57",
    "58"
   ],
   "ans": "D",
   "comment": "Cada triângulo novo acrescenta 2 palitos: 3, 5, 7, … A figura n tem 2 × n + 1 palitos. Figura 28: 57.",
   "trap": "84 conta duas vezes os lados divididos.",
   "n": 71
  },
  {
   "sec": "Figuras e ciclos",
   "nivel": "Difícil",
   "cmd": "Até a 115ª letra escrita (incluindo-a), a letra R aparece:",
   "stem": [
    "As letras da palavra LEITOR são escritas repetidamente, sempre na mesma ordem: L, E, I, T, O, R, L, E, I, …"
   ],
   "alts": [
    "19 vezes",
    "20 vezes",
    "18 vezes",
    "17 vezes",
    "21 vezes"
   ],
   "ans": "A",
   "comment": "O ciclo tem 6 letras. 115 = 19 ciclos completos (114 letras) + 1 letras (L). São 19 letras R nos ciclos completos: 19.",
   "trap": "Não esqueça as letras que sobram depois dos ciclos completos.",
   "n": 72
  },
  {
   "sec": "Transformações",
   "nivel": "Fácil",
   "cmd": "Nesse código, a palavra MAPA é escrita como:",
   "stem": [
    "Em um código, cada letra é trocada pela letra que está 3 posições depois dela no alfabeto de 26 letras (A → D, B → E, …, e depois do Z volta-se ao A)."
   ],
   "alts": [
    "PDSE",
    "OCRC",
    "PDSD",
    "JXMX",
    "QETE"
   ],
   "ans": "C",
   "comment": "M → P, A → D, P → S, A → D: PDSD.",
   "trap": "Ande para a frente, letra por letra.",
   "n": 73
  },
  {
   "sec": "Transformações",
   "nivel": "Fácil",
   "cmd": "A soma dos números que representam a palavra SALA é:",
   "stem": [
    "Em um código, cada letra é trocada por sua posição no alfabeto: A = 1, B = 2, C = 3, …, Z = 26."
   ],
   "alts": [
    "35",
    "37",
    "31",
    "29",
    "33"
   ],
   "ans": "E",
   "comment": "S = 19, A = 1, L = 12, A = 1. Soma: 33.",
   "trap": "Escreva o número de cada letra antes de somar.",
   "n": 74
  },
  {
   "sec": "Transformações",
   "nivel": "Fácil",
   "cmd": "Ao final, a seta aponta para:",
   "stem": [
    "Uma seta aponta para a direita (→). Ela é girada 90° no sentido horário, depois girada 180°."
   ],
   "alts": [
    "a diagonal (↗).",
    "cima (↑).",
    "baixo (↓).",
    "a direita (→).",
    "a esquerda (←)."
   ],
   "ans": "B",
   "comment": "→ → ↓ → ↑. A seta termina apontando para cima (↑).",
   "trap": "Uma transformação de cada vez, na ordem dada.",
   "n": 75
  },
  {
   "sec": "Transformações",
   "nivel": "Fácil",
   "cmd": "Essa palavra é:",
   "stem": [
    "No código A = 1, B = 2, C = 3, …, Z = 26, a sequência 16-18-1-26-15 representa uma palavra."
   ],
   "alts": [
    "PSBAP",
    "QSBAP",
    "PRAZO",
    "OQZYN",
    "OZARP"
   ],
   "ans": "C",
   "comment": "16 = P, 18 = R, 1 = A, 26 = Z, 15 = O: PRAZO.",
   "trap": "Use a tabela do alfabeto numerado.",
   "n": 76
  },
  {
   "sec": "Transformações",
   "nivel": "Fácil",
   "cmd": "Nesse código, a palavra CAPA é escrita como:",
   "stem": [
    "Em um código, cada letra é trocada pela letra que está 1 posição depois dela no alfabeto de 26 letras (A → B, B → C, …, e depois do Z volta-se ao A)."
   ],
   "alts": [
    "FDSD",
    "ECRC",
    "BZOZ",
    "DBQC",
    "DBQB"
   ],
   "ans": "E",
   "comment": "C → D, A → B, P → Q, A → B: DBQB.",
   "trap": "Ande para a frente, letra por letra.",
   "n": 77
  },
  {
   "sec": "Transformações",
   "nivel": "Fácil",
   "cmd": "Ao final, a seta aponta para:",
   "stem": [
    "Uma seta aponta para a direita (→). Ela é girada 90° no sentido horário, depois girada 180°."
   ],
   "alts": [
    "a diagonal (↗).",
    "a esquerda (←).",
    "baixo (↓).",
    "cima (↑).",
    "a direita (→)."
   ],
   "ans": "D",
   "comment": "→ → ↓ → ↑. A seta termina apontando para cima (↑).",
   "trap": "Uma transformação de cada vez, na ordem dada.",
   "n": 78
  },
  {
   "sec": "Transformações",
   "nivel": "Médio",
   "cmd": "A palavra original é:",
   "stem": [
    "Em um código, cada letra é trocada pela letra que está 3 posições depois dela no alfabeto de 26 letras. Uma palavra codificada ficou VDOD."
   ],
   "alts": [
    "SALA",
    "TBMB",
    "ALAS",
    "YGRG",
    "RZKZ"
   ],
   "ans": "A",
   "comment": "Para decodificar, volte 3 posições: V → S, D → A, O → L, D → A: SALA.",
   "trap": "Decodificar é fazer a regra ao contrário.",
   "n": 79
  },
  {
   "sec": "Transformações",
   "nivel": "Médio",
   "cmd": "Ao final, a seta aponta para:",
   "stem": [
    "Uma seta aponta para a direita (→). Ela é girada 90° no sentido horário, depois refletida em um espelho horizontal (troca cima e baixo), depois refletida em um espelho horizontal (troca cima e baixo)."
   ],
   "alts": [
    "a direita (→).",
    "baixo (↓).",
    "a esquerda (←).",
    "cima (↑).",
    "a diagonal (↗)."
   ],
   "ans": "B",
   "comment": "→ → ↓ → ↑ → ↓. A seta termina apontando para baixo (↓).",
   "trap": "Uma transformação de cada vez, na ordem dada.",
   "n": 80
  },
  {
   "sec": "Transformações",
   "nivel": "Médio",
   "cmd": "Nesse código, a palavra LEITOR é escrita como:",
   "stem": [
    "Em um código, cada letra é trocada pela letra que está 4 posições depois dela no alfabeto de 26 letras (A → E, B → F, …, e depois do Z volta-se ao A)."
   ],
   "alts": [
    "QJNYTW",
    "HAEPKN",
    "OHLWRU",
    "PIMXSW",
    "PIMXSV"
   ],
   "ans": "E",
   "comment": "L → P, E → I, I → M, T → X, O → S, R → V: PIMXSV.",
   "trap": "Ande para a frente, letra por letra.",
   "n": 81
  },
  {
   "sec": "Transformações",
   "nivel": "Médio",
   "cmd": "A soma dos números que representam a palavra ACERVO é:",
   "stem": [
    "Em um código, cada letra é trocada por sua posição no alfabeto: A = 1, B = 2, C = 3, …, Z = 26."
   ],
   "alts": [
    "62",
    "64",
    "66",
    "68",
    "60"
   ],
   "ans": "B",
   "comment": "A = 1, C = 3, E = 5, R = 18, V = 22, O = 15. Soma: 64.",
   "trap": "Escreva o número de cada letra antes de somar.",
   "n": 82
  },
  {
   "sec": "Transformações",
   "nivel": "Médio",
   "cmd": "Essa palavra é:",
   "stem": [
    "No código A = 1, B = 2, C = 3, …, Z = 26, a sequência 16-18-1-26-15 representa uma palavra."
   ],
   "alts": [
    "PRAZO",
    "OQZYN",
    "PSBAP",
    "OZARP",
    "QSBAP"
   ],
   "ans": "A",
   "comment": "16 = P, 18 = R, 1 = A, 26 = Z, 15 = O: PRAZO.",
   "trap": "Use a tabela do alfabeto numerado.",
   "n": 83
  },
  {
   "sec": "Transformações",
   "nivel": "Médio",
   "cmd": "Ao final, a seta aponta para:",
   "stem": [
    "Uma seta aponta para baixo (↓). Ela é girada 180°, depois girada 90° no sentido anti-horário, depois refletida em um espelho vertical (troca esquerda e direita)."
   ],
   "alts": [
    "a diagonal (↗).",
    "a esquerda (←).",
    "cima (↑).",
    "a direita (→).",
    "baixo (↓)."
   ],
   "ans": "D",
   "comment": "↓ → ↑ → ← → →. A seta termina apontando para a direita (→).",
   "trap": "Uma transformação de cada vez, na ordem dada.",
   "n": 84
  },
  {
   "sec": "Transformações",
   "nivel": "Médio",
   "cmd": "A palavra original é:",
   "stem": [
    "Em um código, cada letra é trocada pela letra que está 3 posições depois dela no alfabeto de 26 letras. Uma palavra codificada ficou SUDCR."
   ],
   "alts": [
    "QSBAP",
    "OQZYN",
    "PRAZO",
    "VXGFU",
    "OZARP"
   ],
   "ans": "C",
   "comment": "Para decodificar, volte 3 posições: S → P, U → R, D → A, C → Z, R → O: PRAZO.",
   "trap": "Decodificar é fazer a regra ao contrário.",
   "n": 85
  },
  {
   "sec": "Transformações",
   "nivel": "Difícil",
   "cmd": "Aplicando essas etapas à palavra PRAZO, obtém-se:",
   "stem": [
    "Uma palavra é transformada em duas etapas: primeiro, suas letras são escritas de trás para a frente; depois, cada letra é trocada pela que está 2 posições depois dela no alfabeto de 26 letras."
   ],
   "alts": [
    "OZARP",
    "MXYPN",
    "RTCBQ",
    "QBCTR",
    "QBCTS"
   ],
   "ans": "D",
   "comment": "Invertendo: OZARP. Depois, +2 em cada letra: QBCTR.",
   "trap": "Faça uma etapa de cada vez, na ordem dada.",
   "n": 86
  },
  {
   "sec": "Transformações",
   "nivel": "Difícil",
   "cmd": "Ao final, a seta aponta para:",
   "stem": [
    "Uma seta aponta para cima (↑). Ela é girada 90° no sentido anti-horário, depois refletida em um espelho horizontal (troca cima e baixo), depois girada 90° no sentido anti-horário, depois girada 90° no sentido anti-horário."
   ],
   "alts": [
    "cima (↑).",
    "baixo (↓).",
    "a esquerda (←).",
    "a diagonal (↗).",
    "a direita (→)."
   ],
   "ans": "E",
   "comment": "↑ → ← → ← → ↓ → →. A seta termina apontando para a direita (→).",
   "trap": "Uma transformação de cada vez, na ordem dada.",
   "n": 87
  },
  {
   "sec": "Transformações",
   "nivel": "Difícil",
   "cmd": "Aplicando essas etapas à palavra NOTA, obtém-se:",
   "stem": [
    "Uma palavra é transformada em duas etapas: primeiro, suas letras são escritas de trás para a frente; depois, cada letra é trocada pela que está 2 posições depois dela no alfabeto de 26 letras."
   ],
   "alts": [
    "YRML",
    "CVQQ",
    "CVQP",
    "ATON",
    "PQVC"
   ],
   "ans": "C",
   "comment": "Invertendo: ATON. Depois, +2 em cada letra: CVQP.",
   "trap": "Faça uma etapa de cada vez, na ordem dada.",
   "n": 88
  },
  {
   "sec": "Transformações",
   "nivel": "Difícil",
   "cmd": "A palavra original é:",
   "stem": [
    "Em um código, cada letra é trocada pela letra que está 3 posições depois dela no alfabeto de 26 letras. Uma palavra codificada ficou OLYUR."
   ],
   "alts": [
    "ROBXU",
    "LIVRO",
    "KHUQN",
    "ORVIL",
    "MJWSP"
   ],
   "ans": "B",
   "comment": "Para decodificar, volte 3 posições: O → L, L → I, Y → V, U → R, R → O: LIVRO.",
   "trap": "Decodificar é fazer a regra ao contrário.",
   "n": 89
  },
  {
   "sec": "Transformações",
   "nivel": "Difícil",
   "cmd": "Ao final, a seta aponta para:",
   "stem": [
    "Uma seta aponta para cima (↑). Ela é girada 90° no sentido anti-horário, depois girada 90° no sentido horário, depois refletida em um espelho horizontal (troca cima e baixo), depois girada 90° no sentido horário, depois girada 180°."
   ],
   "alts": [
    "a direita (→).",
    "a diagonal (↗).",
    "cima (↑).",
    "baixo (↓).",
    "a esquerda (←)."
   ],
   "ans": "A",
   "comment": "↑ → ← → ↑ → ↓ → ← → →. A seta termina apontando para a direita (→).",
   "trap": "Uma transformação de cada vez, na ordem dada.",
   "n": 90
  }
 ]
});
