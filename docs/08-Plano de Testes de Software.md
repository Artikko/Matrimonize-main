# Plano de Testes de Software

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Especificação do Projeto</a></span>, <a href="3-Projeto de Interface.md"> Projeto de Interface</a>

Os cenários de testes a seguir foram elaborados para validar os requisitos funcionais e não funcionais da aplicação Matrimonize. Cada caso de teste está mapeado ao requisito correspondente definido na Especificação do Projeto.

##  Visão Geral dos Cenários de Teste

Para facilitar a rastreabilidade e a execução rápida pelo desenvolvedor, a tabela abaixo resume os principais fluxos que serão validados nesta etapa, integrando os requisitos de layout, API e persistência local (SQLite).

| ID | Tela | Objetivo do Cenário | Requisito Relacionado |
|:---|:---|:---|:---|
| **CT-01** | Cadastro | Validar criação de conta com dados válidos. | RF-001 |
| **CT-02** | Cadastro | Impedir e-mails duplicados na base de dados. | RF-001 |
| **CT-03** | Login | Autenticação de usuário e geração de token. | RF-001 |
| **CT-04** | Login | Bloqueio de acesso com credenciais inválidas. | RF-001 |
| **CT-05** | Login | Segurança: Bloqueio após 5 tentativas falhas. | RNF-007 |
| **CT-06** | Recuperação| Validar fluxo de código por e-mail. | RF-003 |
| **CT-07** | Perfil | Garantir o vínculo correto de categorias (Noiva, etc). | RF-002 |
| **CT-08** | Dashboard| Cálculo e exibição do teto orçamentário. | RF-004 |
| **CT-09** | Cadastro | Validar feedbacks de campos obrigatórios (UX). | RNF-003 |
| **CT-10** | Geral | Persistência de sessão (Auto-login via SQLite). | RNF-001 |
| **CT-11** | Cadastro | Diferenciação entre planos Free e Premium. | Regra de Negócio |
| **CT-12** | Presentes | Visualizar lista de presentes sugeridos. | RF-013 |
| **CT-13** | Presentes | Marcar ou reservar presente, se implementado. | RF-013 |
| **CT-14** | Planos | Validar limite de 50 convidados no plano Free. | RF-014 |
| **CT-15** | Planos | Validar limite de 1 evento no plano Free. | RF-014 |
| **CT-16** | Planos | Validar comportamento Premium e upgrade/pagamento simulado. | RF-014, RF-015 |
| **CT-17** | Pagamento | Validar CPF e cartão válidos. | RF-015 |
| **CT-18** | Pagamento | Bloquear CPF ou cartão inválidos e detectar bandeira quando possível. | RF-015 |
| **CT-19** | Orçamento | Exibir alerta ao atingir 80% do orçamento. | RF-016 |
| **CT-20** | Orçamento | Exibir alerta crítico acima de 100% do orçamento. | RF-016 |
| **CT-21** | Convidados | Buscar convidado por nome. | RF-017 |
| **CT-22** | Convidados | Filtrar convidados por status de RSVP. | RF-017 |
| **CT-23** | Dashboard | Exibir as 3 próximas tarefas pendentes. | RF-018 |
| **CT-24** | Mesas | Criar mesa com número/nome e capacidade. | RF-019 |
| **CT-25** | Mesas | Vincular convidado à mesa e exibir ocupação. | RF-019 |
| **CT-26** | Mesas | Impedir vínculo que exceda a capacidade da mesa. | RF-019 |

---

## Testes planejados para a Etapa 4

Os casos abaixo ficam preparados para execução após a implementação das funcionalidades correspondentes. Eles não representam resultados executados.

