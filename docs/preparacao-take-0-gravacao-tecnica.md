# Preparacao Take 0 - Gravacao Tecnica

Este documento registra a preparacao tecnica para gravar a demonstracao do projeto Matrimonize - Etapa 4. O Take 0 nao entra no video final; ele serve apenas para deixar ambiente, app, arquivos e dados prontos antes da gravacao.

## 1. Diagnostico do projeto

- Projeto React Native/Expo com JavaScript.
- Gerenciador de pacotes: npm, confirmado pela existencia de `package-lock.json`.
- O projeto possui estrutura e dependencias compativeis com Expo, React Native, `expo-sqlite` e React Navigation.
- O app usa persistencia local SQLite via `expo-sqlite`.
- O servico principal de banco local existe em `src/services/DbServices.js`.
- Caminhos criticos confirmados no repositorio:
  - `src/screens/BudgetScreen.js`
  - `src/screens/PaymentScreen.js`
  - `src/services/GiftsData.js`
- Dependencias relevantes identificadas:
  - `expo`
  - `react-native`
  - `expo-sqlite`
  - `@react-navigation/native`
  - `@react-navigation/stack`
  - `@react-navigation/bottom-tabs`
  - `@react-native-async-storage/async-storage`
- Scripts relevantes identificados no `package.json`:
  - `npm run start`
  - `npm run android`
  - `npm run web`
  - `npm run ios`
  - `npm test`

Conclusao: o caminho recomendado para a gravacao e executar o app com Expo no Android Emulator. Nao usar Android Auto.

## 2. Setup recomendado

Prioridade: Android Emulator via Android Studio.

Comandos base para preparar e iniciar o projeto:

```powershell
npm install
npx expo start
```

Com o Metro Bundler aberto, pressionar:

```text
a
```

Alternativa, se o ambiente aceitar abrir direto no Android:

```powershell
npx expo start --android
```

Se houver problema de cache do Expo, usar:

```powershell
npx expo start -c
```

Observacao: nao foi identificada necessidade de backend, API externa, sincronizacao em nuvem, pagamento real ou banco remoto. A demonstracao deve tratar o app como MVP local com SQLite.

## 3. Como iniciar o emulador manualmente pelo Android Studio

O ADB esta instalado e respondeu:

```text
Android Debug Bridge version 1.0.41
Installed as C:\Users\HUGO\AppData\Local\Android\Sdk\platform-tools\adb.exe
```

Existe um AVD chamado:

```text
Medium_Phone_API_36.0
```

O comando `emulator -list-avds` listou o AVD, mas tambem retornou:

```text
CreateNamedPipe: Acesso negado. (5)
```

Recomendacao pratica: abrir e controlar o emulador manualmente pelo Android Studio, sem tentar gerenciar o emulador pelo Codex ou por comandos de terminal.

Passos:

1. Abrir o Android Studio.
2. Ir em `More Actions > Virtual Device Manager` ou `Device Manager`.
3. Iniciar o AVD `Medium_Phone_API_36.0`, se ele estiver disponivel.
4. Se precisar criar outro dispositivo, usar um modelo simples e estavel, como Pixel 6, Pixel 7 ou Pixel 8.
5. Usar uma imagem Android estavel.
6. Aguardar o Android iniciar completamente antes de abrir o app pelo Expo.

## 4. Confirmar conexao do emulador

Com o emulador ja aberto pelo Android Studio, confirmar que o ADB enxerga o dispositivo:

```powershell
adb devices
```

Resultado esperado:

```text
List of devices attached
emulator-5554   device
```

O identificador pode variar. O ponto importante e aparecer algum dispositivo com status `device`.

## 5. Como rodar o app

Na raiz do projeto:

```powershell
npm install
npx expo start
```

Depois, com o emulador aberto:

```text
pressionar a
```

Ou tentar diretamente:

```powershell
npx expo start --android
```

Se a tela nao atualizar, se o Metro reaproveitar estado antigo ou se houver comportamento estranho durante preparacao:

```powershell
npx expo start -c
```

Nao rodar comandos de build nativo ou Development Build durante a gravacao principal, a menos que apareca erro real de dependencia nativa que impeça o uso no Expo Go.

## 6. Plano B

Usar o Plano B apenas se o Android Emulator ficar instavel ou inviavel.

Plano B:

- Celular fisico Android.
- App Expo Go instalado no celular.
- Computador e celular na mesma rede.
- Rodar:

```powershell
npx expo start
```

- Abrir o QR Code no Expo Go.
- Espelhar a tela do celular no computador com `scrcpy`, preferencialmente via USB.

Quando usar:

