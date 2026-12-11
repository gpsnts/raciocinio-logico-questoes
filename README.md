# Raciocínio Lógico · Questões comentadas

Site com questões comentadas de Raciocínio Lógico para concursos, no estilo da Fundação La Salle. Ele é publicado pelo GitHub Pages.

## Conteúdo

- **Aula 1:** proposições, conectivos e tabela-verdade. São 79 questões em 4 blocos (Proposições 19, Conectivos 19, Tradução 21, Tabela-verdade 20), escritas no formato da Fundação La Salle: texto-base primeiro, comando por último, e itens "Analise os itens… Está correto o que se afirma". Em cada bloco, a dificuldade vai de fácil a difícil.

- **Aula 2:** negações, equivalências e valores lógicos. São 81 questões nos mesmos 4 blocos da apresentação (Negação, Condicional, Tabela-verdade e Valores lógicos), indo de fácil a difícil, no formato da Fundação La Salle.
- **Aula 3:** quantificadores e diagramas lógicos. São 94 questões nos mesmos 5 blocos da apresentação (Quantificadores, Negação, Categóricas, Diagramas e Com números), indo de fácil a difícil, no formato da Fundação La Salle.
- **Aula 4:** lógica de argumentação. São 90 questões nos mesmos 5 blocos da apresentação (Estrutura, Validade, Se… então, Quantificadores e Analogias), 18 por bloco, indo de fácil a difícil. As respostas de validade foram conferidas por código (tabela-verdade e diagramas).
- **Aula 5:** associação e ordenação. São 90 questões nos mesmos 5 blocos da apresentação (Associação, Três atributos, Ordenação, Posição e Verdades e mentiras), 18 por bloco. Cada quebra-cabeça foi resolvido por força bruta a partir do próprio texto: tem solução única e só uma alternativa verdadeira.
- **Aula 6:** sequências e regularidades. São 90 questões nos mesmos 5 blocos da apresentação (Diferenças e razões, Recorrência, Letras, Figuras e ciclos e Transformações), 18 por bloco. Um verificador testa todas as regras simples que explicam os termos dados e exige que todas levem à mesma resposta.
- **Aula 7:** contagem e simulado. São 90 questões nos mesmos 5 blocos da apresentação (Multiplicar e somar, Ordem e restrições, Grupos sem ordem, Casa dos pombos e Simulado), 18 por bloco. As contagens foram conferidas listando todos os casos; o Simulado revisa as Aulas 1 a 7.

Em cada questão, o aluno escolhe uma alternativa e vê o gabarito, o comentário e a pegadinha. Dá para filtrar por bloco e por nível e embaralhar a ordem. O site guarda o progresso no próprio navegador do aluno.

As questões que envolvem tabela-verdade têm um rascunho digitável. O aluno digita V ou F em cada célula, clica em "Conferir tabela" e vê as células certas e erradas. Também pode mostrar a tabela completa.

## Ferramenta de aula: tabela-verdade

A página `tabela.html` serve para demonstrar tabelas-verdade em sala:

- Você digita a fórmula (ou usa o teclado na tela), e as colunas aparecem de dentro para fora.
- Os valores podem ser revelados por célula ou por coluna, com o botão ou com as teclas espaço e setas. Passadores de slide (PageDown/PageUp) também funcionam.
- As colunas podem ser escondidas e reordenadas, e dá para acrescentar outras fórmulas para comparar (equivalência e negação aparecem sozinhas).
- "Gerar negação" monta a negação simplificada (De Morgan, negação do condicional, do bicondicional e do "ou… ou", dupla negação), mostra cada regra aplicada e acrescenta a negação como coluna.
- O modo quadro deixa a turma preencher V e F à mão e depois conferir.
- O modo projetor mostra só a tabela, em tela cheia, e a letra pode ser aumentada.
- "Copiar link" gera um endereço que já abre a fórmula, para preparar cada exemplo antes da aula.

Para mudar os exemplos, o teclado ou o tamanho da letra, edite o bloco CONFIGURAÇÃO no início de `tabela.js`.

## Estrutura

```
index.html        página do site
logica.js         lê as fórmulas e calcula as tabelas-verdade (mesma precedência da Aula 1)
tabela.html       ferramenta de aula: tabela-verdade passo a passo
tabela.js         código da ferramenta (configuração no início do arquivo)
dados/aula1.js    questões da Aula 1 (aula2.js a aula7.js: Aulas 2 a 7)
.nojekyll         faz o GitHub Pages servir os arquivos como estão
```

## Como acrescentar uma aula

1. Copie `dados/aula1.js` para `dados/aula2.js`. Troque o `id`, o `titulo`, os `blocos` e as `questoes`.
2. Em `index.html`, logo abaixo de `<script src="dados/aula1.js?v=…"></script>`, acrescente esta linha:
   `<script src="dados/aula2.js?v=1"></script>`
3. Faça o commit. Com mais de uma aula, aparece um seletor de aula no topo da página.

Campos de cada questão:

- `n`: número da questão.
- `sec`: bloco (precisa ser um dos `blocos` da aula).
- `cmd`: comando da questão.
- `stem`: linhas do enunciado.
- `alts`: as 5 alternativas.
- `ans`: letra correta.
- `comment`: comentário.
- `trap`: pegadinha.
- `nivel`: Fácil, Médio ou Difícil.
- `tabela` (opcional): por exemplo, `{"vars": ["p", "q"], "cols": ["¬q", "p → ¬q"]}`. Cria a tabela digitável. O gabarito de cada célula é calculado pela própria fórmula da coluna.

Fórmulas vão dentro de `<span class="m">…</span>`. Negrito vai em `<b>…</b>`.

## Testar no computador

Abra o `index.html` direto no navegador. Não precisa de servidor.
