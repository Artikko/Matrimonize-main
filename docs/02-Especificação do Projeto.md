# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="1-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Definição do problema e ideia de solução a partir da perspectiva do usuário. É composta pela definição do  diagrama de personas, histórias de usuários, requisitos funcionais e não funcionais além das restrições do projeto.

Apresente uma visão geral do que será abordado nesta parte do documento, enumerando as técnicas e/ou ferramentas utilizadas para realizar a especificações do projeto

## Personas

## Persona 1: Mariana Oliveira - Noiva
| | |
| :---: | --- |
| **Foto** | **Dados** |
<img width="400" height="400" src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t8-g4-matrimonize/raw/main/docs/img/Persona%201.png" /> | **Nome da Persona:** Mariana Oliveira <hr> **Idade:** 27 <hr> **Profissão:** Analista de Marketing <hr> **Objetivo Principal:** Organizar todos os detalhes do casamento de forma clara e prática, mantendo controle total sobre os gastos e planejamento do evento.


**Descrição** - Mariana é organizada e gosta de planejar tudo com antecedência. Ela utiliza aplicativos para organizar sua rotina e controlar suas finanças. Agora que está planejando seu casamento, sente dificuldade em manter todas as informações centralizadas, pois existem muitos fornecedores, gastos e decisões importantes para acompanhar.

 **Dores** 
- Muitos gastos espalhados.
- Informações de fornecedores perdidas em conversas.
- Dificuldade para acompanhar confirmações de presença.
- Muito estresse com a organização.

**Expectativas** 
- Conseguir controlar todos os gastos do casamento.
- Ter todos os fornecedores organizados em um só lugar.
- Visualizar facilmente confirmações de convidados.
- Reduzir o estresse da organização.



## Persona 2: Lucas Martins - Noivo
| | |
| :---: | --- |
| **Foto** | **Dados** |
<img width="400" height="400" src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t8-g4-matrimonize/blob/main/docs/img/Persona%202.png" /> | **Nome da Persona:** Lucas Martins <hr> **Idade:** 29 <hr> **Profissão:** Engenheiro <hr> **Objetivo Principal:** Acompanhar a organização do casamento de forma simples e rápida, sem precisar lidar com processos complicados.


**Descrição** - Lucas é uma pessoa prática e objetiva. Ele gosta de soluções simples e rápidas para resolver problemas. Quer participar da organização do casamento, mas prefere ferramentas intuitivas que não demandem muito tempo ou processos complexos.

 **Dores** 
- Recebe muitas informações em diferentes lugares.
- Não tem clareza sobre quanto já foi gasto no casamento.
- Não quer perder muito tempo organizando detalhes.

**Expectativas** 
- Ter uma visão rápida dos gastos totais.
- Ver tarefas pendentes de forma simples.
- Acompanhar o planejamento sem precisar entrar em muitos detalhes.



  ## Persona 3: Fernanda Souza - Cerimonialista
| | |
| :---: | --- |
| **Foto** | **Dados** |
<img width="400" height="400" src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t8-g4-matrimonize/blob/main/docs/img/Persona%203.png" /> | **Nome da Persona:** Fernanda Souza <hr> **Idade:** 35 <hr> **Profissão:** Cerimonialista <hr> **Objetivo Principal:** Gerenciar todas as etapas da organização do casamento de forma eficiente, garantindo que o evento ocorra sem imprevistos.


**Descrição** - Fernanda trabalha organizando casamentos e eventos. Ela precisa gerenciar muitas informações ao mesmo tempo, incluindo fornecedores, cronogramas e comunicação com os noivos. Busca ferramentas que facilitem sua rotina e centralizem informações importantes.

 **Dores** 
- Informações espalhadas em diferentes aplicativos.
- Dificuldade em acompanhar confirmações de convidados.
- Precisa lembrar os noivos de prazos e tarefas.

**Expectativas** 
- Ter todos os detalhes do evento organizados em um só lugar.
- Acompanhar cronograma e fornecedores com facilidade.
- Melhorar a comunicação com os noivos.



  ## Persona 4: Camila Rocha - Madrinha
| | |
| :---: | --- |
| **Foto** | **Dados** |
<img width="400" height="400" src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t8-g4-matrimonize/blob/main/docs/img/Persona%204.png" /> | **Nome da Persona:** Camila Rocha <hr> **Idade:** 26 <hr> **Profissão:** Estudante de Analise e desenvolvimento de sistemas <hr> **Objetivo Principal:** Ter acesso fácil a todas as informações importantes do casamento para participar do evento sem dúvidas ou confusões.