| Caso de Teste | Status | Objetivo | Critério de Êxito |
|:---|:---|:---|:---|
| CT-12 - Lista de presentes disponíveis | Planejada para Etapa 4 | Verificar se o usuário visualiza uma lista simples de presentes sugeridos aos noivos. | A tela ou seção exibe itens como serviços, utensílios, móveis ou decoração com estado disponível. |
| CT-13 - Reserva de presente | Planejada para Etapa 4 | Verificar se o convidado consegue marcar um presente como escolhido/reservado, caso essa ação seja implementada. | O item selecionado muda de estado e não permanece apresentado como disponível sem feedback. |
| CT-14 - Limite de convidados Free | Em desenvolvimento | Verificar se o plano Gratuito impede cadastro acima de 50 convidados. | Ao tentar cadastrar o 51o convidado, o sistema bloqueia a ação e informa o limite do plano. |
| CT-15 - Limite de eventos Free | Planejada para Etapa 4 | Verificar se o plano Gratuito impede mais de 1 evento, se a regra for mantida no escopo. | Ao tentar criar novo evento acima do limite, o sistema bloqueia a ação ou direciona para upgrade. |
| CT-16 - Premium e pagamento simulado | Em desenvolvimento | Verificar se o plano Premium libera os limites previstos e se o fluxo informa quando o pagamento/upgrade é simulado no MVP. | O usuário entende o estado do plano e a aplicação persiste localmente a mudança, se esse for o comportamento final. |
| CT-17 - CPF e cartão válidos | Em desenvolvimento | Verificar validação de CPF, número do cartão, validade, CVV e nome do titular. | Dados válidos permitem prosseguir no fluxo de pagamento simulado. |
| CT-18 - CPF/cartão inválidos e bandeira | Em desenvolvimento | Verificar bloqueio de CPF/cartão inválidos e identificação de bandeira quando possível. | O sistema exibe erro claro para dados inválidos e apresenta a bandeira detectada quando aplicável. |
| CT-19 - Alerta de 80% do orçamento | Planejada para Etapa 4 | Verificar alerta visual quando o total gasto atingir 80% do orçamento. | O Dashboard ou Orçamento exibe aviso claro sem impedir o uso do app. |
| CT-20 - Alerta acima de 100% | Planejada para Etapa 4 | Verificar alerta crítico quando o total gasto ultrapassar o orçamento. | A tela informa que o orçamento foi excedido e mostra o impacto no total gasto. |
| CT-21 - Busca por nome | Planejada para Etapa 4 | Verificar busca textual de convidados. | Ao digitar parte do nome, a lista exibe somente convidados compatíveis. |
| CT-22 - Filtro por status | Planejada para Etapa 4 | Verificar filtros todos, confirmados, pendentes e recusados. | Cada filtro altera a lista conforme o status RSVP selecionado. |
| CT-23 - Próximas tarefas no Dashboard | Planejada para Etapa 4 | Verificar exibição das 3 próximas tarefas pendentes. | O Dashboard mostra ao menos 3 tarefas pendentes, ordenadas por prazo se houver data cadastrada. |
| CT-24 - Cadastro de mesa | Planejada para Etapa 4 | Verificar criação de mesa com número/nome e capacidade. | A mesa é salva localmente e aparece na área de mesas ou convidados. |
| CT-25 - Vínculo e ocupação de mesa | Planejada para Etapa 4 | Verificar vínculo de convidado a uma mesa e exibição da ocupação. | A tela exibe informação como "Mesa 1 - 8/10 lugares" e contabiliza mesas com convidados vinculados. |
| CT-26 - Bloqueio de capacidade excedida | Planejada para Etapa 4 | Verificar impedimento de adicionar convidados acima da capacidade. | O sistema bloqueia o vínculo excedente e exibe mensagem clara sobre lotação da mesa. |

| **Caso de Teste** 	| **CT-01 – Cadastro de novo usuário com dados válidos** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 – Cadastro de novos usuários via e-mail |
| Objetivo do Teste 	| Verificar se o sistema permite o cadastro de um novo usuário ao preencher todos os campos obrigatórios com dados válidos |
| Passos 	| - Acessar a tela de cadastro <br> - Preencher nome completo, e-mail válido e senha com no mínimo 6 caracteres <br> - Confirmar a senha <br> - Clicar no botão "Cadastrar" |
|Critério de Êxito | O usuário é cadastrado com sucesso e redirecionado para a tela de login ou para o dashboard da aplicação |
|  	|  	|

