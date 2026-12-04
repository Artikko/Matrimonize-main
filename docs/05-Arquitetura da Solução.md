# Arquitetura da Solução

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>

Definição de como o software é estruturado em termos dos componentes que fazem parte da solução e do ambiente de hospedagem da aplicação.

![Arquitetura da Solução](img/02-mob-arch.png)

## Diagrama de Classes

O diagrama de classes ilustra graficamente como será a estrutura do software, e como cada uma das classes da sua estrutura estarão interligadas. Essas classes servem de modelo para materializar os objetos que executarão na memória.

![Diagrama de Classe](img/Diagrama%20de%20Classe%20-%20Matrimonize.png)

## Modelo ER

O Modelo ER representa através de um diagrama como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa.

![Modelo ER](img/Modelo%20ER%20-%20Matrimonize.png)


## Esquema Relacional

O Esquema Relacional corresponde à representação dos dados em tabelas juntamente com as restrições de integridade e chave primária.
 
![Esquema Relacional](img/Esquema%20Relacional.png)

## Modelo Físico

Abaixo o modelo físico do banco de dados representa a implementação concreta da estrutura de dados do sistema de Matrimonize no SGBD SQLite. Nesta etapa, os elementos definidos nos modelos conceitual e lógico são traduzidos em tabelas, colunas, tipos de dados, chaves primárias e estrangeiras, além de restrições de integridade.

[Modelo Físico](../assets/Modelo%20Físico.sql)

### Atualização planejada para a Etapa 4 - Controle de mesas

Para a funcionalidade planejada de controle de mesas dos convidados, o modelo físico precisará ser atualizado quando a implementação for realizada. A estrutura prevista inclui uma tabela de Mesa com campos como `id`, `evento_id`, `numero` ou `nome` e `capacidade`, além de uma relação com Convidado por meio de `mesa_id` ou estrutura equivalente.

Essa tabela ainda não deve ser considerada existente no aplicativo. Como os diagramas do Modelo ER e do Esquema Relacional não foram atualizados nesta revisão, eles permanecem como ponto de atualização futura após a definição final da implementação.

## Tecnologias Utilizadas

Para o desenvolvimento do aplicativo, foi utilizado um conjunto de tecnologias voltadas para aplicações mobile, garantindo desempenho, organização e uma boa experiência ao usuário.

**Front-end**
- React Native
- Expo
- Expo Go
- JavaScript (ES6+)
- React Hooks (useEffect, useRef, etc.)
- Animated API (animações)
- @expo/vector-icons (Ionicons)
- Sistema de temas (theme)


**Navegação**
- React Navigation
- Back-end e Integração
- Firebase 
- API REST 
- Axios ou Fetch 


**Banco de Dados**
- SQLite
**Arquitetura e Organização**
- Arquitetura modular
- Separação de responsabilidades


**Ferramentas de Desenvolvimento** 
- Visual Studio Code
- Git
- GitHub
- NPM (Node Package Manager)
- Prettier


**Design e Prototipação** 
- Figma
- Lucid


**Modelagem e Documentação** 
- Draw.io
- Dogma


**Comunicação**
- Microsoft Teams
- Whatsapp

## Hospedagem

Explique como a hospedagem e o lançamento da plataforma foi feita.

> **Links Úteis**:
>
> - [Website com GitHub Pages](https://pages.github.com/)
> - [Programação colaborativa com Repl.it](https://repl.it/)
> - [Getting Started with Heroku](https://devcenter.heroku.com/start)
> - [Publicando Seu Site No Heroku](http://pythonclub.com.br/publicando-seu-hello-world-no-heroku.html)

## Qualidade de Software

Conceituar qualidade de fato é uma tarefa complexa, mas ela pode ser vista como um método gerencial que através de procedimentos disseminados por toda a organização, busca garantir um produto final que satisfaça às expectativas dos stakeholders.

No contexto de desenvolvimento de software, qualidade pode ser entendida como um conjunto de características a serem satisfeitas, de modo que o produto de software atenda às necessidades de seus usuários. Entretanto, tal nível de satisfação nem sempre é alcançado de forma espontânea, devendo ser continuamente construído. Assim, a qualidade do produto depende fortemente do seu respectivo processo de desenvolvimento.

A norma internacional ISO/IEC 25010, que é uma atualização da ISO/IEC 9126, define oito características e 30 subcaracterísticas de qualidade para produtos de software.
Com base nessas características e nas respectivas sub-características, identifique as sub-características que sua equipe utilizará como base para nortear o desenvolvimento do projeto de software considerando-se alguns aspectos simples de qualidade. Justifique as subcaracterísticas escolhidas pelo time e elenque as métricas que permitirão a equipe avaliar os objetos de interesse.

> **Links Úteis**:
>
> - [ISO/IEC 25010:2011 - Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — System and software quality models](https://www.iso.org/standard/35733.html/)
> - [Análise sobre a ISO 9126 – NBR 13596](https://www.tiespecialistas.com.br/analise-sobre-iso-9126-nbr-13596/)
> - [Qualidade de Software - Engenharia de Software 29](https://www.devmedia.com.br/qualidade-de-software-engenharia-de-software-29/18209/)
