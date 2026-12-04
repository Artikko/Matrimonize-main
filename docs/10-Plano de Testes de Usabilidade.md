# Plano de Testes de Usabilidade

Os testes de usabilidade permitem avaliar a qualidade da interface com o usuário da aplicação interativa.

Um plano de teste de usabilidade deverá conter: 

## Definição do(s) objetivo(s)

- Avaliar se o casal consegue definir o teto orçamentário sem suporte.
- Verificar a clareza da contagem regressiva e dos cards de resumo no Dashboard.
- Identificar se a diferenciação entre planos (Free/Premium) é compreendida no cadastro.
- Avaliar se o usuário consegue localizar convidados por busca e filtro quando a funcionalidade estiver implementada.
- Verificar se alertas de orçamento e ocupação de mesas são compreendidos sem explicação externa.
- Avaliar a eficiência e a satisfação do usuário ao utilizar a interface.


## Seleção dos participantes

Para garantir que o teste reflita o uso real do sistema, escolha participantes representativos do público-alvo.

**Critérios para selecionar participantes:**
- Perfil 1: Noivos/Noivas que estão iniciando o planejamento (foco em orçamento e tarefas).
- Perfil 2: Convidados (foco em confirmação de presença e informações do evento).

**Quantidade recomendada:**
Mínimo: 5 participantes.
Ideal: Entre 8 e 12 para maior diversidade.

## Definição de cenários de teste

Os cenários representam tarefas reais que os usuários executam no sistema. Neste projeto, cada grupo deverá definir, no mínimo, **CINCO cenários para a aplicação** e cada cenário deve incluir:

- Objetivo: O que será avaliado.
- Contexto: A situação que leva o usuário a interagir com o sistema.
- Tarefa: A ação que o usuário deve realizar.
- Critério de sucesso: Como determinar se a tarefa foi concluída corretamente.

**Cenário 01: Cadastro e Perfil**

**Objetivo:** Criar uma conta escolhendo o perfil "Noiva" e selecionar o plano "Premium".

**Critério de Sucesso:** O usuário chegar ao Dashboard com o nome personalizado "Olá, (Casal)!" aparecendo.

**Cenário 02: Gestão Financeira**

**Objetivo:** Localizar onde define o orçamento total e inserir o valor de R$ 50.000,00.

**Critério de Sucesso:** O gráfico circular deve atualizar visualmente mostrando o valor total e o saldo disponível.

**Cenário 03: Recuperação de Acesso**

**Objetivo:** Simular que esqueceu a senha e tentar usar o fluxo de recuperação via código.

**Critério de Sucesso:** O usuário conseguir chegar à tela de "Nova Senha" em menos de 3 minutos.

**Cenário 04: Visualizar lista de convidados**

**Contexto:** O usuário já está logado e quer conferir quem já confirmou presença.

**Objetivo:** Clicar no ícone "Convidados" na barra de navegação inferior e realizar o scroll pela lista.

**Critério de Sucesso:** O usuário visualiza a lista e identifica o status de confirmação de pelo menos um convidado.

**Cenário 05: Adicionar Convidados**

**Contexto:** O usuário precisa adicionar um novo padrinho ao evento.

**Objetivo:** Acessar a tela de "Adicionar Convidados", preencher o nome e selecionar a categoria "Padrinho".

**Critério de Sucesso:** O sistema exibe uma mensagem de confirmação e o convidado aparece na lista atualizada.

**Cenário 06: Localizar convidado por busca e filtro**

**Contexto:** O usuário possui uma lista com vários convidados cadastrados e precisa encontrar rapidamente uma pessoa específica ou um grupo por status.

**Objetivo:** Usar busca por nome e filtro de status para localizar convidados confirmados, pendentes ou recusados.

**Critério de Sucesso:** O usuário encontra o convidado ou o grupo desejado sem percorrer manualmente toda a lista.

**Cenário 07: Entender alerta de orçamento**

**Contexto:** O total gasto está próximo ou acima do orçamento definido para o evento.

**Objetivo:** Identificar no Dashboard ou na tela de Orçamento se o aviso representa atenção em 80% ou estouro acima de 100%.

**Critério de Sucesso:** O usuário entende a gravidade do alerta e consegue explicar se ainda há saldo ou se o orçamento foi ultrapassado.

**Cenário 08: Visualizar lista de presentes**

**Contexto:** Um convidado quer escolher um presente sugerido pelos noivos.

**Objetivo:** Acessar a lista de presentes e identificar itens disponíveis.

**Critério de Sucesso:** O usuário visualiza a lista e compreende quais itens ainda estão disponíveis; se reserva for implementada, entende o estado reservado/escolhido.

**Cenário 09: Entender planos Free e Premium**

**Contexto:** O usuário está no cadastro ou upgrade e precisa decidir entre plano Gratuito e Premium.

**Objetivo:** Identificar os limites do plano Free, o comportamento do Premium e se o pagamento é simulado no MVP.

**Critério de Sucesso:** O usuário consegue explicar as diferenças principais entre os planos e não interpreta pagamento simulado como cobrança real.

**Cenário 10: Organizar convidados em mesas**

**Contexto:** O casal precisa distribuir convidados em mesas respeitando a capacidade de cada mesa.

**Objetivo:** Criar ou selecionar uma mesa, vincular convidados e visualizar a ocupação, caso a funcionalidade seja implementada.

**Critério de Sucesso:** O usuário entende a ocupação exibida, como "Mesa 1 - 8/10 lugares", e percebe claramente quando não é possível ultrapassar a capacidade.


## Métodos de coleta de dados

Os dados coletados devem ajudar a entender a experiência dos usuários e os dados podem ser coletados por observação direta incluindo métricas quantitativas (quantidade de cliques, número de erros, tempo gasto para cada tarefa etc.), métricas qualitativas (dificuldades, comentários etc.) e questionários pós-teste (A interface foi fácil de entender? Você encontrou dificuldades em alguma etapa? O que poderia ser melhorado?)

Para cada voluntário do teste, é fundamental coletar e apresentar todos os dados/métricas previamente definidos, mas não se esqueça: atendendo à LGPD (Lei Geral de Proteção de Dados), nenhum dado sensível, que permita identificar o voluntário, deverá ser apresentado).

As referências abaixo irão auxiliá-lo na geração do artefato "Plano de Testes de Usabilidade".

Os dados serão analisados com base nas 10 Heurísticas de Nielsen, com foco especial na Visibilidade do Estado do Sistema (feedbacks de carregamento) e Prevenção de Erros (confirmação ao sair de cadastros).

> **Links Úteis**:
> - [Teste De Usabilidade: O Que É e Como Fazer Passo a Passo (neilpatel.com)](https://neilpatel.com/br/blog/teste-de-usabilidade/)
> - [Teste de usabilidade: tudo o que você precisa saber! | by Jon Vieira | Aela.io | Medium](https://medium.com/aela/teste-de-usabilidade-o-que-voc%C3%AA-precisa-saber-39a36343d9a6/)
> - [Planejando testes de usabilidade: o que (e o que não) fazer | iMasters](https://imasters.com.br/design-ux/planejando-testes-de-usabilidade-o-que-e-o-que-nao-fazer/)
> - [Ferramentas de Testes de Usabilidade](https://www.usability.gov/how-to-and-tools/resources/templates.html)
