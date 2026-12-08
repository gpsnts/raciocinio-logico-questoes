# Raciocínio Lógico · Questões comentadas

Site com questões comentadas de Raciocínio Lógico para concursos, no estilo da Fundação La Salle. Ele é publicado pelo GitHub Pages.

## Conteúdo

- **Aula 1:** proposições, conectivos e tabela-verdade. São 79 questões em 4 blocos (Proposições 19, Conectivos 19, Tradução 21, Tabela-verdade 20), escritas no formato da Fundação La Salle: texto-base primeiro, comando por último, e itens "Analise os itens… Está correto o que se afirma". Em cada bloco, a dificuldade vai de fácil a difícil.

- **Aula 2:** negações, equivalências e valores lógicos. São 95 questões nos mesmos 5 blocos da apresentação (Equivalência, Negação, Condicional, Propriedades e Valores lógicos), cerca de 19 em cada, indo de fácil a difícil, no formato da Fundação La Salle (texto-base primeiro, comando por último, e itens "Analise os itens… Está correto o que se afirma").
- **Aula 3:** quantificadores e diagramas lógicos. São 76 questões nos mesmos 4 blocos da apresentação (Quantificadores, Categóricas, Negação e Diagramas), cerca de 19 em cada, indo de fácil a difícil, no formato da Fundação La Salle (texto-base primeiro, comando por último, e itens "Analise os itens… Está correto o que se afirma").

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
dados/aula1.js    questões da Aula 1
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