- Android Emulator nao abre.
- `adb devices` nao lista o emulador corretamente.
- O emulador fica lento para gravacao.
- O Expo abre no celular, mas nao abre de forma confiavel no AVD.

O video ainda deve capturar a tela do computador, com o celular espelhado em uma janela. Nao gravar diretamente pelo celular fisico.

## 7. Layout ideal de gravacao

- VS Code ocupando a maior parte da tela.
- Emulador Android em janela lateral, simulando a tela de celular.
- Terminal minimizado ou posicionado abaixo, visivel apenas quando for necessario mostrar comando.
- Navegador e documentacoes fechados para reduzir poluicao visual.
- Zoom do VS Code aumentado para leitura clara no video.
- Emulador com escala confortavel, sem ficar pequeno demais.
- Notificacoes do Windows desativadas.
- Tema visual consistente no VS Code e no sistema.
- OBS, Xbox Game Bar ou outro gravador configurado antes de iniciar a fala.

## 8. Arquivos para deixar abertos no VS Code

Abrir estes arquivos antes de iniciar a gravacao:

- `App.js`
- `src/services/DbServices.js`
- `src/navigation/RootNavigator.js`
- `src/navigation/AppNavigator.js`
- `src/navigation/GuestAppNavigator.js`
- `src/contexts/AuthContext.js`
- `src/services/AuthService.js`
- `src/services/EventService.js`
- `src/services/GuestService.js`
- `src/services/TableService.js`
- `src/services/TaskService.js`
- `src/services/ExpenseService.js`
- `src/screens/BudgetScreen.js`
- `src/screens/PaymentScreen.js`
- `src/screens/GiftListScreen.js`
- `src/services/GiftsData.js`
- `docs/09-Registro de Testes de Software.md`

Nao usar caminhos inexistentes como:

- `src/screens/organizer/BudgetScreen.js`
- `src/screens/organizer/PaymentScreen.js`
- `src/data/GiftsData.js`

## 9. Checklist final do Take 0

### App

- Emulador aberto manualmente pelo Android Studio.
- `adb devices` listando o emulador com status `device`.
- Projeto iniciado com `npx expo start`.
- App Matrimonize abrindo no emulador.
- Login do organizador validado.
- Login do convidado validado.
- Dashboard abrindo com dados.
- Lista de convidados abrindo com codigo de convite visivel.
- Tarefas visiveis.
- Despesas visiveis.
- Alerta de orcamento em 80% ou 100% preparado.
- Plano Free/Premium acessivel.
- Lista de presentes abrindo.
- Painel visual abrindo.
- Mesas criadas:
  - Mesa Familia
  - Mesa Amigos
  - Mesa Padrinhos
  - Mesa Livre
- Uma mesa cheia preparada para demonstrar bloqueio.

### VS Code

- Arquivos da secao 8 abertos.
- `src/services/DbServices.js` pronto para mostrar SQLite local.
- `docs/09-Registro de Testes de Software.md` aberto para evidencias.
- Zoom ajustado para leitura.
- Explorador lateral organizado.

### Seed de dados de demonstracao

A preparacao dos dados do Take 0 agora pode ser feita pelo proprio app, sem backend, API ou seed automatico na abertura.

Arquivo responsavel:

- `src/services/DemoSeedService.js`

Funcoes exportadas:

- `seedDemoData()`
- `clearDemoData()`

Como executar no app:

1. Abrir a tela de Login no ambiente de desenvolvimento.
2. Tocar 5 vezes no titulo `Matrimonize`.
3. No alerta `Preparar dados de demonstracao?`, escolher:
   - `Preparar demo` para limpar a demo anterior e recriar os dados.
   - `Limpar demo` para remover apenas os dados claramente identificados como demo.
   - `Cancelar` para fechar sem alterar dados.

Usuarios criados:

- Organizador:
  - Nome: Hugo Organizador
  - E-mail: `org@matrimonize.com`
  - Senha: `123456`
  - Tipo real no banco: `NOIVO`
  - Plano: `premium`
- Convidado:
  - Nome: Pedro Convidado
  - E-mail: `convidado@matrimonize.com`
  - Senha: `123456`
  - Tipo real no banco: `CONVIDADO`
  - Plano: `free`

Evento criado:

- Nome: Casamento Ana e João
- Data: `20/12/2026`
- Orcamento total: `10000`
- Vinculado ao usuario `org@matrimonize.com`

Convidados criados:

