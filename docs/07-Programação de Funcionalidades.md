# Programação de Funcionalidades

## Relatório de Funcionalidades

Esta seção apresenta o mapeamento das funcionalidades atualmente disponíveis no aplicativo Matrimonize, relacionando os requisitos funcionais definidos na especificação do projeto com as telas, arquivos e estado atual da implementação.

Na Etapa 4, o aplicativo evoluiu de uma base predominantemente navegável para um conjunto mais amplo de fluxos implementados em React Native/Expo com persistência local em SQLite. Ainda assim, a documentação diferencia funcionalidades implementadas, funcionalidades implementadas e evidenciadas, funcionalidades parcialmente implementadas e itens pendentes de consolidação formal dos registros de teste.

## 1. Requisitos Funcionais

| ID | Requisito | Arquivo/Tela relacionado | Status | Observação |
|---|---|---|---|---|
| RF-001 | Permitir o cadastro de novos usuários com Nome, E-mail e Senha. | `src/screens/CadastroScreen.js`, `src/contexts/AuthContext.js`, `src/services/AuthService.js` | Funcional | O cadastro possui campos obrigatórios, validação básica de e-mail, telefone, senha e confirmação, com persistência local via fluxo de autenticação. |
| RF-002 | Permitir seleção de categoria de perfil no Login e no Cadastro. | `src/screens/LoginScreen.js`, `src/screens/CadastroScreen.js` | Parcialmente implementado | O cadastro permite Noivo, Noiva e Convidado. Padrinho e Madrinha não aparecem como perfis de usuário no cadastro; eles são tratados como categorias de convidado no fluxo de convidados/mesas. |
| RF-003 | Oferecer escolha de plano no cadastro: Gratuito ou Premium. | `src/screens/CadastroScreen.js`, `src/screens/PaymentScreen.js`, `src/screens/AccountScreen.js`, `src/services/AuthService.js`, `src/services/GuestService.js` | Implementado no código, pendente de consolidação completa no Doc 09 | O cadastro permite selecionar Free/Premium para noivos/organizadores, o fluxo Premium direciona para pagamento simulado e o plano Free aplica limite de 50 convidados. Quando o perfil selecionado é Convidado, a seleção de plano é ocultada e o usuário informa o código do convite, pois o plano pertence ao organizador/noivos. |
| RF-004 | Implementar fluxo de recuperação de conta com envio de código de verificação. | `src/screens/ForgotPasswordScreen.js`, `src/screens/CodeVerificationScreen.js`, `src/screens/NewPasswordScreen.js`, `src/services/AuthService.js` | Implementado via simulação local | O fluxo possui geração/validação local de código e redefinição de senha no MVP. Não há envio real de e-mail ou integração externa. |
| RF-005 | Exibir gráfico circular de progresso financeiro. | `src/screens/DashboardScreen.js`, `src/services/ExpenseService.js` | Parcialmente implementado | O Dashboard exibe círculo de progresso financeiro com dados calculados a partir das despesas e orçamento do evento, mas ainda é uma representação visual simples, não um gráfico circular analítico completo. |
| RF-006 | Exibir card informativo de convidados: total, confirmados e pendentes. | `src/screens/DashboardScreen.js`, `src/screens/GuestsScreen.js`, `src/services/GuestService.js` | Funcional | O Dashboard e a tela de convidados exibem totais calculados por status RSVP a partir dos dados cadastrados. |
| RF-007 | Exibir card informativo de tarefas: total e pendentes. | `src/screens/DashboardScreen.js`, `src/screens/TasksScreen.js`, `src/services/TaskService.js` | Funcional | O Dashboard consulta o serviço de tarefas e exibe total e pendentes com base nas tarefas cadastradas. |
| RF-008 | Exibir contador regressivo para a data do evento. | `src/screens/DashboardScreen.js` | Funcional | O Dashboard calcula e exibe os dias restantes para a data do evento, incluindo mensagens para evento no dia ou já realizado. |
| RF-009 | Implementar barra de navegação inferior para Home, Convidados, Adicionar, Finanças e Tarefas. | `src/navigation/AppNavigator.js` | Funcional | A navegação inferior existe com abas Home, Convidados, Adicionar, Finanças e Tarefas. |
| RF-010 | Sincronizar em tempo real as atualizações entre perfis vinculados. | Não implementado | Pendente | Não há backend, API, realtime database ou sincronização em tempo real entre usuários. A persistência atual é local. |
| RF-011 | Disponibilizar interface de RSVP interativa para convidados externos. | `src/screens/GuestEventDetailScreen.js`, `src/screens/LinkGuestScreen.js`, `src/services/GuestService.js` | Parcialmente implementado | O convidado pode vincular convite por código e acessar detalhes do evento no aplicativo, incluindo confirmação/recusa e escolha de mesa. Ainda não há interface externa pública fora do app. Informações financeiras internas, como custo estimado por pessoa, não são exibidas ao convidado. |
| RF-012 | Permitir encerramento da sessão via Logout. | `src/screens/DashboardScreen.js`, `src/screens/AccountScreen.js`, `src/navigation/RootNavigator.js` | Funcional | O logout está disponível e retorna o usuário para a área pública, encerrando a sessão local. |
| RF-013 | Disponibilizar lista de presentes por convidado. | `src/screens/GiftListScreen.js`, `src/services/GiftsData.js`, `src/navigation/GuestAppNavigator.js`, `src/screens/GuestEventDetailScreen.js` | Implementada em versão MVP, pendente de evidência formal no Doc 09 | Existe tela de lista de presentes com dados estáticos/mock e marcação temporária de reserva em memória. A reserva não persiste em banco nesta versão. O acesso à lista é tratado como recurso Premium do casamento. |
| RF-014 | Aplicar limites dos planos Free e Premium. | `src/screens/CadastroScreen.js`, `src/screens/PremiumUpgradeScreen.js`, `src/screens/AccountScreen.js`, `src/services/GuestService.js`, `src/services/AuthService.js`, `src/screens/WeddingPanelScreen.js`, `src/screens/FinancialReportScreen.js`, `src/screens/GuestEventDetailScreen.js`, `src/services/EventService.js` | Implementado no código, com evidências visuais existentes, pendente de consolidação completa no Doc 09 | O plano Free limita o cadastro a 50 convidados e restringe recursos avançados. O plano Premium libera recursos adicionais, incluindo painel visual/paleta/guia, lista de presentes e recursos financeiros/exportação quando aplicável. Existem imagens de evidência na raiz do projeto, mas os registros formais CT-14/CT-16 ainda precisam ser consolidados no Doc 09. A regra de 1 evento no plano Free não deve ser considerada aprovada sem evidência específica. |
| RF-015 | Validar CPF e bandeira do cartão no fluxo de pagamento/upgrade. | `src/screens/PaymentScreen.js`, `src/services/PaymentService.js`, `src/utils/validators.js` | Implementado no código, pendente de registro de evidências | A tela de pagamento usa validação de CPF, validação de número de cartão, validade, CVV e detecção de bandeira Visa/Mastercard. Não há registro formal de CT-17/CT-18 no Doc 09 nesta atualização. |
| RF-016 | Exibir alerta visual de orçamento. | `src/screens/BudgetScreen.js`, `src/screens/FinancialReportScreen.js`, `src/screens/DashboardScreen.js` | Implementado parcialmente, pendente de evidência formal | Há lógica para alertas de 80% e 100% do orçamento nas telas financeiras. O registro formal dos CT-19/CT-20 ainda não consta no Doc 09, portanto a funcionalidade não deve ser tratada como testada/aprovada formalmente. |
| RF-017 | Permitir busca e filtro de convidados. | `src/screens/GuestsScreen.js`, `src/services/GuestService.js` | Implementado no código, pendente de consolidação formal dos registros de teste/evidências | A tela de convidados possui busca textual por nome e filtros por status RSVP: todos, confirmados, pendentes e recusados. Há evidências em pastas de relatório do responsável, mas o Doc 09 ainda não registra CT-21/CT-22. |
| RF-018 | Exibir próximas tarefas no Dashboard. | `src/screens/DashboardScreen.js`, `src/screens/TasksScreen.js`, `src/services/TaskService.js` | Implementado no código, pendente de consolidação formal dos registros de teste/evidências | O Dashboard lista até três próximas tarefas pendentes, ordenadas por prazo quando há data cadastrada. Há evidências em pastas de relatório do responsável, mas o Doc 09 ainda não registra CT-23. |
| RF-019 | Controlar mesas dos convidados. | `src/screens/TablesScreen.js`, `src/screens/GuestsScreen.js`, `src/screens/GuestEventDetailScreen.js`, `src/screens/AddGuestScreen.js`, `src/screens/LinkGuestScreen.js`, `src/services/TableService.js`, `src/services/GuestService.js`, `src/services/DbServices.js` | Implementado, testado e evidenciado | O organizador cria mesas com nome, capacidade e público/tipo: livre, família, amigos e padrinhos. O convidado é cadastrado com categoria família, amigos, padrinho ou madrinha, vincula o convite por código e escolhe mesa compatível com sua categoria. Mesa livre aparece para todos; mesa família aparece para família; mesa amigos aparece para amigos; mesa padrinhos aparece para padrinho e madrinha. Mesa cheia não fica disponível. O organizador visualiza “Mesa: Sem mesa” ou “Mesa: Nome da mesa”. O Doc 09 registra CT-24, CT-25 e CT-26 com evidências em `docs/evidencias-etapa-4/mesas/`. |

