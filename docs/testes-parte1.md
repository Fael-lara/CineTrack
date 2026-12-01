# Testes da Parte 1

Roteiro executado em 30/11/2026 no Chrome 158 via Live Server. Cada caso usou uma sessão temporária do navegador. Durante os testes, os pôsteres externos foram substituídos por uma imagem local para isolar o catálogo da rede.

Os oito casos passaram no commit `0ee0278` e na versão com ordenação.

## Roteiro do Marco 1

| Caso | Resultado esperado | Resultado observado | Situação | Correção |
| --- | --- | --- | --- | --- |
| Adicionar um filme válido | O card aparece na página já aberta após salvar. | Árvore do Amanhã apareceu como sétimo card ao salvar pelo modal. O navegador registrou zero navegações. | Passou | — |
| Enviar ano fora da faixa | A interface indica o erro e impede o cadastro. | Para 1887 e 2031, o Chrome focou o campo Ano e informou os limites de 1888 e 2030. A lista e o `localStorage` mantiveram o conteúdo anterior. | Passou | — |
| Editar um filme | O card editado mantém o ID e o total de filmes permanece igual. | O card de ID 2 passou de Parasita para Parasita revisado e exibiu nota 3. A lista continuou com seis cards. | Passou | — |
| Cancelar a remoção | O filme continua na lista ao cancelar a confirmação. | Cancelei a confirmação de remoção de Parasita e o card continuou na lista. | Passou | — |
| Combinar busca e filtro | A lista mostra os filmes que atendem aos dois critérios. | A busca por `de` com Quero assistir mostrou Cidade de Deus. Ao trocar para Assistido, apareceu O Auto da Compadecida com a mesma busca. | Passou | — |
| Recarregar a página | O catálogo recupera o filme cadastrado e seus dados. | Recarreguei depois do cadastro de Árvore do Amanhã. Os sete cards e o registro do filme continuaram no `localStorage`. | Passou | — |
| Fechar o modal com Esc e Cancelar | Cada comando fecha o modal e descarta o rascunho. | Testei Esc e Cancelar em aberturas separadas. Ambos fecharam o modal e os seis filmes iniciais continuaram na lista. | Passou | — |
| Simular a primeira visita | Apagar `cinetrack:filmes` restaura os seis filmes iniciais ao recarregar. | Gravei uma lista vazia para o teste, apaguei a chave e recarreguei. Voltaram os seis filmes canônicos, com IDs de 1 a 6. | Passou | — |

## Ordenação

- Cadastrei Árvore de Papel e Éden de Luz com a ordenação por título ativa. O primeiro ficou entre A Origem e Cidade de Deus, e o segundo entre Duna: Parte Dois e Interestelar.
- Na ordenação por ano, o filme de 2025 ficou no início e o de 1999 no fim. Na ordenação por nota, a sequência foi `5, 5, 5, 4, 4, 4, 3, 2`.
- A busca `de` combinada com Quero assistir mostrou Árvore de Papel e Cidade de Deus em ordem alfabética. Ao trocar o filtro para Assistido, a busca e a ordem por título continuaram ativas e mostraram Éden de Luz antes de O Auto da Compadecida.
- A opção Ordem original recuperou a sequência de cadastro. Conferi a ordem dos IDs em memória e o conteúdo do `localStorage` antes e depois das mudanças de ordenação.
- O seletor ficou acessível em 320 e 1280 px. A prévia de impressão manteve os cards e ocultou o controle junto dos filtros.
