// Questões da Aula 5 no formato da Fundação La Salle, nos mesmos blocos da apresentação.
// Cada quebra-cabeça foi conferido por força bruta: solução única e uma só alternativa verdadeira.
window.AULAS = window.AULAS || [];
window.AULAS.push({
 "id": "aula5",
 "titulo": "Aula 5 · Associação e ordenação",
 "formato": "banca",
 "blocos": [
  "Associação",
  "Três atributos",
  "Ordenação",
  "Posição",
  "Verdades e mentiras"
 ],
 "questoes": [
  {
   "sec": "Associação",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Karen, Carla e Natália praticam, cada um, um esporte diferente: natação, ciclismo e xadrez. Sabe-se que:",
    "• Carla não pratica natação;",
    "• Karen pratica ciclismo."
   ],
   "alts": [
    "Carla pratica natação.",
    "Natália pratica natação.",
    "Karen pratica natação.",
    "Carla pratica ciclismo.",
    "Natália pratica xadrez."
   ],
   "ans": "B",
   "comment": "Montando a tabela: Karen: ciclismo; Carla: xadrez; Natália: natação. É a única distribuição que atende a todas as pistas.",
   "trap": "Marcou um ✓? Ponha ✗ no resto da linha e da coluna.",
   "n": 1
  },
  {
   "sec": "Associação",
   "nivel": "Fácil",
   "cmd": "Os gêneros dos livros lidos por Fábio, Elisa e Giovana são, respectivamente:",
   "stem": [
    "Fábio, Elisa e Giovana leram, cada um, um livro de gênero diferente: romance, poesia e biografia. Sabe-se que:",
    "• Giovana não leu o livro de poesia;",
    "• Elisa leu o livro de romance."
   ],
   "alts": [
    "biografia, poesia e romance.",
    "romance, poesia e biografia.",
    "romance, biografia e poesia.",
    "poesia, biografia e romance.",
    "poesia, romance e biografia."
   ],
   "ans": "E",
   "comment": "Montando a tabela: Fábio: poesia; Elisa: romance; Giovana: biografia. É a única distribuição que atende a todas as pistas.",
   "trap": "\"Respectivamente\" segue a ordem dos nomes no comando.",
   "n": 2
  },
  {
   "sec": "Associação",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Wagner, Yara e Estela leram, cada um, um livro de gênero diferente: poesia, biografia e crônicas. Sabe-se que:",
    "• Yara leu o livro de crônicas;",
    "• Wagner não leu o livro de biografia."
   ],
   "alts": [
    "Yara leu o livro de crônicas.",
    "Yara leu o livro de biografia.",
    "Wagner leu o livro de crônicas.",
    "Estela leu o livro de poesia.",
    "Yara leu o livro de poesia."
   ],
   "ans": "A",
   "comment": "Montando a tabela: Wagner: poesia; Yara: crônicas; Estela: biografia. É a única distribuição que atende a todas as pistas.",
   "trap": "Marcou um ✓? Ponha ✗ no resto da linha e da coluna.",
   "n": 3
  },
  {
   "sec": "Associação",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Olívia, Lucas e Rafael fazem, cada um, um curso diferente: espanhol, informática e Libras. Sabe-se que:",
    "• Olívia não faz o curso de informática;",
    "• Rafael faz o curso de Libras."
   ],
   "alts": [
    "Olívia faz o curso de Libras.",
    "Lucas faz o curso de espanhol.",
    "Olívia faz o curso de espanhol.",
    "Rafael faz o curso de informática.",
    "Olívia faz o curso de informática."
   ],
   "ans": "C",
   "comment": "Montando a tabela: Olívia: espanhol; Lucas: informática; Rafael: Libras. É a única distribuição que atende a todas as pistas.",
   "trap": "Marcou um ✓? Ponha ✗ no resto da linha e da coluna.",
   "n": 4
  },
  {
   "sec": "Associação",
   "nivel": "Fácil",
   "cmd": "Os dias de plantão de Yara, Diego e Irene são, respectivamente:",
   "stem": [
    "Yara, Diego e Irene fazem plantão na biblioteca, cada um em um dia diferente da semana: segunda-feira, quarta-feira e quinta-feira. Sabe-se que:",
    "• Yara não faz plantão na segunda-feira;",
    "• Irene faz plantão na quarta-feira."
   ],
   "alts": [
    "segunda-feira, quinta-feira e quarta-feira.",
    "quinta-feira, quarta-feira e segunda-feira.",
    "quarta-feira, segunda-feira e quinta-feira.",
    "quinta-feira, segunda-feira e quarta-feira.",
    "quarta-feira, quinta-feira e segunda-feira."
   ],
   "ans": "D",
   "comment": "Montando a tabela: Yara: quinta-feira; Diego: segunda-feira; Irene: quarta-feira. É a única distribuição que atende a todas as pistas.",
   "trap": "\"Respectivamente\" segue a ordem dos nomes no comando.",
   "n": 5
  },
  {
   "sec": "Associação",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Zeca, Sofia e Elisa viajaram nas férias, cada um para uma cidade diferente: Torres, Canela e Caxias do Sul. Sabe-se que:",
    "• Sofia não viajou para Caxias do Sul;",
    "• Zeca viajou para Canela."
   ],
   "alts": [
    "Zeca viajou para Caxias do Sul.",
    "Sofia viajou para Caxias do Sul.",
    "Elisa viajou para Torres.",
    "Zeca viajou para Canela.",
    "Elisa viajou para Canela."
   ],
   "ans": "D",
   "comment": "Montando a tabela: Zeca: Canela; Sofia: Torres; Elisa: Caxias do Sul. É a única distribuição que atende a todas as pistas.",
   "trap": "Marcou um ✓? Ponha ✗ no resto da linha e da coluna.",
   "n": 6
  },
  {
   "sec": "Associação",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Marina, Bruno, Alice e Gabriela trabalham na prefeitura, cada um em um setor diferente: Arquivo, Biblioteca, Ouvidoria e Almoxarifado. Sabe-se que:",
    "• Bruno trabalha no setor de Almoxarifado;",
    "• Gabriela não trabalha no setor de Biblioteca;",
    "• quem trabalha no setor de Ouvidoria não é Alice nem Gabriela."
   ],
   "alts": [
    "Gabriela trabalha no setor de Biblioteca.",
    "Marina trabalha no setor de Arquivo.",
    "Alice trabalha no setor de Biblioteca.",
    "Alice trabalha no setor de Almoxarifado.",
    "Alice trabalha no setor de Ouvidoria."
   ],
   "ans": "C",
   "comment": "Montando a tabela: Marina: Ouvidoria; Bruno: Almoxarifado; Alice: Biblioteca; Gabriela: Arquivo. É a única distribuição que atende a todas as pistas.",
   "trap": "Marcou um ✓? Ponha ✗ no resto da linha e da coluna.",
   "n": 7
  },
  {
   "sec": "Associação",
   "nivel": "Médio",
   "cmd": "Quem leu o livro de crônicas?",
   "stem": [
    "Davi, Hugo, Paulo e Felipe leram, cada um, um livro de gênero diferente: romance, biografia, contos e crônicas. Sabe-se que:",
    "• Davi não leu o livro de contos;",
    "• quem leu o livro de biografia não é Davi nem Paulo;",
    "• Felipe leu o livro de romance."
   ],
   "alts": [
    "Davi",
    "Felipe",
    "Hugo",
    "Paulo",
    "Não é possível saber."
   ],
   "ans": "A",
   "comment": "Montando a tabela: Davi: crônicas; Hugo: biografia; Paulo: contos; Felipe: romance. É a única distribuição que atende a todas as pistas.",
   "trap": "Confira a resposta em todas as pistas.",
   "n": 8
  },
  {
   "sec": "Associação",
   "nivel": "Médio",
   "cmd": "Otávio, Ana, Mateus e Felipe praticam, respectivamente:",
   "stem": [
    "Otávio, Ana, Mateus e Felipe praticam, cada um, um esporte diferente: natação, ciclismo, corrida e xadrez. Sabe-se que:",
    "• Otávio pratica corrida;",
    "• quem pratica ciclismo não é Otávio nem Felipe;",
    "• Mateus não pratica xadrez;",
    "• Felipe não pratica xadrez."
   ],
   "alts": [
    "xadrez, corrida, natação e ciclismo.",
    "corrida, natação, xadrez e ciclismo.",
    "ciclismo, natação, xadrez e corrida.",
    "natação, corrida, xadrez e ciclismo.",
    "corrida, xadrez, ciclismo e natação."
   ],
   "ans": "E",
   "comment": "Montando a tabela: Otávio: corrida; Ana: xadrez; Mateus: ciclismo; Felipe: natação. É a única distribuição que atende a todas as pistas.",
   "trap": "\"Respectivamente\" segue a ordem dos nomes no comando.",
   "n": 9
  },
  {
   "sec": "Associação",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Sofia, Heitor, Bruno e Karen viajaram nas férias, cada um para uma cidade diferente: Gramado, Torres, Pelotas e Canela. Sabe-se que:",
    "• Bruno viajou para Gramado;",
    "• quem viajou para Torres não é Heitor nem Karen;",
    "• quem viajou para Canela não é Heitor nem Bruno."
   ],
   "alts": [
    "Karen viajou para Torres.",
    "Bruno viajou para Gramado.",
    "Bruno viajou para Pelotas.",
    "Karen viajou para Gramado.",
    "Bruno viajou para Torres."
   ],
   "ans": "B",
   "comment": "Montando a tabela: Sofia: Torres; Heitor: Pelotas; Bruno: Gramado; Karen: Canela. É a única distribuição que atende a todas as pistas.",
   "trap": "Marcou um ✓? Ponha ✗ no resto da linha e da coluna.",
   "n": 10
  },
  {
   "sec": "Associação",
   "nivel": "Médio",
   "cmd": "Quem pratica vôlei?",
   "stem": [
    "Mateus, Ana, Tiago e Carla praticam, cada um, um esporte diferente: vôlei, ciclismo, corrida e xadrez. Sabe-se que:",
    "• quem pratica vôlei não é Tiago nem Carla;",
    "• Carla não pratica ciclismo;",
    "• Tiago pratica xadrez;",
    "• quem pratica ciclismo não é Ana nem Tiago."
   ],
   "alts": [
    "Mateus",
    "Carla",
    "Tiago",
    "Ana",
    "Não é possível saber."
   ],
   "ans": "D",
   "comment": "Montando a tabela: Mateus: ciclismo; Ana: vôlei; Tiago: xadrez; Carla: corrida. É a única distribuição que atende a todas as pistas.",
   "trap": "Confira a resposta em todas as pistas.",
   "n": 11
  },
  {
   "sec": "Associação",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Gabriela, Otávio, Nícolas e Ana praticam, cada um, um esporte diferente: natação, ciclismo, corrida e xadrez. Sabe-se que:",
    "• quem pratica corrida não é Nícolas nem Ana;",
    "• Nícolas não pratica ciclismo;",
    "• Otávio pratica natação."
   ],
   "alts": [
    "Otávio pratica xadrez.",
    "Nícolas pratica xadrez.",
    "Gabriela pratica natação.",
    "Otávio pratica corrida.",
    "Ana pratica natação."
   ],
   "ans": "B",
   "comment": "Montando a tabela: Gabriela: corrida; Otávio: natação; Nícolas: xadrez; Ana: ciclismo. É a única distribuição que atende a todas as pistas.",
   "trap": "Marcou um ✓? Ponha ✗ no resto da linha e da coluna.",
   "n": 12
  },
  {
   "sec": "Associação",
   "nivel": "Médio",
   "cmd": "Sérgio, Gabriela, Otávio e Hugo fazem, respectivamente, os cursos de:",
   "stem": [
    "Sérgio, Gabriela, Otávio e Hugo fazem, cada um, um curso diferente: inglês, espanhol, informática e redação. Sabe-se que:",
    "• quem faz o curso de espanhol não é Gabriela nem Hugo;",
    "• Sérgio não faz o curso de redação;",
    "• quem faz o curso de redação não é Gabriela nem Hugo;",
    "• Gabriela faz o curso de informática."
   ],
   "alts": [
    "inglês, espanhol, redação e informática.",
    "espanhol, redação, informática e inglês.",
    "informática, espanhol, inglês e redação.",
    "informática, redação, espanhol e inglês.",
    "espanhol, informática, redação e inglês."
   ],
   "ans": "E",
   "comment": "Montando a tabela: Sérgio: espanhol; Gabriela: informática; Otávio: redação; Hugo: inglês. É a única distribuição que atende a todas as pistas.",
   "trap": "\"Respectivamente\" segue a ordem dos nomes no comando.",
   "n": 13
  },
  {
   "sec": "Associação",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Ana, Mateus, Rafael, Júlio e Priscila fazem plantão na biblioteca, cada um em um dia diferente da semana: segunda-feira, terça-feira, quarta-feira, quinta-feira e sexta-feira. Sabe-se que:",
    "• quem faz plantão na quinta-feira não é Júlio nem Priscila;",
    "• quem faz plantão na quinta-feira não é Mateus nem Rafael;",
    "• quem faz plantão na quarta-feira não é Júlio nem Priscila;",
    "• quem faz plantão na segunda-feira não é Júlio nem Priscila;",
    "• quem faz plantão na sexta-feira não é Ana nem Júlio;",
    "• Mateus não faz plantão na quarta-feira."
   ],
   "alts": [
    "Rafael faz plantão na sexta-feira.",
    "Rafael faz plantão na segunda-feira.",
    "Júlio faz plantão na terça-feira.",
    "Mateus faz plantão na quinta-feira.",
    "Priscila faz plantão na quinta-feira."
   ],
   "ans": "C",
   "comment": "Montando a tabela: Ana: quinta-feira; Mateus: segunda-feira; Rafael: quarta-feira; Júlio: terça-feira; Priscila: sexta-feira. É a única distribuição que atende a todas as pistas.",
   "trap": "Marcou um ✓? Ponha ✗ no resto da linha e da coluna.",
   "n": 14
  },
  {
   "sec": "Associação",
   "nivel": "Difícil",
   "cmd": "Quem faz o curso de Libras?",
   "stem": [
    "Isabela, Sérgio, Diego, Valéria e Júlio fazem, cada um, um curso diferente: inglês, espanhol, informática, Libras e redação. Sabe-se que:",
    "• quem faz o curso de redação não é Sérgio nem Diego;",
    "• quem faz o curso de Libras não é Valéria nem Júlio;",
    "• Júlio não faz o curso de inglês;",
    "• Sérgio não faz o curso de espanhol;",
    "• quem faz o curso de Libras não é Diego nem Valéria;",
    "• quem faz o curso de inglês não é Sérgio nem Diego;",
    "• Sérgio não faz o curso de Libras."
   ],
   "alts": [
    "Isabela",
    "Júlio",
    "Valéria",
    "Diego",
    "Sérgio"
   ],
   "ans": "A",
   "comment": "Montando a tabela: Isabela: Libras; Sérgio: informática; Diego: espanhol; Valéria: inglês; Júlio: redação. É a única distribuição que atende a todas as pistas.",
   "trap": "Confira a resposta em todas as pistas.",
   "n": 15
  },
  {
   "sec": "Associação",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Tânia, Ana, Giovana, Diego e Valéria fazem, cada um, um curso diferente: inglês, espanhol, informática, Libras e redação. Sabe-se que:",
    "• Diego não faz o curso de inglês;",
    "• Tânia não faz o curso de redação;",
    "• quem faz o curso de informática não é Tânia nem Diego;",
    "• quem faz o curso de redação não é Ana nem Diego;",
    "• quem faz o curso de Libras não é Tânia nem Ana;",
    "• quem faz o curso de Libras não é Tânia nem Valéria;",
    "• quem faz o curso de Libras não é Tânia nem Diego."
   ],
   "alts": [
    "Ana faz o curso de espanhol.",
    "Tânia faz o curso de informática.",
    "Diego faz o curso de informática.",
    "Giovana faz o curso de informática.",
    "Valéria faz o curso de redação."
   ],
   "ans": "E",
   "comment": "Montando a tabela: Tânia: inglês; Ana: informática; Giovana: Libras; Diego: espanhol; Valéria: redação. É a única distribuição que atende a todas as pistas.",
   "trap": "Marcou um ✓? Ponha ✗ no resto da linha e da coluna.",
   "n": 16
  },
  {
   "sec": "Associação",
   "nivel": "Difícil",
   "cmd": "Quem leu o livro de biografia?",
   "stem": [
    "Felipe, Elisa, Sofia, Tânia e Ana leram, cada um, um livro de gênero diferente: romance, poesia, biografia, contos e crônicas. Sabe-se que:",
    "• quem leu o livro de contos não é Felipe nem Ana;",
    "• quem leu o livro de romance não é Felipe nem Ana;",
    "• quem leu o livro de crônicas não é Tânia nem Ana;",
    "• quem leu o livro de contos não é Sofia nem Tânia;",
    "• quem leu o livro de poesia não é Tânia nem Ana;",
    "• quem leu o livro de poesia não é Felipe nem Elisa."
   ],
   "alts": [
    "Ana",
    "Felipe",
    "Elisa",
    "Sofia",
    "Tânia"
   ],
   "ans": "A",
   "comment": "Montando a tabela: Felipe: crônicas; Elisa: contos; Sofia: poesia; Tânia: romance; Ana: biografia. É a única distribuição que atende a todas as pistas.",
   "trap": "Confira a resposta em todas as pistas.",
   "n": 17
  },
  {
   "sec": "Associação",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Irene, Wagner, Valéria, Fábio e Carla fazem plantão na biblioteca, cada um em um dia diferente da semana: segunda-feira, terça-feira, quarta-feira, quinta-feira e sexta-feira. Sabe-se que:",
    "• quem faz plantão na quarta-feira não é Valéria nem Carla;",
    "• quem faz plantão na sexta-feira não é Fábio nem Carla;",
    "• quem faz plantão na quarta-feira não é Wagner nem Valéria;",
    "• quem faz plantão na segunda-feira não é Valéria nem Carla;",
    "• quem faz plantão na segunda-feira não é Wagner nem Fábio;",
    "• Wagner não faz plantão na sexta-feira;",
    "• quem faz plantão na terça-feira não é Irene nem Wagner."
   ],
   "alts": [
    "Irene faz plantão na quarta-feira.",
    "Valéria faz plantão na quarta-feira.",
    "Carla faz plantão na terça-feira.",
    "Wagner faz plantão na quarta-feira.",
    "Carla faz plantão na quinta-feira."
   ],
   "ans": "C",
   "comment": "Montando a tabela: Irene: segunda-feira; Wagner: quinta-feira; Valéria: sexta-feira; Fábio: quarta-feira; Carla: terça-feira. É a única distribuição que atende a todas as pistas.",
   "trap": "Marcou um ✓? Ponha ✗ no resto da linha e da coluna.",
   "n": 18
  },
  {
   "sec": "Três atributos",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Lucas, Hugo e Nícolas fazem cursos diferentes (inglês, informática, Libras), cada um com aula em um dia diferente (quarta-feira, quinta-feira, sexta-feira). Sabe-se que:",
    "• Nícolas não faz o curso de informática;",
    "• Hugo faz o curso de Libras;",
    "• quem faz o curso de Libras tem aula na quinta-feira;",
    "• quem faz o curso de informática não tem aula na quarta-feira."
   ],
   "alts": [
    "Nícolas faz o curso de informática e tem aula na quarta-feira.",
    "Lucas faz o curso de informática e tem aula na sexta-feira.",
    "Nícolas faz o curso de Libras e tem aula na quarta-feira.",
    "Nícolas faz o curso de inglês e tem aula na quinta-feira.",
    "Lucas faz o curso de informática e tem aula na quarta-feira."
   ],
   "ans": "B",
   "comment": "Montando a tabela: Lucas: informática e sexta-feira; Hugo: Libras e quinta-feira; Nícolas: inglês e quarta-feira. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 19
  },
  {
   "sec": "Três atributos",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Valéria, Bruno e Isabela pegaram emprestados livros de gêneros diferentes (poesia, contos, teatro), e cada livro tem uma cor de capa diferente (azul, verde, amarela). Sabe-se que:",
    "• Isabela não pegou o livro de capa verde;",
    "• quem pegou o livro de contos não pegou o livro de capa amarela;",
    "• quem pegou o livro de teatro pegou o livro de capa verde;",
    "• Valéria pegou o livro de capa amarela."
   ],
   "alts": [
    "Valéria pegou o livro de teatro, de capa amarela.",
    "Isabela pegou o livro de teatro, de capa azul.",
    "Bruno pegou o livro de teatro, de capa amarela.",
    "Valéria pegou o livro de poesia, de capa amarela.",
    "Isabela pegou o livro de contos, de capa verde."
   ],
   "ans": "D",
   "comment": "Montando a tabela: Valéria: poesia e amarela; Bruno: teatro e verde; Isabela: contos e azul. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 20
  },
  {
   "sec": "Três atributos",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Ana, Wagner e Felipe fazem cursos diferentes (inglês, informática, redação), cada um com aula em um dia diferente (segunda-feira, terça-feira, quinta-feira). Sabe-se que:",
    "• quem faz o curso de redação não tem aula na quinta-feira;",
    "• Wagner tem aula na quinta-feira;",
    "• Ana tem aula na terça-feira;",
    "• quem faz o curso de informática tem aula na segunda-feira."
   ],
   "alts": [
    "Wagner faz o curso de inglês e tem aula na segunda-feira.",
    "Felipe faz o curso de informática e tem aula na quinta-feira.",
    "Ana faz o curso de informática e tem aula na terça-feira.",
    "Wagner faz o curso de inglês e tem aula na quinta-feira.",
    "Felipe faz o curso de redação e tem aula na segunda-feira."
   ],
   "ans": "D",
   "comment": "Montando a tabela: Ana: redação e terça-feira; Wagner: inglês e quinta-feira; Felipe: informática e segunda-feira. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 21
  },
  {
   "sec": "Três atributos",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Gabriela, Natália e Isabela moram em bairros diferentes (Partenon, Cristal, Sarandi) e trabalham em áreas diferentes da biblioteca (catalogação, atendimento, arquivo). Sabe-se que:",
    "• quem mora no bairro Partenon trabalha na área de atendimento;",
    "• quem mora no bairro Cristal não trabalha na área de catalogação;",
    "• Natália mora no bairro Partenon;",
    "• Gabriela mora no bairro Cristal."
   ],
   "alts": [
    "Isabela mora no bairro Partenon e trabalha na área de catalogação.",
    "Gabriela mora no bairro Sarandi e trabalha na área de arquivo.",
    "Gabriela mora no bairro Partenon e trabalha na área de arquivo.",
    "Isabela mora no bairro Sarandi e trabalha na área de arquivo.",
    "Isabela mora no bairro Sarandi e trabalha na área de catalogação."
   ],
   "ans": "E",
   "comment": "Montando a tabela: Gabriela: Cristal e arquivo; Natália: Partenon e atendimento; Isabela: Sarandi e catalogação. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 22
  },
  {
   "sec": "Três atributos",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Bernardo, Isabela e Otávio moram em bairros diferentes (Centro, Menino Deus, Cristal) e trabalham em áreas diferentes da biblioteca (catalogação, restauro, eventos). Sabe-se que:",
    "• quem mora no bairro Menino Deus trabalha na área de eventos;",
    "• Otávio não mora no bairro Centro;",
    "• Isabela trabalha na área de restauro;",
    "• quem mora no bairro Cristal não trabalha na área de catalogação."
   ],
   "alts": [
    "Isabela mora no bairro Centro e trabalha na área de restauro.",
    "Bernardo mora no bairro Menino Deus e trabalha na área de catalogação.",
    "Bernardo mora no bairro Centro e trabalha na área de catalogação.",
    "Isabela mora no bairro Menino Deus e trabalha na área de restauro.",
    "Bernardo mora no bairro Centro e trabalha na área de restauro."
   ],
   "ans": "C",
   "comment": "Montando a tabela: Bernardo: Centro e catalogação; Isabela: Cristal e restauro; Otávio: Menino Deus e eventos. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 23
  },
  {
   "sec": "Três atributos",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Paulo, Bruno e Elisa trabalham em setores diferentes (Protocolo, Arquivo, Biblioteca), e cada um usa um equipamento diferente (tablet, impressora, projetor). Sabe-se que:",
    "• quem trabalha no setor de Biblioteca usa a impressora;",
    "• Elisa não trabalha no setor de Biblioteca;",
    "• Paulo usa o projetor;",
    "• Paulo não trabalha no setor de Arquivo."
   ],
   "alts": [
    "Bruno trabalha no setor de Biblioteca e usa a impressora.",
    "Elisa trabalha no setor de Arquivo e usa a impressora.",
    "Paulo trabalha no setor de Arquivo e usa o projetor.",
    "Bruno trabalha no setor de Protocolo e usa a impressora.",
    "Bruno trabalha no setor de Arquivo e usa a impressora."
   ],
   "ans": "A",
   "comment": "Montando a tabela: Paulo: Protocolo e projetor; Bruno: Biblioteca e impressora; Elisa: Arquivo e tablet. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 24
  },
  {
   "sec": "Três atributos",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Gabriela, Paulo, Lívia e Felipe viajaram para cidades diferentes (Torres, Pelotas, Canela, Santa Maria), e cada um usou um meio de transporte diferente (carro, avião, trem, moto). Sabe-se que:",
    "• quem viajou para Torres foi de moto;",
    "• Felipe não foi de trem;",
    "• quem viajou para Pelotas não foi de trem;",
    "• Felipe não viajou para Pelotas;",
    "• quem viajou para Santa Maria foi de avião;",
    "• Lívia não foi de carro;",
    "• Felipe não viajou para Torres;",
    "• Paulo não viajou para Pelotas;",
    "• Paulo não foi de trem."
   ],
   "alts": [
    "Paulo viajou para Torres e foi de trem.",
    "Felipe viajou para Santa Maria e foi de avião.",
    "Paulo viajou para Torres e foi de avião.",
    "Gabriela viajou para Santa Maria e foi de carro.",
    "Paulo viajou para Canela e foi de moto."
   ],
   "ans": "B",
   "comment": "Montando a tabela: Gabriela: Pelotas e carro; Paulo: Torres e moto; Lívia: Canela e trem; Felipe: Santa Maria e avião. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 25
  },
  {
   "sec": "Três atributos",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, quem foi de trem viajou para:",
   "stem": [
    "Wagner, Renata, Bernardo e Vítor viajaram para cidades diferentes (Gramado, Torres, Pelotas, Canela), e cada um usou um meio de transporte diferente (ônibus, avião, trem, moto). Sabe-se que:",
    "• Bernardo não foi de moto;",
    "• Vítor foi de avião;",
    "• quem viajou para Torres foi de ônibus;",
    "• quem viajou para Canela não foi de trem;",
    "• quem viajou para Pelotas foi de moto;",
    "• Wagner foi de trem."
   ],
   "alts": [
    "Gramado",
    "Canela",
    "Torres",
    "Pelotas",
    "Não é possível saber."
   ],
   "ans": "A",
   "comment": "Montando a tabela: Wagner: Gramado e trem; Renata: Pelotas e moto; Bernardo: Torres e ônibus; Vítor: Canela e avião. É a única combinação que atende a todas as pistas.",
   "trap": "Use as pistas que ligam atributos depois das diretas.",
   "n": 26
  },
  {
   "sec": "Três atributos",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Carla, Lívia, Olívia e Isabela pegaram emprestados livros de gêneros diferentes (romance, poesia, contos, teatro), e cada livro tem uma cor de capa diferente (azul, verde, vermelha, branca). Sabe-se que:",
    "• quem pegou o livro de teatro pegou o livro de capa verde;",
    "• quem pegou o livro de contos não pegou o livro de capa vermelha;",
    "• Isabela pegou o livro de contos;",
    "• Lívia não pegou o livro de romance;",
    "• Olívia pegou o livro de capa verde;",
    "• Carla não pegou o livro de capa vermelha;",
    "• quem pegou o livro de romance não pegou o livro de capa branca."
   ],
   "alts": [
    "Carla pegou o livro de contos, de capa azul.",
    "Lívia pegou o livro de romance, de capa vermelha.",
    "Carla pegou o livro de romance, de capa vermelha.",
    "Olívia pegou o livro de teatro, de capa azul.",
    "Lívia pegou o livro de poesia, de capa vermelha."
   ],
   "ans": "E",
   "comment": "Montando a tabela: Carla: romance e azul; Lívia: poesia e vermelha; Olívia: teatro e verde; Isabela: contos e branca. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 27
  },
  {
   "sec": "Três atributos",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Alice, Cecília, Sérgio e Lucas fazem cursos diferentes (inglês, informática, Libras, redação), cada um com aula em um dia diferente (segunda-feira, terça-feira, quinta-feira, sexta-feira). Sabe-se que:",
    "• Lucas não tem aula na segunda-feira;",
    "• Lucas não faz o curso de inglês;",
    "• quem faz o curso de inglês não tem aula na terça-feira;",
    "• Sérgio faz o curso de informática;",
    "• Sérgio não tem aula na sexta-feira;",
    "• Sérgio não tem aula na terça-feira;",
    "• quem faz o curso de Libras tem aula na segunda-feira;",
    "• Cecília não tem aula na sexta-feira."
   ],
   "alts": [
    "Sérgio faz o curso de informática e tem aula na sexta-feira.",
    "Lucas faz o curso de inglês e tem aula na terça-feira.",
    "Alice faz o curso de inglês e tem aula na segunda-feira.",
    "Cecília faz o curso de Libras e tem aula na segunda-feira.",
    "Lucas faz o curso de Libras e tem aula na terça-feira."
   ],
   "ans": "D",
   "comment": "Montando a tabela: Alice: inglês e sexta-feira; Cecília: Libras e segunda-feira; Sérgio: informática e quinta-feira; Lucas: redação e terça-feira. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 28
  },
  {
   "sec": "Três atributos",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, quem trabalha na área de eventos mora no bairro:",
   "stem": [
    "Elisa, Carla, Olívia e Rafael moram em bairros diferentes (Partenon, Menino Deus, Cristal, Sarandi) e trabalham em áreas diferentes da biblioteca (catalogação, atendimento, restauro, eventos). Sabe-se que:",
    "• quem mora no bairro Menino Deus trabalha na área de eventos;",
    "• Elisa mora no bairro Sarandi;",
    "• quem mora no bairro Partenon não trabalha na área de restauro;",
    "• Olívia não mora no bairro Menino Deus;",
    "• quem mora no bairro Partenon não trabalha na área de catalogação;",
    "• Rafael trabalha na área de restauro."
   ],
   "alts": [
    "Cristal",
    "Menino Deus",
    "Sarandi",
    "Partenon",
    "Não é possível saber."
   ],
   "ans": "B",
   "comment": "Montando a tabela: Elisa: Sarandi e catalogação; Carla: Menino Deus e eventos; Olívia: Partenon e atendimento; Rafael: Cristal e restauro. É a única combinação que atende a todas as pistas.",
   "trap": "Use as pistas que ligam atributos depois das diretas.",
   "n": 29
  },
  {
   "sec": "Três atributos",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Bernardo, Paulo, Diego e Felipe moram em bairros diferentes (Centro, Partenon, Cristal, Sarandi) e trabalham em áreas diferentes da biblioteca (catalogação, atendimento, restauro, eventos). Sabe-se que:",
    "• Felipe mora no bairro Cristal;",
    "• Bernardo trabalha na área de eventos;",
    "• Felipe não trabalha na área de restauro;",
    "• quem mora no bairro Partenon não trabalha na área de restauro;",
    "• Diego não mora no bairro Partenon;",
    "• quem mora no bairro Sarandi trabalha na área de eventos;",
    "• quem mora no bairro Partenon não trabalha na área de atendimento."
   ],
   "alts": [
    "Felipe mora no bairro Cristal e trabalha na área de restauro.",
    "Felipe mora no bairro Sarandi e trabalha na área de atendimento.",
    "Felipe mora no bairro Cristal e trabalha na área de atendimento.",
    "Felipe mora no bairro Cristal e trabalha na área de catalogação.",
    "Felipe mora no bairro Centro e trabalha na área de atendimento."
   ],
   "ans": "C",
   "comment": "Montando a tabela: Bernardo: Sarandi e eventos; Paulo: Partenon e catalogação; Diego: Centro e restauro; Felipe: Cristal e atendimento. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 30
  },
  {
   "sec": "Três atributos",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Renata, Júlio, Lívia e Gabriela fazem cursos diferentes (inglês, espanhol, informática, redação), cada um com aula em um dia diferente (segunda-feira, terça-feira, quarta-feira, quinta-feira). Sabe-se que:",
    "• Gabriela não tem aula na terça-feira;",
    "• Lívia faz o curso de redação;",
    "• Renata não faz o curso de espanhol;",
    "• quem faz o curso de informática não tem aula na quinta-feira;",
    "• quem faz o curso de redação tem aula na quarta-feira;",
    "• Renata não faz o curso de informática;",
    "• Júlio tem aula na segunda-feira."
   ],
   "alts": [
    "Lívia faz o curso de redação e tem aula na quarta-feira.",
    "Lívia faz o curso de redação e tem aula na segunda-feira.",
    "Júlio faz o curso de informática e tem aula na quinta-feira.",
    "Lívia faz o curso de informática e tem aula na quarta-feira.",
    "Renata faz o curso de redação e tem aula na terça-feira."
   ],
   "ans": "A",
   "comment": "Montando a tabela: Renata: inglês e terça-feira; Júlio: informática e segunda-feira; Lívia: redação e quarta-feira; Gabriela: espanhol e quinta-feira. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 31
  },
  {
   "sec": "Três atributos",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Hugo, Karen, Isabela e Renata trabalham em setores diferentes (TI, Protocolo, Arquivo, Biblioteca), e cada um usa um equipamento diferente (notebook, tablet, scanner, projetor). Sabe-se que:",
    "• Renata não usa o tablet;",
    "• Karen não trabalha no setor de TI;",
    "• Karen não trabalha no setor de Biblioteca;",
    "• Renata não trabalha no setor de TI;",
    "• Karen não trabalha no setor de Arquivo;",
    "• quem trabalha no setor de Arquivo usa o notebook;",
    "• Renata não usa o notebook;",
    "• Isabela não usa o tablet;",
    "• quem trabalha no setor de Protocolo usa o scanner."
   ],
   "alts": [
    "Renata trabalha no setor de Arquivo e usa o projetor.",
    "Hugo trabalha no setor de TI e usa o projetor.",
    "Karen trabalha no setor de TI e usa o scanner.",
    "Renata trabalha no setor de Biblioteca e usa o projetor.",
    "Hugo trabalha no setor de Arquivo e usa o tablet."
   ],
   "ans": "D",
   "comment": "Montando a tabela: Hugo: TI e tablet; Karen: Protocolo e scanner; Isabela: Arquivo e notebook; Renata: Biblioteca e projetor. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 32
  },
  {
   "sec": "Três atributos",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, quem tem aula na segunda-feira faz o curso de:",
   "stem": [
    "Bruno, Davi, Otávio e Carla fazem cursos diferentes (inglês, espanhol, informática, redação), cada um com aula em um dia diferente (segunda-feira, terça-feira, quarta-feira, sexta-feira). Sabe-se que:",
    "• quem faz o curso de espanhol tem aula na segunda-feira;",
    "• Carla não faz o curso de redação;",
    "• Davi não faz o curso de redação;",
    "• Davi não tem aula na segunda-feira;",
    "• Otávio não faz o curso de espanhol;",
    "• Davi não faz o curso de inglês;",
    "• Carla não faz o curso de espanhol;",
    "• quem faz o curso de informática tem aula na sexta-feira;",
    "• quem faz o curso de inglês tem aula na terça-feira."
   ],
   "alts": [
    "inglês",
    "espanhol",
    "informática",
    "redação",
    "Não é possível saber."
   ],
   "ans": "B",
   "comment": "Montando a tabela: Bruno: espanhol e segunda-feira; Davi: informática e sexta-feira; Otávio: redação e quarta-feira; Carla: inglês e terça-feira. É a única combinação que atende a todas as pistas.",
   "trap": "Use as pistas que ligam atributos depois das diretas.",
   "n": 33
  },
  {
   "sec": "Três atributos",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Wagner, João, Sérgio e Hugo pegaram emprestados livros de gêneros diferentes (romance, poesia, biografia, contos), e cada livro tem uma cor de capa diferente (azul, verde, vermelha, branca). Sabe-se que:",
    "• quem pegou o livro de biografia pegou o livro de capa azul;",
    "• João não pegou o livro de contos;",
    "• quem pegou o livro de romance não pegou o livro de capa branca;",
    "• Hugo não pegou o livro de poesia;",
    "• Sérgio não pegou o livro de contos;",
    "• quem pegou o livro de poesia pegou o livro de capa verde;",
    "• Sérgio não pegou o livro de poesia;",
    "• Hugo não pegou o livro de biografia;",
    "• Hugo não pegou o livro de capa branca."
   ],
   "alts": [
    "Sérgio pegou o livro de biografia, de capa branca.",
    "Hugo pegou o livro de contos, de capa vermelha.",
    "João pegou o livro de biografia, de capa verde.",
    "Wagner pegou o livro de contos, de capa verde.",
    "João pegou o livro de poesia, de capa verde."
   ],
   "ans": "E",
   "comment": "Montando a tabela: Wagner: contos e branca; João: poesia e verde; Sérgio: biografia e azul; Hugo: romance e vermelha. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 34
  },
  {
   "sec": "Três atributos",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, assinale a alternativa correta:",
   "stem": [
    "Tânia, Valéria, Sérgio e Hugo viajaram para cidades diferentes (Torres, Pelotas, Canela, Santa Maria), e cada um usou um meio de transporte diferente (ônibus, carro, avião, trem). Sabe-se que:",
    "• Tânia não foi de avião;",
    "• quem viajou para Santa Maria foi de avião;",
    "• Tânia não foi de ônibus;",
    "• Sérgio não viajou para Santa Maria;",
    "• Sérgio não viajou para Pelotas;",
    "• Tânia não foi de trem;",
    "• quem viajou para Torres não foi de trem;",
    "• quem viajou para Canela foi de carro;",
    "• Valéria não viajou para Pelotas."
   ],
   "alts": [
    "Tânia viajou para Pelotas e foi de carro.",
    "Sérgio viajou para Pelotas e foi de ônibus.",
    "Valéria viajou para Santa Maria e foi de avião.",
    "Sérgio viajou para Canela e foi de ônibus.",
    "Sérgio viajou para Torres e foi de carro."
   ],
   "ans": "C",
   "comment": "Montando a tabela: Tânia: Canela e carro; Valéria: Santa Maria e avião; Sérgio: Torres e ônibus; Hugo: Pelotas e trem. É a única combinação que atende a todas as pistas.",
   "trap": "Basta uma parte errada para descartar a alternativa.",
   "n": 35
  },
  {
   "sec": "Três atributos",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, quem usa o tablet trabalha no setor de:",
   "stem": [
    "Isabela, Estela, Yara e Olívia trabalham em setores diferentes (TI, RH, Protocolo, Biblioteca), e cada um usa um equipamento diferente (notebook, tablet, scanner, projetor). Sabe-se que:",
    "• Isabela não usa o scanner;",
    "• quem trabalha no setor de RH não usa o notebook;",
    "• Isabela não usa o tablet;",
    "• Estela não trabalha no setor de TI;",
    "• quem trabalha no setor de TI usa o scanner;",
    "• quem trabalha no setor de Protocolo usa o tablet;",
    "• Olívia não trabalha no setor de TI;",
    "• Estela não trabalha no setor de RH;",
    "• Isabela não trabalha no setor de RH."
   ],
   "alts": [
    "Biblioteca",
    "Protocolo",
    "RH",
    "TI",
    "Não é possível saber."
   ],
   "ans": "B",
   "comment": "Montando a tabela: Isabela: Biblioteca e notebook; Estela: Protocolo e tablet; Yara: TI e scanner; Olívia: RH e projetor. É a única combinação que atende a todas as pistas.",
   "trap": "Use as pistas que ligam atributos depois das diretas.",
   "n": 36
  },
  {
   "sec": "Ordenação",
   "nivel": "Fácil",
   "cmd": "Quem ocupa a 4ª posição da fila?",
   "stem": [
    "Rafael, Heitor, Davi e Sofia estão em uma fila no balcão de atendimento. Sabe-se que:",
    "• Sofia está à frente de Davi na fila;",
    "• Sofia está à frente de Heitor na fila;",
    "• Sofia não ocupa a 1ª posição da fila;",
    "• Davi não ocupa a 3ª posição da fila."
   ],
   "alts": [
    "Heitor",
    "Rafael",
    "Sofia",
    "Davi",
    "Não é possível saber."
   ],
   "ans": "D",
   "comment": "Montando o esquema: 1ª – Rafael, 2ª – Sofia, 3ª – Heitor, 4ª – Davi. É a única ordem que atende a todas as pistas.",
   "trap": "Comece pelas pistas que fixam ou proíbem uma posição.",
   "n": 37
  },
  {
   "sec": "Ordenação",
   "nivel": "Fácil",
   "cmd": "Quem apresentou na quarta-feira?",
   "stem": [
    "Bruno, Yara, Hugo e Lucas apresentaram seus trabalhos, um por dia, de segunda-feira a quinta-feira, na mesma semana. Sabe-se que:",
    "• Yara apresentou antes de Hugo;",
    "• Hugo apresentou depois de Bruno e antes de Lucas;",
    "• Yara não apresentou na terça-feira."
   ],
   "alts": [
    "Hugo",
    "Yara",
    "Bruno",
    "Lucas",
    "Não é possível saber."
   ],
   "ans": "A",
   "comment": "Montando o esquema: segunda-feira – Yara, terça-feira – Bruno, quarta-feira – Hugo, quinta-feira – Lucas. É a única ordem que atende a todas as pistas.",
   "trap": "Comece pelas pistas que fixam ou restringem um dia.",
   "n": 38
  },
  {
   "sec": "Ordenação",
   "nivel": "Fácil",
   "cmd": "Logo, a ordem de chegada, do primeiro ao último, é:",
   "stem": [
    "Mateus, Heitor, Irene e Tiago participaram de uma corrida, e não houve empates. Sabe-se que:",
    "• Tiago chegou em 3º lugar;",
    "• Heitor chegou depois de Irene e antes de Mateus."
   ],
   "alts": [
    "Tiago, Heitor, Irene e Mateus.",
    "Mateus, Heitor, Tiago e Irene.",
    "Mateus, Heitor, Irene e Tiago.",
    "Tiago, Irene, Heitor e Mateus.",
    "Irene, Heitor, Tiago e Mateus."
   ],
   "ans": "E",
   "comment": "Montando o esquema: 1º – Irene, 2º – Heitor, 3º – Tiago, 4º – Mateus. É a única ordem que atende a todas as pistas.",
   "trap": "\"Antes\" não quer dizer \"logo antes\".",
   "n": 39
  },
  {
   "sec": "Ordenação",
   "nivel": "Fácil",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "Júlio, Sofia, Zeca e Karen têm idades diferentes. Sabe-se que:",
    "• Zeca é mais jovem que Sofia;",
    "• Zeca tem idade entre as de Júlio e Karen;",
    "• Sofia é mais jovem que Karen."
   ],
   "alts": [
    "Júlio, Karen, Zeca e Sofia.",
    "Zeca, Karen, Júlio e Sofia.",
    "Júlio, Zeca, Sofia e Karen.",
    "Karen, Zeca, Sofia e Júlio.",
    "Karen, Júlio, Sofia e Zeca."
   ],
   "ans": "C",
   "comment": "Da mais nova para a mais velha: Júlio, Zeca, Sofia, Karen. É a única ordem que atende a todas as pistas.",
   "trap": "Confira o sentido pedido: da mais nova para a mais velha.",
   "n": 40
  },
  {
   "sec": "Ordenação",
   "nivel": "Fácil",
   "cmd": "Logo, a ordem da fila, do primeiro ao último, é:",
   "stem": [
    "Sofia, Yara, Natália e Tiago estão em uma fila no balcão de atendimento. Sabe-se que:",
    "• Yara está imediatamente atrás de Natália;",
    "• Yara não ocupa a 4ª posição da fila;",
    "• Natália não ocupa a 1ª posição da fila;",
    "• Tiago está à frente de Sofia na fila."
   ],
   "alts": [
    "Natália, Yara, Sofia e Tiago.",
    "Tiago, Natália, Yara e Sofia.",
    "Yara, Tiago, Sofia e Natália.",
    "Sofia, Tiago, Natália e Yara.",
    "Yara, Sofia, Natália e Tiago."
   ],
   "ans": "B",
   "comment": "Montando o esquema: 1ª – Tiago, 2ª – Natália, 3ª – Yara, 4ª – Sofia. É a única ordem que atende a todas as pistas.",
   "trap": "\"Imediatamente atrás\" cola as duas pessoas.",
   "n": 41
  },
  {
   "sec": "Ordenação",
   "nivel": "Fácil",
   "cmd": "Nesse mesmo ano, o dia 26 de julho caiu em:",
   "stem": [
    "Em certo ano, o dia 10 de julho caiu em uma quinta-feira."
   ],
   "alts": [
    "uma terça-feira.",
    "uma quarta-feira.",
    "um sábado.",
    "um domingo.",
    "uma sexta-feira."
   ],
   "ans": "C",
   "comment": "Do dia 10/7 ao dia 26/7 passam-se 16 dias. 16 dividido por 7 deixa resto 2. Quinta-feira + 2 = sábado.",
   "trap": "Conte quantos dias tem cada mês no caminho.",
   "n": 42
  },
  {
   "sec": "Ordenação",
   "nivel": "Médio",
   "cmd": "Quem apresentou na terça-feira?",
   "stem": [
    "Bruno, Rafael, Sérgio, Valéria e Ana apresentaram seus trabalhos, um por dia, de segunda-feira a sexta-feira, na mesma semana. Sabe-se que:",
    "• Ana apresentou no dia imediatamente anterior ao de Rafael;",
    "• Bruno apresentou antes de Valéria;",
    "• Sérgio não apresentou na terça-feira;",
    "• Valéria apresentou depois de Sérgio e antes de Rafael."
   ],
   "alts": [
    "Rafael",
    "Ana",
    "Valéria",
    "Bruno",
    "Sérgio"
   ],
   "ans": "D",
   "comment": "Montando o esquema: segunda-feira – Sérgio, terça-feira – Bruno, quarta-feira – Valéria, quinta-feira – Ana, sexta-feira – Rafael. É a única ordem que atende a todas as pistas.",
   "trap": "Comece pelas pistas que fixam ou restringem um dia.",
   "n": 43
  },
  {
   "sec": "Ordenação",
   "nivel": "Médio",
   "cmd": "Quem ocupa a 4ª posição da fila?",
   "stem": [
    "Sofia, Bruno, Wagner, João e Lívia estão em uma fila no balcão de atendimento. Sabe-se que:",
    "• João está imediatamente atrás de Lívia;",
    "• Sofia está entre Bruno e Wagner na fila;",
    "• Bruno ocupa a 3ª posição da fila;",
    "• Sofia não ocupa a 4ª posição da fila."
   ],
   "alts": [
    "Lívia",
    "Sofia",
    "João",
    "Wagner",
    "Bruno"
   ],
   "ans": "A",
   "comment": "Montando o esquema: 1ª – Wagner, 2ª – Sofia, 3ª – Bruno, 4ª – Lívia, 5ª – João. É a única ordem que atende a todas as pistas.",
   "trap": "\"Imediatamente atrás\" cola as duas pessoas.",
   "n": 44
  },
  {
   "sec": "Ordenação",
   "nivel": "Médio",
   "cmd": "Quem chegou em 5º lugar?",
   "stem": [
    "Wagner, Sofia, Hugo, Carla e Natália participaram de uma corrida, e não houve empates. Sabe-se que:",
    "• Sofia chegou depois de Hugo e antes de Carla;",
    "• Sofia chegou antes de Natália;",
    "• Wagner chegou em 2º lugar;",
    "• Carla não chegou em 4º lugar."
   ],
   "alts": [
    "Wagner",
    "Natália",
    "Hugo",
    "Sofia",
    "Carla"
   ],
   "ans": "E",
   "comment": "Montando o esquema: 1º – Hugo, 2º – Wagner, 3º – Sofia, 4º – Natália, 5º – Carla. É a única ordem que atende a todas as pistas.",
   "trap": "\"Antes\" não quer dizer \"logo antes\".",
   "n": 45
  },
  {
   "sec": "Ordenação",
   "nivel": "Médio",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "Heitor, Rafael, Davi, Olívia e Lucas têm idades diferentes. Sabe-se que:",
    "• Heitor tem idade entre as de Davi e Olívia;",
    "• Davi é mais jovem que Lucas;",
    "• Olívia tem idade entre as de Rafael e Lucas;",
    "• Lucas tem idade entre as de Heitor e Olívia."
   ],
   "alts": [
    "Davi, Heitor, Olívia, Rafael e Lucas.",
    "Davi, Heitor, Lucas, Olívia e Rafael.",
    "Rafael, Lucas, Davi, Heitor e Olívia.",
    "Rafael, Olívia, Lucas, Davi e Heitor.",
    "Lucas, Heitor, Davi, Olívia e Rafael."
   ],
   "ans": "B",
   "comment": "Da mais nova para a mais velha: Davi, Heitor, Lucas, Olívia, Rafael. É a única ordem que atende a todas as pistas.",
   "trap": "Confira o sentido pedido: da mais nova para a mais velha.",
   "n": 46
  },
  {
   "sec": "Ordenação",
   "nivel": "Médio",
   "cmd": "Logo, a ordem das apresentações, do primeiro ao último dia, é:",
   "stem": [
    "Sofia, Nícolas, Paulo, Tiago e Bruno apresentaram seus trabalhos, um por dia, de segunda-feira a sexta-feira, na mesma semana. Sabe-se que:",
    "• Bruno apresentou na quarta-feira;",
    "• Tiago apresentou no dia imediatamente anterior ao de Bruno;",
    "• Paulo apresentou antes de Sofia;",
    "• Bruno apresentou no dia imediatamente anterior ao de Sofia."
   ],
   "alts": [
    "Tiago, Nícolas, Sofia, Bruno e Paulo.",
    "Tiago, Paulo, Sofia, Nícolas e Bruno.",
    "Paulo, Tiago, Bruno, Sofia e Nícolas.",
    "Bruno, Tiago, Nícolas, Paulo e Sofia.",
    "Paulo, Nícolas, Tiago, Bruno e Sofia."
   ],
   "ans": "C",
   "comment": "Montando o esquema: segunda-feira – Paulo, terça-feira – Tiago, quarta-feira – Bruno, quinta-feira – Sofia, sexta-feira – Nícolas. É a única ordem que atende a todas as pistas.",
   "trap": "Comece pelas pistas que fixam ou restringem um dia.",
   "n": 47
  },
  {
   "sec": "Ordenação",
   "nivel": "Médio",
   "cmd": "Nesse mesmo ano, o dia 29 de outubro caiu em:",
   "stem": [
    "Em certo ano, o dia 18 de setembro caiu em uma quinta-feira."
   ],
   "alts": [
    "uma segunda-feira.",
    "um sábado.",
    "uma terça-feira.",
    "uma quarta-feira.",
    "uma sexta-feira."
   ],
   "ans": "D",
   "comment": "Do dia 18/9 ao dia 29/10 passam-se 41 dias. 41 dividido por 7 deixa resto 6. Quinta-feira + 6 = quarta-feira.",
   "trap": "Conte quantos dias tem cada mês no caminho.",
   "n": 48
  },
  {
   "sec": "Ordenação",
   "nivel": "Médio",
   "cmd": "Nesse mesmo ano, o dia 13 de outubro caiu em:",
   "stem": [
    "Em certo ano, o dia 8 de setembro caiu em uma segunda-feira."
   ],
   "alts": [
    "uma segunda-feira.",
    "uma quarta-feira.",
    "uma sexta-feira.",
    "uma terça-feira.",
    "um domingo."
   ],
   "ans": "A",
   "comment": "Do dia 8/9 ao dia 13/10 passam-se 35 dias. 35 dividido por 7 deixa resto 0. Segunda-feira + 0 = segunda-feira.",
   "trap": "Conte quantos dias tem cada mês no caminho.",
   "n": 49
  },
  {
   "sec": "Ordenação",
   "nivel": "Difícil",
   "cmd": "Quem apresentou na quarta-feira?",
   "stem": [
    "Davi, Otávio, Heitor, Paulo e Karen apresentaram seus trabalhos, um por dia, de segunda-feira a sexta-feira, na mesma semana. Sabe-se que:",
    "• Davi apresentou depois de Karen e antes de Otávio;",
    "• Otávio apresentou depois de Davi e antes de Heitor;",
    "• Davi apresentou no dia imediatamente anterior ao de Paulo."
   ],
   "alts": [
    "Davi",
    "Karen",
    "Otávio",
    "Heitor",
    "Paulo"
   ],
   "ans": "E",
   "comment": "Montando o esquema: segunda-feira – Karen, terça-feira – Davi, quarta-feira – Paulo, quinta-feira – Otávio, sexta-feira – Heitor. É a única ordem que atende a todas as pistas.",
   "trap": "Comece pelas pistas que fixam ou restringem um dia.",
   "n": 50
  },
  {
   "sec": "Ordenação",
   "nivel": "Difícil",
   "cmd": "Quem chegou em 2º lugar?",
   "stem": [
    "Giovana, Felipe, Bruno, Renata e Lívia participaram de uma corrida, e não houve empates. Sabe-se que:",
    "• Lívia chegou depois de Renata e antes de Giovana;",
    "• Bruno chegou antes de Giovana;",
    "• Felipe chegou logo depois de Giovana;",
    "• Lívia não chegou em 3º lugar."
   ],
   "alts": [
    "Giovana",
    "Felipe",
    "Renata",
    "Bruno",
    "Lívia"
   ],
   "ans": "E",
   "comment": "Montando o esquema: 1º – Renata, 2º – Lívia, 3º – Bruno, 4º – Giovana, 5º – Felipe. É a única ordem que atende a todas as pistas.",
   "trap": "\"Antes\" não quer dizer \"logo antes\".",
   "n": 51
  },
  {
   "sec": "Ordenação",
   "nivel": "Difícil",
   "cmd": "Quem ocupa a 2ª posição da fila?",
   "stem": [
    "Elisa, Cecília, Priscila, Bernardo e Fábio estão em uma fila no balcão de atendimento. Sabe-se que:",
    "• Fábio está à frente de Cecília na fila;",
    "• Priscila está entre Elisa e Cecília na fila;",
    "• Elisa está à frente de Fábio na fila;",
    "• Elisa está entre Cecília e Bernardo na fila;",
    "• Fábio está entre Priscila e Bernardo na fila."
   ],
   "alts": [
    "Cecília",
    "Fábio",
    "Bernardo",
    "Elisa",
    "Priscila"
   ],
   "ans": "D",
   "comment": "Montando o esquema: 1ª – Bernardo, 2ª – Elisa, 3ª – Fábio, 4ª – Priscila, 5ª – Cecília. É a única ordem que atende a todas as pistas.",
   "trap": "Comece pelas pistas que fixam ou proíbem uma posição.",
   "n": 52
  },
  {
   "sec": "Ordenação",
   "nivel": "Difícil",
   "cmd": "Quem apresentou na segunda-feira?",
   "stem": [
    "Hugo, Felipe, Natália, Marina, Olívia e Gabriela apresentaram seus trabalhos, um por dia, de segunda-feira a sábado, na mesma semana. Sabe-se que:",
    "• Natália apresentou depois de Felipe e antes de Olívia;",
    "• Hugo apresentou no dia imediatamente anterior ao de Marina;",
    "• Hugo apresentou depois de Gabriela e antes de Olívia;",
    "• Gabriela apresentou depois de Natália e antes de Hugo."
   ],
   "alts": [
    "Felipe",
    "Natália",
    "Marina",
    "Gabriela",
    "Hugo"
   ],
   "ans": "A",
   "comment": "Montando o esquema: segunda-feira – Felipe, terça-feira – Natália, quarta-feira – Gabriela, quinta-feira – Hugo, sexta-feira – Marina, sábado – Olívia. É a única ordem que atende a todas as pistas.",
   "trap": "Comece pelas pistas que fixam ou restringem um dia.",
   "n": 53
  },
  {
   "sec": "Ordenação",
   "nivel": "Difícil",
   "cmd": "Nesse mesmo ano, o dia 26 de setembro caiu em:",
   "stem": [
    "Em certo ano, o dia 15 de junho caiu em um domingo."
   ],
   "alts": [
    "um domingo.",
    "uma sexta-feira.",
    "uma terça-feira.",
    "um sábado.",
    "uma segunda-feira."
   ],
   "ans": "B",
   "comment": "Do dia 15/6 ao dia 26/9 passam-se 103 dias. 103 dividido por 7 deixa resto 5. Domingo + 5 = sexta-feira.",
   "trap": "Conte quantos dias tem cada mês no caminho.",
   "n": 54
  },
  {
   "sec": "Posição",
   "nivel": "Fácil",
   "cmd": "Quem está na 4ª cadeira, contando da esquerda?",
   "stem": [
    "Sérgio, Tiago, Gabriela e Diego estão sentados lado a lado em uma fileira de 4 cadeiras, todos olhando para o palco. A esquerda e a direita são as de quem está sentado. Sabe-se que:",
    "• Tiago está entre Gabriela e Diego;",
    "• Diego não está na 1ª cadeira, contando da esquerda;",
    "• Sérgio está na 2ª cadeira, contando da esquerda."
   ],
   "alts": [
    "Tiago",
    "Gabriela",
    "Diego",
    "Sérgio",
    "Não é possível saber."
   ],
   "ans": "C",
   "comment": "Montando o esquema: 1ª – Gabriela, 2ª – Sérgio, 3ª – Tiago, 4ª – Diego. É a única ordem que atende a todas as pistas.",
   "trap": "A esquerda é a de quem está sentado.",
   "n": 55
  },
  {
   "sec": "Posição",
   "nivel": "Fácil",
   "cmd": "Quem mora no 3º andar?",
   "stem": [
    "Em um prédio de 4 andares mora uma pessoa por andar: Cecília, Giovana, Natália e Vítor. Sabe-se que:",
    "• Vítor mora acima de Cecília e abaixo de Natália;",
    "• Cecília e Vítor moram em andares vizinhos;",
    "• Vítor mora acima de Giovana e abaixo de Natália."
   ],
   "alts": [
    "Cecília",
    "Vítor",
    "Giovana",
    "Natália",
    "Não é possível saber."
   ],
   "ans": "B",
   "comment": "Montando o esquema: 1º – Giovana, 2º – Cecília, 3º – Vítor, 4º – Natália. É a única ordem que atende a todas as pistas.",
   "trap": "\"Imediatamente abaixo\" quer dizer andares vizinhos.",
   "n": 56
  },
  {
   "sec": "Posição",
   "nivel": "Fácil",
   "cmd": "Logo, a ordem dessas pessoas, da esquerda para a direita, é:",
   "stem": [
    "Diego, Yara, João e Heitor estão sentados lado a lado em uma fileira de 4 cadeiras, todos olhando para o palco. A esquerda e a direita são as de quem está sentado. Sabe-se que:",
    "• João está na 3ª cadeira, contando da esquerda;",
    "• Yara está entre João e Heitor."
   ],
   "alts": [
    "Heitor, João, Diego e Yara.",
    "Diego, Heitor, João e Yara.",
    "Heitor, Yara, João e Diego.",
    "João, Diego, Heitor e Yara.",
    "Diego, Yara, João e Heitor."
   ],
   "ans": "C",
   "comment": "Montando o esquema: 1ª – Heitor, 2ª – Yara, 3ª – João, 4ª – Diego. É a única ordem que atende a todas as pistas.",
   "trap": "A esquerda é a de quem está sentado.",
   "n": 57
  },
  {
   "sec": "Posição",
   "nivel": "Fácil",
   "cmd": "Logo, as pessoas, do 1º ao último andar, são:",
   "stem": [
    "Em um prédio de 4 andares mora uma pessoa por andar: Hugo, Giovana, Lívia e Karen. Sabe-se que:",
    "• Karen mora no 3º andar;",
    "• Karen mora no andar imediatamente abaixo do de Hugo;",
    "• Lívia e Karen não moram em andares vizinhos."
   ],
   "alts": [
    "Lívia, Giovana, Karen e Hugo.",
    "Giovana, Hugo, Lívia e Karen.",
    "Hugo, Lívia, Karen e Giovana.",
    "Lívia, Giovana, Hugo e Karen.",
    "Hugo, Lívia, Giovana e Karen."
   ],
   "ans": "A",
   "comment": "Montando o esquema: 1º – Lívia, 2º – Giovana, 3º – Karen, 4º – Hugo. É a única ordem que atende a todas as pistas.",
   "trap": "\"Imediatamente abaixo\" quer dizer andares vizinhos.",
   "n": 58
  },
  {
   "sec": "Posição",
   "nivel": "Fácil",
   "cmd": "Ao final, Tiago está de frente para o:",
   "stem": [
    "Tiago está de frente para o sul. Em seguida, gira 90° para a direita, depois gira 180°."
   ],
   "alts": [
    "norte.",
    "oeste.",
    "nordeste.",
    "leste.",
    "sul."
   ],
   "ans": "D",
   "comment": "Sul → oeste → leste. Girar para a direita é avançar no sentido N → L → S → O.",
   "trap": "Faça um giro de cada vez. 270° para um lado = 90° para o outro.",
   "n": 59
  },
  {
   "sec": "Posição",
   "nivel": "Fácil",
   "cmd": "Ao final, Lucas está de frente para o:",
   "stem": [
    "Lucas está de frente para o leste. Em seguida, gira 180°, depois gira 90° para a esquerda."
   ],
   "alts": [
    "norte.",
    "oeste.",
    "leste.",
    "nordeste.",
    "sul."
   ],
   "ans": "E",
   "comment": "Leste → oeste → sul. Girar para a direita é avançar no sentido N → L → S → O.",
   "trap": "Faça um giro de cada vez. 270° para um lado = 90° para o outro.",
   "n": 60
  },
  {
   "sec": "Posição",
   "nivel": "Médio",
   "cmd": "Quem está na 3ª cadeira, contando da esquerda?",
   "stem": [
    "Natália, Lucas, Marina, Carla e Irene estão sentados lado a lado em uma fileira de 5 cadeiras, todos olhando para o palco. A esquerda e a direita são as de quem está sentado. Sabe-se que:",
    "• Natália não está ao lado de Carla;",
    "• Natália está entre Lucas e Carla;",
    "• Lucas está entre Marina e Irene;",
    "• Lucas não está ao lado de Marina;",
    "• Irene está à esquerda de Marina."
   ],
   "alts": [
    "Irene",
    "Marina",
    "Natália",
    "Carla",
    "Lucas"
   ],
   "ans": "C",
   "comment": "Montando o esquema: 1ª – Irene, 2ª – Lucas, 3ª – Natália, 4ª – Marina, 5ª – Carla. É a única ordem que atende a todas as pistas.",
   "trap": "A esquerda é a de quem está sentado.",
   "n": 61
  },
  {
   "sec": "Posição",
   "nivel": "Médio",
   "cmd": "Quem mora no 1º andar?",
   "stem": [
    "Em um prédio de 5 andares mora uma pessoa por andar: Davi, Lívia, Wagner, Ana e Natália. Sabe-se que:",
    "• Lívia mora no 2º andar;",
    "• Ana mora abaixo de Lívia;",
    "• Davi mora acima de Ana e abaixo de Wagner;",
    "• Davi e Lívia não moram em andares vizinhos."
   ],
   "alts": [
    "Ana",
    "Wagner",
    "Lívia",
    "Natália",
    "Davi"
   ],
   "ans": "A",
   "comment": "Montando o esquema: 1º – Ana, 2º – Lívia, 3º – Natália, 4º – Davi, 5º – Wagner. É a única ordem que atende a todas as pistas.",
   "trap": "\"Imediatamente abaixo\" quer dizer andares vizinhos.",
   "n": 62
  },
  {
   "sec": "Posição",
   "nivel": "Médio",
   "cmd": "Quem está imediatamente à direita de Tânia?",
   "stem": [
    "Lucas, Wagner, Tânia, Yara e Cecília estão sentados lado a lado em uma fileira de 5 cadeiras, todos olhando para o palco. A esquerda e a direita são as de quem está sentado. Sabe-se que:",
    "• Tânia está ao lado de Yara;",
    "• Wagner está na 5ª cadeira, contando da esquerda;",
    "• Wagner está ao lado de Yara;",
    "• Lucas está à esquerda de Cecília."
   ],
   "alts": [
    "Wagner",
    "Yara",
    "Cecília",
    "Lucas",
    "Ninguém, pois essa pessoa está na ponta direita."
   ],
   "ans": "B",
   "comment": "Montando o esquema: 1ª – Lucas, 2ª – Cecília, 3ª – Tânia, 4ª – Yara, 5ª – Wagner. É a única ordem que atende a todas as pistas.",
   "trap": "A esquerda é a de quem está sentado.",
   "n": 63
  },
  {
   "sec": "Posição",
   "nivel": "Médio",
   "cmd": "Quem está imediatamente à direita de Diego?",
   "stem": [
    "Olívia, Heitor, Diego, Bruno, Sofia e Isabela estão sentados em uma mesa redonda com 6 lugares igualmente espaçados, todos olhando para o centro. A direita de cada um é a de quem está sentado. Sabe-se que:",
    "• Diego está imediatamente à direita de Olívia;",
    "• Heitor está imediatamente à direita de Sofia;",
    "• Heitor está em frente a Isabela."
   ],
   "alts": [
    "Bruno",
    "Olívia",
    "Heitor",
    "Sofia",
    "Isabela"
   ],
   "ans": "E",
   "comment": "Fixando Olívia em um lugar e seguindo para a direita de cada pessoa (sentido anti-horário visto de cima), a mesa fica: Olívia, Diego, Isabela, Bruno, Sofia, Heitor. É a única arrumação que atende a todas as pistas.",
   "trap": "Em mesa de seis lugares, \"em frente\" é o terceiro lugar a partir de cada pessoa.",
   "n": 64
  },
  {
   "sec": "Posição",
   "nivel": "Médio",
   "cmd": "Quem está imediatamente à direita de Alice?",
   "stem": [
    "Sofia, Bernardo, Carla, Tânia, Alice e Otávio estão sentados em uma mesa redonda com 6 lugares igualmente espaçados, todos olhando para o centro. A direita de cada um é a de quem está sentado. Sabe-se que:",
    "• Carla está imediatamente à direita de Sofia;",
    "• Alice não está ao lado de Otávio;",
    "• Sofia está ao lado de Tânia;",
    "• Tânia está em frente a Alice."
   ],
   "alts": [
    "Carla",
    "Sofia",
    "Tânia",
    "Bernardo",
    "Otávio"
   ],
   "ans": "D",
   "comment": "Fixando Sofia em um lugar e seguindo para a direita de cada pessoa (sentido anti-horário visto de cima), a mesa fica: Sofia, Carla, Alice, Bernardo, Otávio, Tânia. É a única arrumação que atende a todas as pistas.",
   "trap": "Em mesa de seis lugares, \"em frente\" é o terceiro lugar a partir de cada pessoa.",
   "n": 65
  },
  {
   "sec": "Posição",
   "nivel": "Médio",
   "cmd": "Ao final, Ana está de frente para o:",
   "stem": [
    "Ana está de frente para o leste. Em seguida, gira 90° para a direita, depois gira 90° para a esquerda, depois gira 90° para a direita."
   ],
   "alts": [
    "nordeste.",
    "sul.",
    "leste.",
    "norte.",
    "oeste."
   ],
   "ans": "B",
   "comment": "Leste → sul → leste → sul. Girar para a direita é avançar no sentido N → L → S → O.",
   "trap": "Faça um giro de cada vez. 270° para um lado = 90° para o outro.",
   "n": 66
  },
  {
   "sec": "Posição",
   "nivel": "Médio",
   "cmd": "Ao final, Irene está de frente para o:",
   "stem": [
    "Irene está de frente para o oeste. Em seguida, gira 180°, depois gira 90° para a esquerda, depois gira 90° para a esquerda, depois gira 90° para a esquerda."
   ],
   "alts": [
    "norte.",
    "leste.",
    "sul.",
    "oeste.",
    "nordeste."
   ],
   "ans": "C",
   "comment": "Oeste → leste → norte → oeste → sul. Girar para a direita é avançar no sentido N → L → S → O.",
   "trap": "Faça um giro de cada vez. 270° para um lado = 90° para o outro.",
   "n": 67
  },
  {
   "sec": "Posição",
   "nivel": "Difícil",
   "cmd": "Quem está imediatamente à direita de Diego?",
   "stem": [
    "Hugo, Vítor, Elisa, Renata e Diego estão sentados lado a lado em uma fileira de 5 cadeiras, todos olhando para o palco. A esquerda e a direita são as de quem está sentado. Sabe-se que:",
    "• Hugo está ao lado de Elisa;",
    "• Elisa está em uma das pontas;",
    "• Vítor está entre Hugo e Renata;",
    "• Renata está imediatamente à esquerda de Vítor;",
    "• Diego está entre Vítor e Elisa."
   ],
   "alts": [
    "Elisa",
    "Renata",
    "Vítor",
    "Hugo",
    "Ninguém, pois essa pessoa está na ponta direita."
   ],
   "ans": "D",
   "comment": "Montando o esquema: 1ª – Renata, 2ª – Vítor, 3ª – Diego, 4ª – Hugo, 5ª – Elisa. É a única ordem que atende a todas as pistas.",
   "trap": "A esquerda é a de quem está sentado.",
   "n": 68
  },
  {
   "sec": "Posição",
   "nivel": "Difícil",
   "cmd": "Quem mora no 4º andar?",
   "stem": [
    "Em um prédio de 5 andares mora uma pessoa por andar: Fábio, Irene, Natália, Lucas e Diego. Sabe-se que:",
    "• Natália mora abaixo de Diego;",
    "• Lucas mora no andar imediatamente abaixo do de Irene;",
    "• Lucas mora abaixo de Diego;",
    "• Fábio e Natália não moram em andares vizinhos;",
    "• Natália e Lucas não moram em andares vizinhos;",
    "• Natália não mora no 3º andar."
   ],
   "alts": [
    "Natália",
    "Irene",
    "Diego",
    "Lucas",
    "Fábio"
   ],
   "ans": "A",
   "comment": "Montando o esquema: 1º – Fábio, 2º – Lucas, 3º – Irene, 4º – Natália, 5º – Diego. É a única ordem que atende a todas as pistas.",
   "trap": "\"Imediatamente abaixo\" quer dizer andares vizinhos.",
   "n": 69
  },
  {
   "sec": "Posição",
   "nivel": "Difícil",
   "cmd": "Quem está imediatamente à direita de Sérgio?",
   "stem": [
    "Cecília, Natália, Olívia, Paulo, Sérgio e Fábio estão sentados em uma mesa redonda com 6 lugares igualmente espaçados, todos olhando para o centro. A direita de cada um é a de quem está sentado. Sabe-se que:",
    "• Paulo está ao lado de Sérgio;",
    "• Natália está imediatamente à direita de Paulo;",
    "• Natália está ao lado de Olívia;",
    "• Cecília está ao lado de Sérgio."
   ],
   "alts": [
    "Fábio",
    "Olívia",
    "Cecília",
    "Natália",
    "Paulo"
   ],
   "ans": "E",
   "comment": "Fixando Cecília em um lugar e seguindo para a direita de cada pessoa (sentido anti-horário visto de cima), a mesa fica: Cecília, Sérgio, Paulo, Natália, Olívia, Fábio. É a única arrumação que atende a todas as pistas.",
   "trap": "Em mesa de seis lugares, \"em frente\" é o terceiro lugar a partir de cada pessoa.",
   "n": 70
  },
  {
   "sec": "Posição",
   "nivel": "Difícil",
   "cmd": "Quem está em frente a Estela?",
   "stem": [
    "Davi, Júlio, Marina, Alice, Estela e Gabriela estão sentados em uma mesa redonda com 6 lugares igualmente espaçados, todos olhando para o centro. A direita de cada um é a de quem está sentado. Sabe-se que:",
    "• Davi não está ao lado de Gabriela;",
    "• Marina está imediatamente à direita de Davi;",
    "• Estela não está ao lado de Gabriela;",
    "• Júlio não está ao lado de Estela;",
    "• Gabriela está imediatamente à direita de Júlio."
   ],
   "alts": [
    "Alice",
    "Marina",
    "Júlio",
    "Davi",
    "Gabriela"
   ],
   "ans": "C",
   "comment": "Fixando Davi em um lugar e seguindo para a direita de cada pessoa (sentido anti-horário visto de cima), a mesa fica: Davi, Marina, Júlio, Gabriela, Alice, Estela. É a única arrumação que atende a todas as pistas.",
   "trap": "Em mesa de seis lugares, \"em frente\" é o terceiro lugar a partir de cada pessoa.",
   "n": 71
  },
  {
   "sec": "Posição",
   "nivel": "Difícil",
   "cmd": "Ao final, Fábio está de frente para o:",
   "stem": [
    "Fábio está de frente para o oeste. Em seguida, gira 90° para a esquerda, depois gira 270° para a esquerda, depois gira 90° para a esquerda, depois gira 90° para a direita."
   ],
   "alts": [
    "nordeste.",
    "leste.",
    "norte.",
    "oeste.",
    "sul."
   ],
   "ans": "D",
   "comment": "Oeste → sul → oeste → sul → oeste. Girar para a direita é avançar no sentido N → L → S → O.",
   "trap": "Faça um giro de cada vez. 270° para um lado = 90° para o outro.",
   "n": 72
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Fácil",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "João, Ana e Estela têm idades diferentes. Das afirmações a seguir, apenas uma é verdadeira:",
    "I. João tem mais idade que Estela.",
    "II. Ana tem mais idade que Estela.",
    "III. João é a pessoa mais velha."
   ],
   "alts": [
    "Ana, João e Estela.",
    "Estela, Ana e João.",
    "Ana, Estela e João.",
    "João, Ana e Estela.",
    "João, Estela e Ana."
   ],
   "ans": "E",
   "comment": "Testando as ordens possíveis, só em uma delas exatamente uma afirmação é verdadeira (a II): da mais nova para a mais velha, João, Estela e Ana.",
   "trap": "Teste cada afirmação como a única verdadeira e veja qual não gera contradição.",
   "n": 73
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, quem esqueceu o guarda-chuva?",
   "stem": [
    "Entre Sofia, Elisa, Priscila e Hugo, apenas uma pessoa esqueceu o guarda-chuva na recepção. Ouvidos, eles disseram:",
    "Sofia: \"Foi Priscila.\"",
    "Elisa: \"Não foi Sofia.\"",
    "Priscila: \"Hugo está mentindo.\"",
    "Hugo: \"Não fui eu.\"",
    "Sabe-se que apenas um deles mentiu."
   ],
   "alts": [
    "Elisa",
    "Priscila",
    "Sofia",
    "Hugo",
    "Não é possível saber."
   ],
   "ans": "B",
   "comment": "Supondo que foi Priscila: dizem a verdade Sofia, Elisa e Hugo; mente Priscila. Testando cada uma das outras pessoas como responsável, o número de mentirosos nunca fica igual ao do enunciado.",
   "trap": "Procure duas falas contraditórias: uma delas é verdadeira e a outra é falsa.",
   "n": 74
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Fácil",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "Felipe, Davi e Olívia têm idades diferentes. Das afirmações a seguir, apenas uma é verdadeira:",
    "I. Olívia é a pessoa mais nova.",
    "II. Felipe não é a pessoa mais velha.",
    "III. Davi não é a pessoa mais nova."
   ],
   "alts": [
    "Davi, Felipe e Olívia.",
    "Felipe, Davi e Olívia.",
    "Davi, Olívia e Felipe.",
    "Olívia, Felipe e Davi.",
    "Felipe, Olívia e Davi."
   ],
   "ans": "A",
   "comment": "Testando as ordens possíveis, só em uma delas exatamente uma afirmação é verdadeira (a II): da mais nova para a mais velha, Davi, Felipe e Olívia.",
   "trap": "Teste cada afirmação como a única verdadeira e veja qual não gera contradição.",
   "n": 75
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, quem pegou a chave da sala?",
   "stem": [
    "Entre Heitor, Felipe, Nícolas e Lívia, apenas uma pessoa pegou a chave da sala. Ouvidos, eles disseram:",
    "Heitor: \"Foi Felipe.\"",
    "Felipe: \"Foi Heitor.\"",
    "Nícolas: \"Não fui eu.\"",
    "Lívia: \"Foi Felipe.\"",
    "Sabe-se que apenas um deles mentiu."
   ],
   "alts": [
    "Lívia",
    "Nícolas",
    "Felipe",
    "Heitor",
    "Não é possível saber."
   ],
   "ans": "C",
   "comment": "Supondo que foi Felipe: dizem a verdade Heitor, Nícolas e Lívia; mente Felipe. Testando cada uma das outras pessoas como responsável, o número de mentirosos nunca fica igual ao do enunciado.",
   "trap": "Procure duas falas contraditórias: uma delas é verdadeira e a outra é falsa.",
   "n": 76
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Fácil",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "Nícolas, Tiago e Elisa têm idades diferentes. Das afirmações a seguir, apenas uma é verdadeira:",
    "I. Tiago é a pessoa mais velha.",
    "II. Tiago não é a pessoa mais nova.",
    "III. Nícolas é a pessoa mais nova."
   ],
   "alts": [
    "Elisa, Tiago e Nícolas.",
    "Nícolas, Tiago e Elisa.",
    "Tiago, Nícolas e Elisa.",
    "Nícolas, Elisa e Tiago.",
    "Tiago, Elisa e Nícolas."
   ],
   "ans": "A",
   "comment": "Testando as ordens possíveis, só em uma delas exatamente uma afirmação é verdadeira (a II): da mais nova para a mais velha, Elisa, Tiago e Nícolas.",
   "trap": "Teste cada afirmação como a única verdadeira e veja qual não gera contradição.",
   "n": 77
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Fácil",
   "cmd": "Com base nessas informações, quem comeu o último pedaço de bolo?",
   "stem": [
    "Entre Gabriela, Renata, João e Zeca, apenas uma pessoa comeu o último pedaço de bolo. Ouvidos, eles disseram:",
    "Gabriela: \"Renata está mentindo.\"",
    "Renata: \"Foi Gabriela.\"",
    "João: \"Não foi Zeca.\"",
    "Zeca: \"Não fui eu.\"",
    "Sabe-se que apenas um deles disse a verdade."
   ],
   "alts": [
    "Renata",
    "Gabriela",
    "João",
    "Zeca",
    "Não é possível saber."
   ],
   "ans": "D",
   "comment": "Supondo que foi Zeca: diz a verdade Gabriela; mentem Renata, João e Zeca. Testando cada uma das outras pessoas como responsável, o número de mentirosos nunca fica igual ao do enunciado.",
   "trap": "Procure duas falas contraditórias: uma delas é verdadeira e a outra é falsa.",
   "n": 78
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Médio",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "Estela, Vítor e Fábio têm idades diferentes. Das afirmações a seguir, apenas uma é verdadeira:",
    "I. Vítor tem mais idade que Fábio.",
    "II. Fábio não é a pessoa mais velha.",
    "III. Fábio é a pessoa mais nova."
   ],
   "alts": [
    "Estela, Vítor e Fábio.",
    "Fábio, Estela e Vítor.",
    "Vítor, Estela e Fábio.",
    "Estela, Fábio e Vítor.",
    "Vítor, Fábio e Estela."
   ],
   "ans": "E",
   "comment": "Testando as ordens possíveis, só em uma delas exatamente uma afirmação é verdadeira (a II): da mais nova para a mais velha, Vítor, Fábio e Estela.",
   "trap": "Teste cada afirmação como a única verdadeira e veja qual não gera contradição.",
   "n": 79
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, quem esqueceu o guarda-chuva?",
   "stem": [
    "Entre Giovana, Fábio, Yara, Otávio e Carla, apenas uma pessoa esqueceu o guarda-chuva na recepção. Ouvidos, eles disseram:",
    "Giovana: \"Não fui eu.\"",
    "Fábio: \"Não foi Yara.\"",
    "Yara: \"Foi Otávio.\"",
    "Otávio: \"Carla está mentindo.\"",
    "Carla: \"Foi Otávio.\"",
    "Sabe-se que apenas um deles mentiu."
   ],
   "alts": [
    "Giovana",
    "Otávio",
    "Yara",
    "Carla",
    "Fábio"
   ],
   "ans": "B",
   "comment": "Supondo que foi Otávio: dizem a verdade Giovana, Fábio, Yara e Carla; mente Otávio. Testando cada uma das outras pessoas como responsável, o número de mentirosos nunca fica igual ao do enunciado.",
   "trap": "Procure duas falas contraditórias: uma delas é verdadeira e a outra é falsa.",
   "n": 80
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Médio",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "Sofia, Davi, Hugo e Irene têm idades diferentes. Das afirmações a seguir, apenas uma é verdadeira:",
    "I. Hugo tem mais idade que Irene.",
    "II. Davi não é a pessoa mais velha.",
    "III. Davi tem mais idade que Sofia.",
    "IV. Sofia não é a pessoa mais nova."
   ],
   "alts": [
    "Davi, Sofia, Irene e Hugo.",
    "Davi, Irene, Sofia e Hugo.",
    "Sofia, Irene, Hugo e Davi.",
    "Davi, Hugo, Sofia e Irene.",
    "Sofia, Hugo, Irene e Davi."
   ],
   "ans": "E",
   "comment": "Testando as ordens possíveis, só em uma delas exatamente uma afirmação é verdadeira (a III): da mais nova para a mais velha, Sofia, Hugo, Irene e Davi.",
   "trap": "Teste cada afirmação como a única verdadeira e veja qual não gera contradição.",
   "n": 81
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, quem deixou o livro fora da estante?",
   "stem": [
    "Entre Felipe, Lucas, Alice, João e Elisa, apenas uma pessoa deixou o livro fora da estante. Ouvidos, eles disseram:",
    "Felipe: \"Foi Elisa.\"",
    "Lucas: \"Foi Elisa.\"",
    "Alice: \"Não foi Elisa.\"",
    "João: \"Foi Felipe.\"",
    "Elisa: \"Não foi Lucas.\"",
    "Sabe-se que apenas um deles disse a verdade."
   ],
   "alts": [
    "João",
    "Elisa",
    "Alice",
    "Lucas",
    "Felipe"
   ],
   "ans": "D",
   "comment": "Supondo que foi Lucas: diz a verdade Alice; mentem Felipe, Lucas, João e Elisa. Testando cada uma das outras pessoas como responsável, o número de mentirosos nunca fica igual ao do enunciado.",
   "trap": "Procure duas falas contraditórias: uma delas é verdadeira e a outra é falsa.",
   "n": 82
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Médio",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "Nícolas, Karen, Wagner e Isabela têm idades diferentes. Das afirmações a seguir, apenas uma é verdadeira:",
    "I. Wagner tem mais idade que Isabela.",
    "II. Karen tem mais idade que Nícolas.",
    "III. Karen não é a pessoa mais velha.",
    "IV. Nícolas não é a pessoa mais nova."
   ],
   "alts": [
    "Nícolas, Wagner, Isabela e Karen.",
    "Nícolas, Wagner, Karen e Isabela.",
    "Wagner, Isabela, Nícolas e Karen.",
    "Wagner, Nícolas, Isabela e Karen.",
    "Nícolas, Karen, Wagner e Isabela."
   ],
   "ans": "A",
   "comment": "Testando as ordens possíveis, só em uma delas exatamente uma afirmação é verdadeira (a II): da mais nova para a mais velha, Nícolas, Wagner, Isabela e Karen.",
   "trap": "Teste cada afirmação como a única verdadeira e veja qual não gera contradição.",
   "n": 83
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Médio",
   "cmd": "Com base nessas informações, quem esqueceu o guarda-chuva?",
   "stem": [
    "Entre Isabela, João, Diego e Yara, apenas uma pessoa esqueceu o guarda-chuva na recepção. Ouvidos, eles disseram:",
    "Isabela: \"Foi Yara.\"",
    "João: \"Não foi Diego.\"",
    "Diego: \"Foi João.\"",
    "Yara: \"Não fui eu.\"",
    "Sabe-se que apenas um deles mentiu."
   ],
   "alts": [
    "Diego",
    "Isabela",
    "João",
    "Yara",
    "Não é possível saber."
   ],
   "ans": "C",
   "comment": "Supondo que foi João: dizem a verdade João, Diego e Yara; mente Isabela. Testando cada uma das outras pessoas como responsável, o número de mentirosos nunca fica igual ao do enunciado.",
   "trap": "Procure duas falas contraditórias: uma delas é verdadeira e a outra é falsa.",
   "n": 84
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Médio",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "Sofia, Hugo, Isabela e Valéria têm idades diferentes. Das afirmações a seguir, apenas uma é verdadeira:",
    "I. Isabela não é a pessoa mais velha.",
    "II. Hugo tem mais idade que Sofia.",
    "III. Valéria tem mais idade que Hugo.",
    "IV. Hugo não é a pessoa mais velha."
   ],
   "alts": [
    "Isabela, Valéria, Hugo e Sofia.",
    "Valéria, Hugo, Sofia e Isabela.",
    "Hugo, Valéria, Sofia e Isabela.",
    "Isabela, Sofia, Valéria e Hugo.",
    "Valéria, Sofia, Hugo e Isabela."
   ],
   "ans": "B",
   "comment": "Testando as ordens possíveis, só em uma delas exatamente uma afirmação é verdadeira (a IV): da mais nova para a mais velha, Valéria, Hugo, Sofia e Isabela.",
   "trap": "Teste cada afirmação como a única verdadeira e veja qual não gera contradição.",
   "n": 85
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Difícil",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "Tânia, Estela, João e Renata têm idades diferentes. Das afirmações a seguir, apenas uma é verdadeira:",
    "I. João tem mais idade que Renata.",
    "II. João é a pessoa mais nova.",
    "III. João não é a pessoa mais velha.",
    "IV. Estela não é a pessoa mais velha."
   ],
   "alts": [
    "Renata, Tânia, Estela e João.",
    "Estela, João, Tânia e Renata.",
    "João, Estela, Renata e Tânia.",
    "Tânia, João, Renata e Estela.",
    "Estela, Tânia, João e Renata."
   ],
   "ans": "D",
   "comment": "Testando as ordens possíveis, só em uma delas exatamente uma afirmação é verdadeira (a III): da mais nova para a mais velha, Tânia, João, Renata e Estela.",
   "trap": "Teste cada afirmação como a única verdadeira e veja qual não gera contradição.",
   "n": 86
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, quem deixou o livro fora da estante?",
   "stem": [
    "Entre Júlio, Olívia, Rafael, Alice e Lucas, apenas uma pessoa deixou o livro fora da estante. Ouvidos, eles disseram:",
    "Júlio: \"Foi Rafael.\"",
    "Olívia: \"Não fui eu.\"",
    "Rafael: \"Foi Júlio.\"",
    "Alice: \"Foi Rafael.\"",
    "Lucas: \"Rafael está mentindo.\"",
    "Sabe-se que apenas um deles disse a verdade."
   ],
   "alts": [
    "Rafael",
    "Júlio",
    "Lucas",
    "Alice",
    "Olívia"
   ],
   "ans": "E",
   "comment": "Supondo que foi Olívia: diz a verdade Lucas; mentem Júlio, Olívia, Rafael e Alice. Testando cada uma das outras pessoas como responsável, o número de mentirosos nunca fica igual ao do enunciado.",
   "trap": "Procure duas falas contraditórias: uma delas é verdadeira e a outra é falsa.",
   "n": 87
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Difícil",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "Yara, Sérgio, Diego e Priscila têm idades diferentes. Das afirmações a seguir, apenas uma é verdadeira:",
    "I. Sérgio tem mais idade que Diego.",
    "II. Yara tem mais idade que Sérgio.",
    "III. Priscila não é a pessoa mais velha.",
    "IV. Sérgio não é a pessoa mais velha."
   ],
   "alts": [
    "Yara, Priscila, Sérgio e Diego.",
    "Yara, Sérgio, Diego e Priscila.",
    "Priscila, Diego, Sérgio e Yara.",
    "Priscila, Yara, Diego e Sérgio.",
    "Priscila, Yara, Sérgio e Diego."
   ],
   "ans": "B",
   "comment": "Testando as ordens possíveis, só em uma delas exatamente uma afirmação é verdadeira (a IV): da mais nova para a mais velha, Yara, Sérgio, Diego e Priscila.",
   "trap": "Teste cada afirmação como a única verdadeira e veja qual não gera contradição.",
   "n": 88
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Difícil",
   "cmd": "Com base nessas informações, quem esqueceu o guarda-chuva?",
   "stem": [
    "Entre Lívia, João, Felipe, Bernardo e Olívia, apenas uma pessoa esqueceu o guarda-chuva na recepção. Ouvidos, eles disseram:",
    "Lívia: \"Foi Felipe.\"",
    "João: \"Não foi Felipe.\"",
    "Felipe: \"Não fui eu.\"",
    "Bernardo: \"Não foi Felipe.\"",
    "Olívia: \"Não fui eu.\"",
    "Sabe-se que exatamente dois deles mentiram."
   ],
   "alts": [
    "Lívia",
    "Bernardo",
    "Olívia",
    "João",
    "Felipe"
   ],
   "ans": "C",
   "comment": "Supondo que foi Olívia: dizem a verdade João, Felipe e Bernardo; mentem Lívia e Olívia. Testando cada uma das outras pessoas como responsável, o número de mentirosos nunca fica igual ao do enunciado.",
   "trap": "Procure duas falas contraditórias: uma delas é verdadeira e a outra é falsa.",
   "n": 89
  },
  {
   "sec": "Verdades e mentiras",
   "nivel": "Difícil",
   "cmd": "Logo, a ordem dessas pessoas, da mais nova para a mais velha, é:",
   "stem": [
    "Gabriela, Hugo, Júlio e Fábio têm idades diferentes. Das afirmações a seguir, apenas uma é verdadeira:",
    "I. Fábio não é a pessoa mais nova.",
    "II. Hugo tem mais idade que Fábio.",
    "III. Júlio tem mais idade que Hugo.",
    "IV. Gabriela não é a pessoa mais nova."
   ],
   "alts": [
    "Gabriela, Júlio, Hugo e Fábio.",
    "Fábio, Hugo, Júlio e Gabriela.",
    "Júlio, Hugo, Fábio e Gabriela.",
    "Júlio, Fábio, Gabriela e Hugo.",
    "Júlio, Hugo, Gabriela e Fábio."
   ],
   "ans": "A",
   "comment": "Testando as ordens possíveis, só em uma delas exatamente uma afirmação é verdadeira (a I): da mais nova para a mais velha, Gabriela, Júlio, Hugo e Fábio.",
   "trap": "Teste cada afirmação como a única verdadeira e veja qual não gera contradição.",
   "n": 90
  }
 ]
});