## 2. Requisitos Não Funcionais

| ID | Categoria | Status no app atual | Observação |
|---|---|---|---|
| RNF-001 | Interface | Parcialmente atendido | O app segue identidade visual baseada em roxo e branco, com telas adicionais para planos, mesas, presentes e painel visual. Ainda cabe revisão final de consistência visual antes da entrega. |
| RNF-002 | Feedback | Parcialmente atendido | Existem mensagens de erro, sucesso, bloqueio e alerta em fluxos como cadastro, pagamento, convidados, mesas, orçamento e recursos Premium. A cobertura formal dos testes ainda precisa ser consolidada para todos os módulos. |
| RNF-003 | Portabilidade | Parcialmente atendido | O projeto utiliza Expo/React Native, mas os testes práticos em ambientes-alvo ainda precisam ser consolidados pela equipe. |
| RNF-004 | Usabilidade | Parcialmente atendido | A navegação entre telas principais funciona e os fluxos de convidado foram ajustados para esconder plano de convidados e remover informação financeira interna da tela do convidado. Testes de usabilidade adicionais só devem ser registrados se forem executados. |
| RNF-005 | Segurança | Parcialmente atendido | Há autenticação e persistência local, mas ainda não há backend, sincronização remota, armazenamento seguro formal ou criptografia completa de dados sensíveis em produção. |
| RNF-006 | Disponibilidade | Parcialmente atendido | Algumas telas exibem estados vazios, bloqueios e orientações. Recursos Premium exibem bloqueios quando acessados por contas Free. |
| RNF-007 | Validação de dados | Implementado parcialmente, pendente de evidência formal | Há validações em cadastro, pagamento, CPF, cartão, plano selecionado, limite de convidados Free e capacidade de mesas. CTs de pagamento e planos ainda precisam de consolidação formal no Doc 09. |
| RNF-011 | Assinatura | Implementado no código, pendente de consolidação documental | O fluxo Free/Premium é simulado no MVP, com alteração de plano, pagamento simulado e restrição/liberação de recursos por plano. As evidências visuais existem, mas ainda precisam ser organizadas e registradas formalmente. |
| RNF-012 | Organização de convidados por mesa | Implementado, testado e evidenciado | A interface de mesas informa ocupação, capacidade, tipo/público da mesa e bloqueia escolhas incompatíveis ou sem vaga. CT-24, CT-25 e CT-26 estão registrados no Doc 09. |