| **Caso de Teste** 	| **CT-02 – Cadastro com e-mail já existente** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 – Cadastro de novos usuários via e-mail |
| Objetivo do Teste 	| Verificar se o sistema impede o cadastro de um usuário com um e-mail que já está registrado na base de dados |
| Passos 	| - Acessar a tela de cadastro <br> - Preencher os campos com um e-mail já cadastrado no sistema <br> - Preencher os demais campos obrigatórios <br> - Clicar no botão "Cadastrar" |
|Critério de Êxito | O sistema exibe uma mensagem de erro informando que o e-mail já está em uso e não permite a criação de uma conta duplicada |
|  	|  	|

| **Caso de Teste** 	| **CT-03 – Login com credenciais válidas** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 – Cadastro de novos usuários via e-mail |
| Objetivo do Teste 	| Verificar se o sistema permite o login de um usuário previamente cadastrado ao informar e-mail e senha corretos |
| Passos 	| - Acessar a tela de login <br> - Preencher o campo de e-mail com um e-mail cadastrado <br> - Preencher o campo de senha com a senha correspondente <br> - Clicar no botão "Entrar" |
|Critério de Êxito | O usuário é autenticado com sucesso e redirecionado para o dashboard da aplicação |
|  	|  	|

| **Caso de Teste** 	| **CT-04 – Login com credenciais inválidas** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 – Cadastro de novos usuários via e-mail |
| Objetivo do Teste 	| Verificar se o sistema rejeita a tentativa de login quando o e-mail ou a senha estão incorretos |
| Passos 	| - Acessar a tela de login <br> - Preencher o campo de e-mail com um e-mail válido <br> - Preencher o campo de senha com uma senha incorreta <br> - Clicar no botão "Entrar" |
|Critério de Êxito | O sistema exibe uma mensagem de erro informando que as credenciais são inválidas e não permite o acesso ao dashboard |
|  	|  	|

| **Caso de Teste** 	| **CT-05 – Bloqueio após 5 tentativas de login inválidas** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RNF-007 – Bloqueio após 5 tentativas de login inválido |
| Objetivo do Teste 	| Verificar se o sistema bloqueia temporariamente o acesso do usuário após 5 tentativas consecutivas de login com senha incorreta |
| Passos 	| - Acessar a tela de login <br> - Preencher o e-mail de um usuário cadastrado <br> - Inserir uma senha incorreta e clicar em "Entrar" (repetir 5 vezes) <br> - Na 6a tentativa, inserir a senha correta e clicar em "Entrar" |
|Critério de Êxito | Após a 5a tentativa incorreta, o sistema bloqueia o login e exibe uma mensagem informando o bloqueio temporário, mesmo que a senha correta seja informada na tentativa seguinte |
|  	|  	|

| **Caso de Teste** 	| **CT-06 – Recuperação de conta via código de segurança** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-003 – Recuperação de conta via e-mail e código de segurança |
| Objetivo do Teste 	| Verificar se o sistema envia um código de segurança para o e-mail do usuário e permite a redefinição da senha |
| Passos 	| - Acessar a tela de login <br> - Clicar em "Esqueci minha senha" <br> - Informar o e-mail cadastrado <br> - Verificar o recebimento do código de segurança no e-mail <br> - Inserir o código recebido na tela de recuperação <br> - Definir uma nova senha e confirmar |
|Critério de Êxito | O código é enviado para o e-mail informado, a nova senha é salva com sucesso e o usuário consegue fazer login com a nova senha |
|  	|  	|