**Descrição** - Camila é uma pessoa comunicativa e gosta de participar de eventos com amigos e família. Como madrinha do casamento, quer ajudar no que for possível, mas às vezes perde informações importantes que são enviadas em grupos ou mensagens.

 **Dores** 
- Informações importantes perdidas em grupos.
- Dúvidas sobre roupas e cores das madrinhas.
- Falta de clareza sobre horários e local do evento.

**Expectativas** 
- Ver facilmente informações do casamento.
- Saber cores e orientações de vestimenta.
- Confirmar presença de forma simples.
- Ter acesso rápido ao local e horário do evento.


## Histórias de Usuários

Com base na análise das personas e no contexto de organização centralizada e sustentável do Matrimonize, foram identificadas as seguintes histórias de usuários:

| EU COMO...  | QUERO/PRECISO ...  | PARA ...  |
| :--- | :--- | :--- |
| **Noivos (Público Primário)** | Registrar e visualizar gastos em tempo real com sincronização entre dispositivos. | Manter a transparência financeira e evitar ultrapassar a média de gastos de 40 mil reais do setor (ABRAFESTA). |
| **Noivos (Público Primário)** | Definir uma paleta de cores digital exata para madrinhas e padrinhos. | Evitar ruídos de comunicação na estética do altar e reduzir o consumo de papelaria e amostras físicas. |
| **Noivos (Público Primário)** | Visualizar o custo efetivo por pessoa atualizado automaticamente. | Ter um dimensionamento logístico exato e garantir o controle rigoroso do patrimônio investido. |
| **Convidado (Público Secundário)** | Confirmar ou declinar minha presença (RSVP) através de uma interface simples. | Permitir que os noivos planejem o buffet com precisão e mitiguem o desperdício de alimentos (ODS 12). |
| **Padrinhos (Público Secundário)** | Consultar o guia digital de trajes diretamente pelo celular. | Garantir o alinhamento visual esperado pelos noivos sem a necessidade de contatos informais dispersos. |
| **Usuário (Acessibilidade)** | Navegar pelas funções críticas do app (RSVP e Finanças) com clareza e alta acessibilidade. | Garantir que convidados de todas as idades e fluências digitais consigam interagir com o ecossistema mobile. |

Apresente aqui as histórias de usuário que são relevantes para o projeto de sua solução. As Histórias de Usuário consistem em uma ferramenta poderosa para a compreensão e elicitação dos requisitos funcionais e não funcionais da sua aplicação. Se possível, agrupe as histórias de usuário por contexto, para facilitar consultas recorrentes à essa parte do documento.



## Modelagem do Processo de Negócio 

### Análise da Situação Atual

Atualmente, a organização de informações de casamento costuma ocorrer de forma descentralizada, com uso de mensagens em grupos, conversas individuais, planilhas, convites digitais e repasses informais. Esse cenário gera perda de informações importantes, dúvidas recorrentes sobre horário, local, vestimenta e cores, além de dificultar o controle da presença dos convidados e o acompanhamento do impacto dessas confirmações no planejamento do evento.

No contexto analisado, convidados e padrinhos muitas vezes precisam recorrer a múltiplos canais para encontrar orientações básicas, enquanto os noivos acabam concentrando a responsabilidade de responder dúvidas repetidas e atualizar manualmente listas de presença e estimativas de custo. Esse processo é pouco eficiente, sujeito a falhas de comunicação e pouco sustentável, pois estimula retrabalho e desperdício.

Diante disso, o projeto Matrimonize propõe centralizar essas interações em um aplicativo móvel, permitindo acesso rápido às informações do evento, consulta ao guia de trajes e paleta de cores, além da confirmação ou recusa de presença de forma simples e rastreável.

### Descrição Geral da Proposta

A proposta do Matrimonize é disponibilizar uma plataforma móvel para apoio à organização do casamento, concentrando em um único ambiente digital informações relevantes para convidados, padrinhos e noivos. O sistema foi pensado para reduzir ruídos de comunicação, facilitar a experiência do usuário e apoiar a gestão do evento de forma mais estruturada.

Entre as principais melhorias propostas estão a centralização das informações do evento, a disponibilização de orientações visuais sobre vestimenta e paleta de cores, o registro do RSVP diretamente no sistema e a atualização automática de dados relevantes para os noivos, como lista de convidados e custo estimado por pessoa.

