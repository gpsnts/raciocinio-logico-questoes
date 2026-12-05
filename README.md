# Raciocínio Lógico · Questões comentadas

Site com questões comentadas de Raciocínio Lógico para concursos, no estilo da Fundação La Salle. Ele é publicado pelo GitHub Pages.

## Conteúdo

- **Aula 1:** proposições, conectivos e tabela-verdade. São 19 questões divididas em 4 blocos: Proposições, Conectivos, Tradução e Tabela-verdade.

Em cada questão, o aluno escolhe uma alternativa e vê o gabarito, o comentário e a pegadinha. O site guarda o progresso no próprio navegador do aluno. Dá para filtrar por bloco e embaralhar a ordem.

## Estrutura

```
index.html        página do site (HTML, CSS e JavaScript num arquivo só)
dados/aula1.js    questões da Aula 1
.nojekyll         faz o GitHub Pages servir os arquivos como estão
```

## Como acrescentar uma aula

1. Copie `dados/aula1.js` para `dados/aula2.js`. Troque o `id`, o `titulo`, os `blocos` e as `questoes`.
2. Em `index.html`, logo abaixo de `<script src="dados/aula1.js"></script>`, acrescente esta linha:
   `<script src="dados/aula2.js"></script>`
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

Fórmulas vão dentro de `<span class="m">…</span>`. Negrito vai em `<b>…</b>`.

## Testar no computador

Abra o `index.html` direto no navegador. Não precisa de servidor.
