# Documentação de Contexto

## Introdução

O planejamento de um evento social de grande porte, como um casamento, envolve um controle financeiro rigoroso, alinhamento de expectativas e a coordenação detalhada de múltiplos agentes e convidados (ALLEN et al., 2012). Atualmente, esse processo é frequentemente fragmentado, gerando estresse e desorganização.

O projeto **Matrimonize** surge com o objetivo de centralizar a organização de um evento matrimonial, substituindo planilhas e contatos dispersos por um ecossistema focado exclusivamente em dispositivos móveis. O aplicativo viabiliza a gestão colaborativa do casal em tempo real.

A justificativa do projeto pauta-se na necessidade de modernizar e digitalizar o setor de eventos sociais, reduzindo desperdícios financeiros, de tempo e de recursos materiais. O público-alvo abrange, de forma interconectada, os casais em fase de planejamento e os convidados do evento.

## Problema

A organização de um casamento é, historicamente, um processo fragmentado e exaustivo. Segundo dados do setor, o gasto médio de um casamento no Brasil comumente ultrapassa os **R$ 40 mil**, tornando o controle orçamentário um fator crítico de sucesso para o evento (ABRAFESTA, 2022).

Os organizadores lidam com um volume massivo de informações descentralizadas:

- Orçamentos controlados em planilhas estáticas que se desatualizam rapidamente e não refletem a realidade para todas as partes envolvidas.
- Dificuldades operacionais na consolidação do número exato de presenças.
- O alinhamento de expectativas visuais — como a definição de tons específicos para trajes de madrinhas, mães e padrinhos — frequentemente resulta em ruídos de comunicação e frustrações.

O contexto desse problema insere-se na dinâmica familiar moderna, onde a ausência de um aplicativo unificado de gestão gera estouros orçamentários, alta carga de ansiedade e considerável desperdício logístico decorrente da imprecisão em dados essenciais de planejamento.

## Objetivos

**Objetivo Geral:** Desenvolver um aplicativo móvel para solucionar a descentralização do planejamento de eventos sociais, centralizando a organização de um casamento através de ferramentas de gestão colaborativa.

**Objetivos Específicos:**

1. Implementar um módulo de **Gestão Financeira Compartilhada** que viabilize o controle do orçamento (planejado *versus* consumido) com sincronização em tempo real, garantindo que lançamentos de despesas efetuados por um usuário atualizem a tela do outro instantaneamente no celular.

2. Criar um **Painel Visual de Trajes** que permita a definição exata de paletas de cores, gerando guias digitais padronizados para evitar erros de tom nos vestidos e gravatas.

3. Desenvolver um sistema interativo de **Gestão de Convidados com RSVP** (*Répondez S'il Vous Plaît* — expressão francesa que significa "Responda, por favor", utilizada para confirmação de presença) integrado ao banco de dados, capaz de registrar variações na lista em tempo real e acionar gatilhos que recalculem automaticamente as métricas financeiras do evento, como o custo efetivo por pessoa e a previsão de gastos logísticos.

## Justificativa

A motivação para o desenvolvimento do Matrimonize baseia-se na dor real vivenciada durante o planejamento matrimonial, uma fase que frequentemente se torna fonte de estresse devido à pesada carga administrativa. A escolha de aprofundar a solução em arquiteturas de sincronização em tempo real (para a gestão financeira) justifica-se pela necessidade de garantir transparência e controle simultâneo sobre o patrimônio familiar investido no evento, mitigando os riscos de ultrapassar a média de gastos apontada pela Associação Brasileira de Eventos (ABRAFESTA, 2022).

Adicionalmente, o foco nestas ferramentas digitais alinha-se a práticas de sustentabilidade propostas pelos **Objetivos de Desenvolvimento Sustentável (ODS)** da Organização das Nações Unidas (ONU), especificamente o **ODS 12 — Consumo e Produção Responsáveis**. Segundo o Programa das Nações Unidas para o Meio Ambiente (PNUMA, 2021), o setor de serviços de alimentação (que inclui os de buffet) é responsável por **26%** de todo o desperdício de alimentos gerados no mundo. A meta 12.3 do ODS 12 visa reduzir pela metade esse desperdício global (ONU, 2015).

O rigor do módulo de RSVP automatizado atua diretamente nesse micro cenário, permitindo um dimensionamento logístico exato e mitigando o desperdício de dezenas de quilos de alimentos e bebidas. Paralelamente, a digitalização de convites e o uso do Painel Visual interativo eliminam a necessidade de envios físicos de amostras de tecido e reduzem drasticamente o consumo de papelaria gráfica.

## Público-Alvo

O aplicativo atende a perfis distintos que interagem dentro do mesmo ecossistema móvel:

### Público Primário — Casais / Noivos

Este é o público central da aplicação porque são eles os responsáveis diretos pela idealização, financiamento e execução do evento. Eles absorvem toda a carga mental e administrativa da organização.

A escolha por oferecer a eles uma solução exclusivamente móvel atende a uma necessidade prática e comportamental: **99%** dos usuários de internet no Brasil acessam a rede pelo telefone celular (CETIC.BR, 2024). Portanto, o aplicativo se torna a ferramenta ideal para que o casal gerencie orçamentos, listas e tarefas de forma colaborativa durante suas rotinas diárias, de qualquer lugar, resolvendo o problema da falta de tempo e da fragmentação de informações.

### Público Secundário — Convidados e Familiares

Eles formam o público secundário porque não administram o evento, mas são peças fundamentais na engrenagem logística e financeira do projeto. É a partir da interação obrigatória deles com a plataforma (através das telas de confirmação de presença RSVP e consumo dos guias visuais de vestimenta) que o aplicativo consegue recalcular os custos do evento para os noivos e garantir a padronização estética desejada.

Trata-se de um grupo heterogêneo em idade e fluência digital, justificando a necessidade de interfaces de acesso passivo que sejam extremamente simples, diretas e com alta acessibilidade.