| **Caso de Teste** 	| **CT-07 – Seleção de categoria no cadastro** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-002 – Vínculo entre perfis (categoria Noivo/Noiva/Padrinho/Madrinha/Convidado) |
| Objetivo do Teste 	| Verificar se o sistema permite ao usuário selecionar sua categoria de perfil durante o cadastro |
| Passos 	| - Acessar a tela de cadastro <br> - Preencher os campos obrigatórios (nome, e-mail, senha) <br> - Selecionar uma categoria de perfil entre as opções disponíveis (Noivo, Noiva, Padrinho, Madrinha, Convidado) <br> - Confirmar o cadastro |
|Critério de Êxito | O cadastro é realizado com sucesso e a categoria selecionada é salva corretamente no perfil do usuário |
|  	|  	|

| **Caso de Teste** 	| **CT-08 – Visualização do dashboard com orçamento** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-004 – Definição de teto orçamentário total para o evento |
| Objetivo do Teste 	| Verificar se o dashboard exibe corretamente o teto orçamentário definido pelo usuário |
| Passos 	| - Realizar login com um usuário do tipo Noivo ou Noiva <br> - Acessar o dashboard principal <br> - Definir ou editar o teto orçamentário total do evento <br> - Salvar o valor informado |
|Critério de Êxito | O valor do teto orçamentário é salvo e exibido corretamente no dashboard, refletindo o valor informado pelo usuário |
|  	|  	|

| **Caso de Teste** 	| **CT-09 – Validação de campos obrigatórios no cadastro** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RNF-003 – Interface intuitiva |
| Objetivo do Teste 	| Verificar se o sistema exibe mensagens de validação ao tentar submeter formulários com campos obrigatórios em branco |
| Passos 	| - Acessar a tela de cadastro <br> - Deixar todos os campos em branco <br> - Clicar no botão "Cadastrar" <br> - Observar as mensagens de validação exibidas |
|Critério de Êxito | O sistema exibe mensagens claras indicando quais campos obrigatórios precisam ser preenchidos e não permite o envio do formulário |
|  	|  	|

| **Caso de Teste** 	| **CT-10 – Persistência de sessão e auto-login** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RNF-001 – Sistema para Android e iOS (React Native/Expo) |
| Objetivo do Teste 	| Verificar se o sistema mantém a sessão do usuário ativa ao fechar e reabrir o aplicativo |
| Passos 	| - Realizar login com credenciais válidas <br> - Fechar completamente o aplicativo <br> - Reabrir o aplicativo |
|Critério de Êxito | O usuário é direcionado diretamente ao dashboard sem precisar realizar login novamente, demonstrando que a sessão foi persistida corretamente no dispositivo |
|  	|  	|

| **Caso de Teste** 	| **CT-11 – Seleção de plano no cadastro** 	|
|:---:	|:---:	|
|	Requisito Associado 	| Planos Free/Premium – Permitir que o usuário selecione um plano durante o cadastro |
| Objetivo do Teste 	| Verificar se o sistema permite a seleção de plano (Gratuito ou Premium) na tela de cadastro e salva corretamente no perfil do usuário |
| Passos 	| - Acessar a tela de cadastro <br> - Preencher todos os campos obrigatórios <br> - Selecionar o plano "Premium" <br> - Clicar no botão "Cadastrar" <br> - Verificar no perfil do usuário se o plano foi salvo como "premium" |
|Critério de Êxito | O plano selecionado é salvo corretamente no perfil do usuário e pode ser consultado após o login |
|  	|  	|

> **Links Úteis**:
> - [IBM - Criação e Geração de Planos de Teste](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Práticas e Técnicas de Testes Ágeis](http://assiste.serpro.gov.br/serproagil/Apresenta/slides.pdf)
> -  [Teste de Software: Conceitos e tipos de testes](https://blog.onedaytesting.com.br/teste-de-software/)
> - [Criação e Geração de Planos de Teste de Software](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
> - [UX Tools](https://uxdesign.cc/ux-user-research-and-user-testing-tools-2d339d379dc7)
