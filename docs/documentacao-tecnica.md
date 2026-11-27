
# DOCUMENTAÇÃO TÉCNICA — TECHOS

## 1. Identificação do projeto

**Nome:** TechOS — Sistema de Gestão de Ordens de Serviço  
**Instituição:** SENAI  
**Tipo:** Projeto acadêmico individual  
**Área:** Desenvolvimento de Sistemas

## 2. Apresentação

O TechOS é um sistema web desenvolvido para auxiliar no gerenciamento de ordens de serviço. Seu objetivo é organizar os dados de clientes, técnicos e serviços, facilitando o acompanhamento das atividades.

## 3. Objetivo geral

Desenvolver uma aplicação web que permita cadastrar, consultar, editar, excluir e acompanhar ordens de serviço de maneira organizada e intuitiva.

## 4. Tecnologias utilizadas

- HTML5: estrutura das páginas.
- CSS3: estilização e responsividade.
- JavaScript ES6: funcionalidades e regras do sistema.
- Node.js: ambiente de execução JavaScript.
- Toastify.js: notificações ao usuário.
- LocalStorage: armazenamento dos dados no navegador.

## 5. Arquitetura MVC

O projeto está organizado seguindo o padrão MVC:

### Model

Responsável pela representação dos dados e pelas regras de negócio.

- Usuario.js
- Cliente.js
- Tecnico.js
- OrdemServico.js
- UsuarioFactory.js
- GerenciadorOS.js

### Controller

Responsável por receber as operações e coordenar a comunicação entre os modelos e a interface.

- OrdemServicoController.js

### View

Responsável pela apresentação das informações e interação com o usuário.

- dashboard.html
- StatusBadge.js
- UserCard.js

## 6. Padrões de projeto

### Factory Method

A classe UsuarioFactory permite criar diferentes tipos de usuários, como Cliente e Técnico, utilizando uma estrutura centralizada de criação.

### Singleton

A classe GerenciadorOS utiliza o padrão Singleton para manter uma única instância responsável pelo gerenciamento das ordens de serviço.

## 7. Funcionalidades implementadas

- Cadastro de ordens de serviço.
- Cadastro de clientes e técnicos vinculados às ordens.
- Listagem de ordens.
- Edição de ordens.
- Exclusão de ordens.
- Atualização de status.
- Pesquisa por ID, cliente, técnico e descrição.
- Filtro por status.
- Visualização dos detalhes.
- Indicadores de acompanhamento.
- Notificações de ações realizadas.
- Salvamento e recuperação dos dados pelo LocalStorage.

## 8. Regras de negócio

- Toda ordem deve possuir um cliente.
- Toda ordem deve possuir um técnico.
- Toda ordem deve possuir uma descrição.
- Cada ordem recebe um identificador.
- Os status permitidos são ABERTA, EM ANDAMENTO e CONCLUÍDA.
- Não é permitido atualizar uma ordem com um status inválido.

## 9. Acessibilidade

O sistema utiliza recursos para facilitar a navegação e a compreensão da interface:

- HTML semântico.
- Campos identificados por labels.
- Atributos ARIA em elementos interativos.
- Mensagens de atualização com aria-live.
- Navegação por teclado.
- Destaque visual para elementos em foco.
- Interface adaptável a diferentes tamanhos de tela.

## 10. Armazenamento

Os dados são armazenados no LocalStorage do navegador, utilizando as chaves:

- techos_ordens
- techos_usuarios

Esse armazenamento permite recuperar os registros após atualizar a página no mesmo navegador e endereço.

**Observação:** o LocalStorage não é um banco de dados centralizado. Os dados ficam armazenados no navegador utilizado.

## 11. Execução do sistema

Para executar o projeto:

1. Abrir a pasta no Visual Studio Code.
2. Instalar as dependências com `npm install`.
3. Abrir `src/views/dashboard.html` utilizando o Live Server.
4. Acessar a aplicação pelo navegador.

## 12. Considerações finais

O desenvolvimento do TechOS possibilitou aplicar conceitos de Programação Orientada a Objetos, arquitetura MVC, padrões de projeto e desenvolvimento de interfaces web.

O resultado é uma aplicação que facilita a organização e o acompanhamento de ordens de serviço.