- Maria Família - categoria `familia` - RSVP `pendente`
- Carlos Família - categoria `familia` - RSVP `confirmado`
- Pedro Amigo - categoria `amigos` - RSVP `confirmado`
- Lucas Padrinho - categoria `padrinho` - RSVP `confirmado`
- Julia Madrinha - categoria `madrinha` - RSVP `confirmado`
- Convidado Livre - categoria `amigos` - RSVP `confirmado`

Codigo de convite conhecido:

- Pedro Amigo: `DEMO123`
- O usuario `convidado@matrimonize.com` ja fica vinculado ao convidado Pedro Amigo para permitir login direto na demo.

Tarefas criadas:

- Confirmar buffet - pendente
- Enviar convites - pendente
- Reservar salão - concluida

Despesas criadas:

- Buffet - previsto `5000` - pago `5000`
- Decoração - previsto `3000` - pago `3000`
- Total pago: `8000`
- Com orcamento `10000`, a tela de orcamento deve demonstrar o alerta de 80%.

Mesas criadas:

- Mesa Família - capacidade `4` - tipo `familia`
- Mesa Amigos - capacidade `2` - tipo `amigos`
- Mesa Padrinhos - capacidade `2` - tipo `padrinhos`
- Mesa Livre - capacidade `1` - tipo `livre`

Mesa cheia preparada:

- `Mesa Livre` recebe `Convidado Livre`.
- Como a capacidade e `1`, a regra de bloqueio por capacidade do `TableService` deve impedir outro convidado de escolher essa mesa.

Painel visual:

- Paleta criada:
  - Roxo: `#5B1E82`
  - Branco: `#FFFFFF`
  - Dourado: `#D4AF37`
- Guia de traje criado:
  - `Esporte fino / social`

Presentes:

- O seed nao cria reservas de presentes.
- A demonstracao da lista de presentes deve usar os dados existentes em `src/services/GiftsData.js`.

Free/Premium:

- O organizador da demo e `premium` para liberar fluxos uteis na gravacao.
- Para demonstrar bloqueio do Free, usar o caminho manual de cadastro/upgrade ou outro usuario Free criado no fluxo normal. O seed nao implementa pagamento real.

Como limpar:

- Na tela de Login, tocar 5 vezes em `Matrimonize` e escolher `Limpar demo`.
- A limpeza remove apenas registros ligados aos e-mails `org@matrimonize.com`, `convidado@matrimonize.com`, ao evento `Casamento Ana e João` ou ao codigo `DEMO123`.

### Dados de demonstracao

- Usuario organizador preparado.
- Usuario convidado preparado.
- Evento de teste criado.
- Codigo de convite anotado.
- Convidados cadastrados.
- Tarefas cadastradas.
- Despesas cadastradas.
- Mesas cadastradas.
- Mesa cheia preparada.
- Recursos Free/Premium testados antes da gravacao.

### Linguagem segura

- Dizer que o app usa persistencia local com SQLite.
- Dizer que o MVP roda localmente com Expo/React Native.
- Dizer que o pagamento e fluxo demonstrativo/local, sem pagamento real.
- Dizer que nao ha backend ou banco em nuvem nesta versao.

### Frases proibidas

- Nao dizer que existe backend.
- Nao dizer que existe API online.
- Nao dizer que existe sincronizacao em nuvem.
- Nao dizer que existe pagamento real.
- Nao dizer que Android Auto foi usado.
- Nao dizer que o banco esta em servidor remoto.

## 10. Problemas encontrados e correcoes

Problemas reais encontrados:

- `adb version` funcionou e confirmou ADB instalado.
- `emulator -list-avds` listou `Medium_Phone_API_36.0`, mas retornou `CreateNamedPipe: Acesso negado. (5)`.
- Por esse motivo, a recomendacao e abrir o emulador manualmente pelo Android Studio.

Comandos usados no diagnostico:

```powershell
git status --short --branch
git pull --ff-only origin main
Get-ChildItem -Force
Get-Content package.json
Get-Content app.json
Get-Content App.js
Get-Content src\services\DbServices.js
rg --files src docs
adb version
emulator -list-avds
```

Arquivos alterados:

- `docs/preparacao-take-0-gravacao-tecnica.md`

Nao foram feitas alteracoes no codigo do app, regras de negocio, arquitetura, backend, API, pagamento, banco ou documento 09.

## 11. Riscos restantes antes da gravacao

- O emulador pode precisar ser aberto manualmente pelo Android Studio.
- O Expo pode precisar limpar cache com `npx expo start -c`.
- Os dados de demonstracao podem precisar ser preparados manualmente no app.
- Nao tentar abrir o banco fisico durante a gravacao principal.
- Se o emulador ficar instavel, usar celular fisico com Expo Go e espelhamento via `scrcpy`.