## 3. Funcionalidades da Etapa 4 por Situação

As funcionalidades abaixo foram classificadas conforme o estado real observado na implementação e nos registros existentes. Esta seção não substitui o Registro de Testes de Software; ela apenas resume o status de programação e documentação.

### Implementadas, testadas e evidenciadas

- Controle de mesas dos convidados: implementado com cadastro de mesas, tipo/público, capacidade, ocupação, escolha pelo convidado, compatibilidade por categoria e bloqueio de mesa cheia. Evidenciado no Doc 09 pelos CT-24, CT-25 e CT-26.
- Escolha de mesa pelo convidado: implementada no detalhe do evento do convidado, com listagem apenas de mesas compatíveis e disponíveis.
- Bloqueio de mesa cheia: implementado no serviço de mesas e evidenciado no Doc 09.

### Implementadas no código, pendentes de consolidação formal de evidências

- Planos Free/Premium: implementados no código com limite de 50 convidados no Free, recursos bloqueados para Free e liberados para Premium. Existem evidências visuais na raiz do projeto, mas os registros CT-14/CT-16 ainda precisam ser consolidados no Doc 09.
- Busca e filtro de convidados: implementados em `GuestsScreen`, com busca por nome e filtro por status RSVP. Evidências existem em pastas de relatório, mas ainda não estão consolidadas no Doc 09.
- Próximas tarefas no Dashboard: implementadas em `DashboardScreen`, com exibição de até três tarefas pendentes. Evidências existem em pastas de relatório, mas ainda não estão consolidadas no Doc 09.
- Validação de CPF, cartão e bandeira: implementada em `PaymentScreen` e `utils/validators.js`, pendente de registro formal de evidências no Doc 09.

