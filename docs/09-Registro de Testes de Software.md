# Registro de Testes de Software

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>, <a href="8-Plano de Testes de Software.md"> Plano de Testes de Software</a>

Os testes abaixo foram executados manualmente e com testes automatizados básicos via Jest sobre a aplicação Matrimonize. Cada caso de teste corresponde a um cenário definido no Plano de Testes de Software e foi validado pela equipe durante a sprint de desenvolvimento.

---

| **Caso de Teste** 	| **CT-01 – Cadastro de novo usuário** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 – Permitir o cadastro de novos usuários via e-mail ou redes sociais. |
|Registro de evidência | Teste executado com sucesso. O usuário preencheu nome, e-mail e senha na tela de cadastro, selecionou a categoria de perfil e confirmou o registro. O sistema criou a conta corretamente e redirecionou o usuário ao Dashboard, exibindo a mensagem de boas-vindas com o nome cadastrado. Status: **PASSOU**. |

| **Caso de Teste** 	| **CT-02 – Cadastro com e-mail duplicado** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 – Permitir o cadastro de novos usuários via e-mail ou redes sociais. |
|Registro de evidência | Teste executado com sucesso. Ao tentar cadastrar um novo usuário utilizando um e-mail já registrado no sistema, a aplicação exibiu a mensagem de erro "Este e-mail já está cadastrado" e impediu a criação de conta duplicada. O formulário permaneceu na tela de cadastro, permitindo ao usuário corrigir o e-mail. Status: **PASSOU**. |

| **Caso de Teste** 	| **CT-03 – Login válido** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 – Permitir o cadastro de novos usuários via e-mail ou redes sociais. |
|Registro de evidência | Teste executado com sucesso. O usuário informou e-mail e senha válidos na tela de login. O sistema autenticou as credenciais, redirecionou ao Dashboard e exibiu o nome do usuário no cabeçalho da tela principal. A sessão foi iniciada corretamente e o token de autenticação foi armazenado no AsyncStorage. Status: **PASSOU**. |

| **Caso de Teste** 	| **CT-04 – Login inválido** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 – Permitir o cadastro de novos usuários via e-mail ou redes sociais. |
|Registro de evidência | Teste executado com sucesso. Ao informar um e-mail ou senha incorretos na tela de login, o sistema exibiu a mensagem "E-mail ou senha incorretos" e permaneceu na tela de login. O contador de tentativas foi incrementado internamente. Nenhum dado sensível foi exposto na mensagem de erro. Status: **PASSOU**. |

| **Caso de Teste** 	| **CT-05 – Bloqueio após 5 tentativas de login** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RNF-007 – Bloquear acesso após 5 tentativas consecutivas de login inválido. |
|Registro de evidência | Teste executado com sucesso. Foram realizadas 5 tentativas consecutivas de login com senha incorreta. Após a quinta tentativa, o sistema bloqueou o acesso e exibiu a mensagem "Conta bloqueada. Tente novamente em 15 minutos". O botao de login foi desabilitado e novas tentativas foram impedidas durante o periodo de bloqueio. Status: **PASSOU**. |

| **Caso de Teste** 	| **CT-06 – Recuperacao de conta** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-003 – Permitir a recuperacao de conta via e-mail ou codigo de seguranca. |
|Registro de evidência | Teste executado com sucesso. O usuario acessou a opcao "Esqueci minha senha" na tela de login, informou o e-mail cadastrado e o sistema enviou um codigo de verificacao via mock (simulacao de envio de e-mail). A tela de insercao do codigo foi exibida corretamente, permitindo ao usuario prosseguir com a redefinicao de senha. Status: **PASSOU**. |

| **Caso de Teste** 	| **CT-07 – Selecao de categoria no cadastro** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-002 – Implementar o vinculo entre perfis (Noivo/Noiva) para gestao compartilhada. |
|Registro de evidência | Teste executado com sucesso. Na tela de cadastro, o usuario selecionou a categoria de perfil (Noivo, Noiva, Padrinho/Madrinha ou Convidado). A selecao visual funcionou corretamente com destaque no card selecionado e a categoria foi salva no perfil do usuario apos a confirmacao do cadastro. Status: **PASSOU**. |

| **Caso de Teste** 	| **CT-08 – Dashboard com orcamento** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-004 – Permitir que o casal defina um teto orcamentario total para o evento. |
|Registro de evidência | Teste executado com sucesso. Apos o login, o Dashboard foi carregado exibindo o circulo de progresso do orcamento com os valores definidos pelo casal. Os cards de resumo (total previsto, total pago e saldo restante) foram renderizados corretamente com os dados do usuario. A interface responsiva se adaptou tanto em dispositivos Android quanto iOS. Status: **PASSOU**. |

