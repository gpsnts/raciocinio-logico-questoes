# Raciocínio Lógico · Questões comentadas

Site com questões comentadas de Raciocínio Lógico para concursos, no estilo da Fundação La Salle. Ele é publicado pelo GitHub Pages.

## Conteúdo

- **Aula 1:** proposições, conectivos e tabela-verdade. São 75 questões em 4 blocos (Proposições 18, Conectivos 18, Tradução 20, Tabela-verdade 19). Em cada bloco, a dificuldade vai de fácil a difícil.

- **Aula 2:** negações, equivalências e valores lógicos. São 90 questões nos mesmos 5 blocos da apresentação (Equivalência, Negação, Condicional, Propriedades e Valores lógicos): 18 em cada, com 6 fáceis, 7 médias e 5 difíceis.

Em cada questão, o aluno escolhe uma alternativa e vê o gabarito, o comentário e a pegadinha. Dá para filtrar por bloco e por nível e embaralhar a ordem. O site guarda o progresso no próprio navegador do aluno.

As questões que envolvem tabela-verdade têm um rascunho digitável. O aluno digita V ou F em cada célula, clica em "Conferir tabela" e vê as células certas e erradas. Também pode mostrar a tabela completa.

## Estrutura

```
index.html        página do site
logica.js         calcula as tabelas-verdade a partir das fórmulas (¬ ~ ∧ ∨ ⊻ → ↔ e parênteses)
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