O escopo desta etapa concentra-se principalmente nos processos de consulta de informações do evento e de gestão da participação dos convidados, por serem os fluxos mais aderentes às dores identificadas nas personas e às histórias de usuário levantadas.

### Processo 1 – Confirmação de presença e atualização da gestão do evento

O processo 1 representa o fluxo em que o usuário acessa o aplicativo, consulta as informações principais do casamento e decide confirmar sua presença no evento. A partir dessa confirmação, o sistema registra o RSVP, atualiza automaticamente a lista de convidados, recalcula o custo estimado por pessoa e notifica os noivos, permitindo que eles acompanhem as mudanças e apoiem a gestão financeira do evento.

A principal oportunidade de melhoria desse processo está na centralização das informações e na automatização das atualizações geradas pela confirmação de presença. Em vez de depender de mensagens dispersas, anotações manuais ou planilhas paralelas, o sistema organiza a resposta do convidado de forma estruturada, reduzindo ruídos de comunicação, retrabalho e falhas no acompanhamento do evento.

![Processo 1](img/processo1_confirmacao_final.png)

### Processo 2 – Recusa de presença e atualização da gestão do evento

O processo 2 representa o fluxo em que o usuário acessa o aplicativo, consulta as informações do casamento e decide não comparecer ao evento. Nesse caso, o sistema registra o RSVP como recusado, atualiza a lista de convidados, recalcula o custo por pessoa e encerra o processo com a situação devidamente registrada.

A principal oportunidade de melhoria desse processo está na formalização da recusa de presença dentro do sistema, evitando incertezas para os noivos e melhorando a confiabilidade das informações utilizadas no planejamento do casamento. Com isso, a gestão do evento se torna mais precisa, especialmente em decisões relacionadas à quantidade de convidados confirmados, custos previstos e organização geral.

![Processo 2](img/processo2_recusa_final.png)

## Indicadores de Desempenho
![Indicadores de Desempenho](img/indicadores.png)


## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto. Para determinar a prioridade de requisitos, aplicar uma técnica de priorização de requisitos e detalhar como a técnica foi aplicada.

### Requisitos Funcionais

| ID | Categoria | Descrição | Prioridade |
| :--- | :--- | :--- | :--- |
| **RF-001** | Acesso | Permitir o cadastro de novos usuários com Nome, E-mail e Senha. | **ALTA** |
| **RF-002** | Acesso | Permitir a seleção de categoria de perfil (Noivo, Noiva, Padrinho, Madrinha ou Convidado) tanto no Login quanto no Cadastro. | **ALTA** |
| **RF-003** | Assinatura | Oferecer escolha de plano no cadastro: **Gratuito** (limitado a 50 convidados e 1 evento) ou **Premium** (ilimitado). | **MÉDIA** |
| **RF-004** | Acesso | Implementar fluxo de recuperação de conta com envio de código de verificação. | **ALTA** |
| **RF-005** | Dashboard | Exibir gráfico circular de progresso financeiro (Gasto Atual vs. Orçamento Total). | **ALTA** |
| **RF-006** | Dashboard | Exibir card informativo de Convidados (Total, Confirmados e Pendentes). | **ALTA** |
| **RF-007** | Dashboard | Exibir card informativo de Tarefas (Total e Pendentes). | **ALTA** |
| **RF-008** | Dashboard | Exibir contador regressivo (Countdown) para a data do evento ("Faltam X dias para o Grande Dia"). | **MÉDIA** |
| **RF-009** | Navegação | Implementar barra de navegação inferior para: Home, Convidados, Adicionar (+), Finanças e Tarefas. | **ALTA** |
| **RF-010** | Financeiro | Sincronizar em tempo real as atualizações entre os perfis vinculados. | **ALTA** |
| **RF-011** | Convidados | Disponibilizar interface de RSVP interativa para convidados externos. | **ALTA** |
| **RF-012** | Acesso | Permitir o encerramento da sessão (Logout) através da tela de configurações/tarefas. | **ALTA** |
| **RF-013** | Presentes | Planejado para a Etapa 4: disponibilizar lista de presentes sugeridos aos noivos, permitindo ao convidado visualizar itens disponíveis e, se viável no escopo da etapa, marcar um presente como escolhido/reservado. | **BAIXA** |
| **RF-014** | Assinatura | Planejado para a Etapa 4: validar a seleção de plano no cadastro e aplicar as regras do plano Gratuito, incluindo limite de 50 convidados e limite de 1 evento quando mantido no escopo, diferenciando o comportamento do plano Premium. | **ALTA** |
| **RF-015** | Pagamento | Planejado para a Etapa 4: validar dados do cartão em fluxo de pagamento simulado no MVP, incluindo CPF, número do cartão, bandeira, validade, CVV e nome do titular. | **MÉDIA** |
| **RF-016** | Financeiro | Planejado para a Etapa 4: exibir alerta visual quando os gastos atingirem 80% do orçamento e alerta crítico quando ultrapassarem 100%, no Dashboard ou na tela de Orçamento. | **MÉDIA** |
| **RF-017** | Convidados | Planejado para a Etapa 4: permitir busca de convidados por nome e filtragem por status de RSVP, contemplando todos, confirmados, pendentes e recusados, com filtro por categoria se fizer sentido para a tela. | **MÉDIA** |
| **RF-018** | Dashboard | Planejado para a Etapa 4: exibir no Dashboard pelo menos as 3 próximas tarefas pendentes do evento, preferencialmente ordenadas por prazo e com dados originados das tarefas cadastradas. | **MÉDIA** |
| **RF-019** | Convidados | Planejado para a Etapa 4: permitir o controle de mesas dos convidados, incluindo cadastro de mesas com número/nome e capacidade, vínculo de convidados a uma mesa, exibição da ocupação da mesa e bloqueio quando a capacidade definida for excedida. | **ALTA** |