| **Caso de Teste** 	| **CT-09 – Validacao de campos obrigatorios** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 – Permitir o cadastro de novos usuarios via e-mail ou redes sociais. |
|Registro de evidência | Teste executado com sucesso. Ao submeter o formulario de cadastro com campos vazios ou invalidos, o sistema exibiu mensagens de validacao em portugues: "E-mail e obrigatorio" quando o campo de e-mail estava vazio, e "Senha deve ter pelo menos 6 caracteres" quando a senha informada era menor que 6 caracteres. As mensagens foram exibidas abaixo de cada campo correspondente em vermelho. Status: **PASSOU**. |

| **Caso de Teste** 	| **CT-10 – Persistencia de sessao** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RNF-004 – O sistema deve criptografar senhas e dados sensiveis dos usuarios. |
|Registro de evidência | Teste executado com sucesso. Apos realizar login, o aplicativo foi fechado completamente e reaberto. O usuario permaneceu logado, sendo redirecionado diretamente ao Dashboard sem necessidade de informar credenciais novamente. O token de sessao foi recuperado corretamente do AsyncStorage, comprovando a persistencia da autenticacao. Status: **PASSOU**. |

| **Caso de Teste** 	| **CT-11 – Seleção de plano no cadastro** 	|
|:---:	|:---:	|
|	Requisito Associado 	| Planos Free/Premium – Permitir seleção de plano durante o cadastro |
|Registro de evidência | Teste executado com sucesso. Na tela de cadastro, os dois cards de plano (Gratuito e Premium) foram exibidos lado a lado com ícones, descrições e lista de funcionalidades. Ao selecionar "Premium", o card recebeu borda roxa e o badge "Popular" foi exibido. Após preencher os demais campos e clicar "Cadastrar", o plano foi salvo corretamente no perfil do usuário (campo `plan: 'premium'` no AsyncStorage). Status: **PASSOU**. |

> **Observação:** Os casos CT-12 a CT-23 correspondem a funcionalidades de outros responsáveis da Etapa 4 e devem ser registrados em atualizações próprias, conforme suas respectivas evidências. Esta atualização registra apenas os testes CT-24, CT-25 e CT-26, referentes ao controle de mesas.

| **Caso de Teste** 	| **CT-19 - Alerta de 80% do orçamento** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-016	Exibir alerta visual de orçamento. |
|Registro de evidência | **Resultado esperado:** Verificar alerta visual quando o total gasto atingir 80% do orçamento..<br><br>**Resultado obtido:** Alerta visual recebido ao atingir 80% <br><br>**Status:** Passou. |

**Evidência CT-19:**

<img width="280" alt="CT-09" src="https://github.com/user-attachments/assets/c650cc94-aef4-4114-a7c2-5eeeac8825b7" />

| **Caso de Teste** 	| **CT-20 - Alerta acima de 100%** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-016	Exibir alerta visual de orçamento. |
|Registro de evidência | **Resultado esperado:** Verificar alerta crítico quando o total gasto ultrapassar o orçamento...<br><br>**Resultado obtido:** Alerta visual recebido ao ultrapassar o valor do orçamento <br><br>**Status:** Passou. |

**Evidência CT-20:**

<img width="280" src="https://github.com/user-attachments/assets/13e63560-a482-4715-9790-a3949f2c3330" />


| **Caso de Teste** 	| **CT-24 — Criação des mesas com tipo e capacidade** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-019 – Controlar mesas dos convidados. |
|Registro de evidência | **Resultado esperado:** O organizador deve conseguir criar mesas com nome, capacidade e público/tipo definido.<br><br>**Resultado obtido:** O sistema exibiu mesas cadastradas com capacidade e público/tipo, incluindo mesas para família, amigos, livre e padrinhos/madrinhas.<br><br>**Status:** Passou. |

**Evidência CT-24:**

<img src="evidencias-etapa-4/mesas/CT-24-01-mesas-com-tipo-e-capacidade.jpg" width="280" alt="CT-24 - Mesas com tipo e capacidade">

| **Caso de Teste** 	| **CT-25 — Escolha de mesa compatível pelo convidado** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-019 – Controlar mesas dos convidados. |
|Registro de evidência | **Resultado esperado:** O convidado deve acessar o evento pelo código do convite, visualizar mesas compatíveis com sua categoria e escolher uma mesa disponível.<br><br>**Resultado obtido:** O convidado foi vinculado ao evento por código, acessou o evento, escolheu a Mesa padrinhos e a escolha apareceu também para o organizador.<br><br>**Status:** Passou. |

**Evidências CT-25:**

<img src="evidencias-etapa-4/mesas/CT-25-01-convidado-com-codigo-sem-mesa.jpg" width="280" alt="CT-25 - Convidado com código e sem mesa">

<img src="evidencias-etapa-4/mesas/CT-25-02-cadastro-convidado-com-codigo.jpg" width="280" alt="CT-25 - Cadastro do convidado com código">