### Implementadas parcialmente ou em versão MVP

- Lista de presentes por convidado: implementada em versão MVP com dados estáticos/mock e marcação temporária de reserva em memória. A reserva não persiste em banco nesta versão e ainda depende de evidência formal no Doc 09.
- Alertas de orçamento: implementados parcialmente nas telas financeiras, com lógica de alerta para 80% e 100% do orçamento. Ainda dependem de evidência formal e revisão documental dos CT-19/CT-20.
- Interface de RSVP do convidado: implementada no app com vínculo por código, confirmação/recusa e detalhe do evento. Ainda não representa uma interface externa pública fora do aplicativo.

### Pendentes ou fora do escopo atual

- Sincronização em tempo real entre usuários: pendente, pois o projeto permanece com persistência local.
- Envio real de e-mail na recuperação de senha: pendente; o MVP utiliza simulação local de código.
- Regra de limite de 1 evento no plano Free: não deve ser considerada aprovada sem evidência específica e registro formal.

## 4. Backlog de Melhorias

As melhorias abaixo ficam registradas como backlog e não devem ser consideradas funcionalidades prontas:

- Checklist rápido do convidado.
- Link de localização do evento.
- Persistência em banco para reserva de presentes.
- Organização das evidências visuais de planos em pasta própria de documentação.
- Consolidação dos registros CT-12 a CT-23 no Doc 09, conforme evidências dos responsáveis.

## 5. Considerações sobre a Implementação Atual

A implementação atual já ultrapassa uma base apenas visual em vários fluxos, especialmente cadastro, autenticação local, evento, convidados, tarefas, orçamento, pagamento simulado, upgrade de plano, recursos Premium, lista de presentes MVP e controle de mesas.

Para fins de documentação acadêmica da Etapa 4, o status de cada funcionalidade deve ser interpretado em três níveis: implementação no código, evidência visual ou técnica disponível, e registro formal no Doc 09. O controle de mesas já possui os três níveis concluídos. As demais funcionalidades implementadas devem ser consolidadas nos registros de teste somente quando suas evidências forem revisadas pelos responsáveis, evitando marcar como aprovado aquilo que ainda não foi formalmente evidenciado.