### Backlog de Melhorias Futuras

As melhorias abaixo não compõem a lista oficial de novos requisitos funcionais da Etapa 4, mas ficam registradas como possibilidades futuras de baixo escopo:

- Checklist rápido do convidado.
- Link de localização do evento.
- Número simples da mesa do convidado, caso o controle completo de mesas não seja implementado no escopo da Etapa 4.
- Contador de tarefas atrasadas.

### 2. Requisitos Não Funcionais (RNF)

| ID | Categoria | Descrição | Prioridade |
| :--- | :--- | :--- | :--- |
| **RNF-001** | Interface | Seguir a identidade visual padrão: Roxo (#600080 ou similar) e Branco. | **ALTA** |
| **RNF-002** | Feedback | Exibir mensagens de erro de validação (ex: "E-mail inválido", "Senha deve ter pelo menos 6 caracteres"). | **ALTA** |
| **RNF-003** | Portabilidade | O sistema deve ser desenvolvido exclusivamente para Android e iOS. | **ALTA** |
| **RNF-004** | Usabilidade | O tempo de transição entre telas de fluxo (ex: Login para Recuperação) deve ser fluido. | **ALTA** |
| **RNF-005** | Segurança | Integrar com o gerenciador de senhas nativo do sistema operacional (Autofill). | **MÉDIA** |
| **RNF-006** | Disponibilidade | Exibir estados de "Em breve" para funcionalidades em desenvolvimento no menu inferior. | **BAIXA** |
| **RNF-007** | Validação de dados | Planejado para a Etapa 4: validar dados sensíveis e de formulário antes de salvar ou simular operações, incluindo CPF, cartão, validade, CVV, nome do titular, plano selecionado e limites do plano Gratuito. | **ALTA** |
| **RNF-008** | Feedback | Planejado para a Etapa 4: exibir mensagens claras de sucesso, erro, bloqueio ou alerta nos fluxos de plano, pagamento simulado, convidados, orçamento e tarefas. | **ALTA** |
| **RNF-009** | Usabilidade | Planejado para a Etapa 4: manter buscas, filtros, alertas e resumos em telas já existentes, evitando fluxos longos ou mudanças que atrapalhem as jornadas principais do app. | **MÉDIA** |
| **RNF-010** | Interface | Planejado para a Etapa 4: manter consistência visual dos novos componentes com a identidade do Matrimonize, especialmente cards, filtros, alertas, badges e mensagens de validação. | **MÉDIA** |
| **RNF-011** | Assinatura | Planejado para a Etapa 4: deixar claro para o usuário quando o pagamento ou upgrade Premium for simulado no MVP e quando houver persistência local da escolha de plano. | **ALTA** |
| **RNF-012** | Organização de convidados | Planejado para a Etapa 4: apresentar a organização de convidados por mesa com feedback claro sobre capacidade, ocupação e impedimento de lotação excedida. | **MÉDIA** |
Com base nas Histórias de Usuário, enumere os requisitos da sua solução. Classifique esses requisitos em dois grupos:

- [Requisitos Funcionais
 (RF)](https://pt.wikipedia.org/wiki/Requisito_funcional):
 correspondem a uma funcionalidade que deve estar presente na
  plataforma (ex: cadastro de usuário).
- [Requisitos Não Funcionais
  (RNF)](https://pt.wikipedia.org/wiki/Requisito_n%C3%A3o_funcional):
  correspondem a uma característica técnica, seja de usabilidade,
  desempenho, confiabilidade, segurança ou outro (ex: suporte a
  dispositivos iOS e Android).
Lembre-se que cada requisito deve corresponder à uma e somente uma
característica alvo da sua solução. Além disso, certifique-se de que
todos os aspectos capturados nas Histórias de Usuário foram cobertos.

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre |
|02| Não pode ser desenvolvido um módulo de backend        |

Enumere as restrições à sua solução. Lembre-se de que as restrições geralmente limitam a solução candidata.

> **Links Úteis**:
> - [O que são Requisitos Funcionais e Requisitos Não Funcionais?](https://codificar.com.br/requisitos-funcionais-nao-funcionais/)
> - [O que são requisitos funcionais e requisitos não funcionais?](https://analisederequisitos.com.br/requisitos-funcionais-e-requisitos-nao-funcionais-o-que-sao/)

## Diagrama de Casos de Uso

O diagrama de casos de uso apresenta as principais funcionalidades do sistema Matrimonize e as interações entre os usuários e o sistema. Ele permite visualizar de forma clara quais ações cada ator pode realizar e quais processos são executados pelo sistema.

![Diagrama de Caso de Uso](img/Matrimonize%20-%20Diagrama%20de%20caso%20de%20uso.png)

# Matriz de Rastreabilidade

A matriz de rastreabilidade é uma ferramenta usada para facilitar a visualização dos relacionamento entre requisitos e outros artefatos ou objetos, permitindo a rastreabilidade entre os requisitos e os objetivos de negócio. 

# Matriz de Rastreabilidade

A matriz de rastreabilidade é uma ferramenta usada para facilitar a visualização dos relacionamentos entre requisitos e outros artefatos ou objetos, permitindo a rastreabilidade entre os requisitos e os objetivos de negócio.

![Matriz de Rastreabilidade](matriz-rastreabilidade.png)

# Gerenciamento de Projeto

De acordo com o PMBoK v6, as dez áreas que constituem os pilares para gerenciar projetos, e que caracterizam a multidisciplinaridade envolvida, são: Integração, Escopo, Cronograma (Tempo), Custos, Qualidade, Recursos, Comunicações, Riscos, Aquisições e Partes Interessadas. Para desenvolver projetos, um profissional deve se preocupar em gerenciar todas essas dez áreas. Elas se complementam e se relacionam, de tal forma que não se deve apenas examinar uma área de forma isolada. É preciso considerar, por exemplo, que as áreas de Escopo, Cronograma e Custos estão muito relacionadas. Assim, se eu amplio o escopo de um projeto, posso afetar seu cronograma e seus custos.

## Gerenciamento de Tempo

Com diagramas bem organizados que permitem gerenciar o tempo nos projetos, o gerente de projetos agenda e coordena tarefas dentro de um projeto para estimar o tempo necessário de conclusão.

![Tabela Cronograma de Atividades](tabela-cronograma-atividades.png)

O gráfico de Gantt também é uma ferramenta visual utilizada para controlar e gerenciar o cronograma de atividades de um projeto. Com ele, é possível listar tudo o que precisa ser feito para colocar o projeto em prática, dividir em atividades e estimar o tempo necessário para executá-las.

![Gráfico Gantt Cronograma de Atividades](grafico-gantt-cronograma-atividades.png)

## Gerenciamento de Equipe

O gerenciamento adequado de tarefas contribuirá para que o projeto alcance altos níveis de produtividade. Por isso, é fundamental que ocorra a gestão de tarefas e de pessoas, de modo que os times envolvidos no projeto possam ser facilmente gerenciados.

![Tabela Cronograma de Equipe](tabela-cronograma-equipe.png)

![Gráfico Gantt Cronograma de Equipe](grafico-gantt-cronograma-equipe.png)

## Gestão de Orçamento

O processo de determinar o orçamento do projeto é uma tarefa que depende, além dos produtos (saídas) dos processos anteriores do gerenciamento de custos, também de produtos oferecidos por outros processos de gerenciamento, como o escopo e o tempo.

![Orçamento](orcamento.png)