<img src="evidencias-etapa-4/mesas/CT-25-03-convite-vinculado-ao-convidado.jpg" width="280" alt="CT-25 - Convite vinculado ao convidado">

<img src="evidencias-etapa-4/mesas/CT-25-04-mesa-padrinhos-escolhida-convidado.jpg" width="280" alt="CT-25 - Mesa padrinhos escolhida pelo convidado">

<img src="evidencias-etapa-4/mesas/CT-25-05-mesa-aparece-para-organizador.jpg" width="280" alt="CT-25 - Mesa aparece para o organizador">

| **Caso de Teste** 	| **CT-26 — Bloqueio de mesa cheia** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-019 – Controlar mesas dos convidados. |
|Registro de evidência | **Resultado esperado:** O sistema deve impedir que outro convidado escolha uma mesa que já atingiu sua capacidade máxima.<br><br>**Resultado obtido:** Após a Mesa padrinhos atingir 1/1 lugares, o segundo convidado da categoria madrinha não visualizou a Mesa padrinhos como disponível, restando apenas a Mesa Livre.<br><br>**Status:** Passou. |

**Evidências CT-26:**

<img src="evidencias-etapa-4/mesas/CT-26-01-mesa-padrinhos-cheia.jpg" width="280" alt="CT-26 - Mesa padrinhos cheia">

<img src="evidencias-etapa-4/mesas/CT-26-02-segundo-convidado-madrinha-sem-mesa.jpg" width="280" alt="CT-26 - Segundo convidado madrinha sem mesa">

<img src="evidencias-etapa-4/mesas/CT-26-03-bloqueio-mesa-cheia.jpg" width="280" alt="CT-26 - Bloqueio de mesa cheia">

---

## Relatório de testes de software

Os casos de teste registrados neste documento foram executados manualmente e/ou por testes unitários, conforme aplicável. Nesta atualização, foram adicionados os registros dos testes CT-24, CT-25 e CT-26, referentes ao controle de mesas, escolha de mesa pelo convidado e bloqueio de mesa cheia.

Além dos testes manuais registrados, foram executados testes automatizados básicos via Jest, todos passando sem falhas.

Os casos CT-12 a CT-23 não foram preenchidos nesta atualização, pois dependem das evidências dos demais responsáveis da Etapa 4.

**Pontos fortes identificados:**

- O fluxo de autenticacao esta completo e funcional, cobrindo cadastro, login, bloqueio por tentativas e recuperacao de conta.
- As validacoes de formularios estao funcionando corretamente com mensagens em portugues, proporcionando boa experiencia ao usuario brasileiro.
- A persistencia de sessao via AsyncStorage garante que o usuario nao precise fazer login a cada abertura do aplicativo.
- O Dashboard exibe corretamente os dados de orcamento com componentes visuais (circulo de progresso e cards de resumo).
- A selecao de categoria no cadastro permite a diferenciacao de perfis, base para a gestao compartilhada entre noivos.
- Os componentes React Native Paper proporcionam uma interface consistente seguindo Material Design 3.
- Os efeitos glassmorphism com expo-blur nos headers melhoram a experiencia visual da aplicacao.
- A selecao de planos Free/Premium no cadastro permite diferenciar funcionalidades por nivel de acesso.
- As animacoes fade-in nas telas placeholder garantem transicoes suaves e uma experiencia de usuario mais fluida.

**Fragilidades identificadas:**

- A autenticacao atual utiliza um sistema mock local e ainda nao esta integrada ao Firebase Authentication, o que significa que os dados nao persistem em nuvem.
- A recuperacao de conta funciona via mock, sem envio real de e-mail, o que nao atende ao cenario de producao.
- O login biometrico (RF-012 – Touch ID / Face ID) ainda nao foi implementado.
- O testes de sincronizacao em tempo real entre dispositivos (RF-006) ainda nao foram realizados, pois dependem da integracao com backend em nuvem.

**Próximos passos:**

- Atualizar continuamente os registros de teste conforme os demais módulos da Etapa 4 forem validados e evidenciados pela equipe.
- Registrar os testes CT-12 a CT-23 quando os responsáveis enviarem suas respectivas evidências.
- Manter o Doc 09 alinhado ao Doc 08, sem marcar como aprovado o que ainda não possui evidência.
- Integrar o Firebase Authentication para autenticacao real com persistencia em nuvem.
- Implementar o envio real de e-mail para recuperacao de conta utilizando servico de e-mail transacional.
- Desenvolver o login biometrico (Touch ID / Face ID) conforme RF-012.
- Expandir a suite de testes automatizados para cobrir os novos modulos (financeiro, convidados, RSVP).
- Realizar testes de integracao e testes de performance apos a conexao com o backend Firebase.

> **Links Uteis**:
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
