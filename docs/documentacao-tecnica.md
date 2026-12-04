# DOCUMENTAÇÃO TÉCNICA — TECHOS CORE

**Projeto:** TechOS — Sistema de Gestão de Ordens de Serviço
**Instituição:** SENAI
**Área:** Desenvolvimento de Sistemas
**Desenvolvimento:** Projeto acadêmico individual

## 1. Apresentação

O TechOS é um sistema web desenvolvido para auxiliar no gerenciamento de serviços de assistência técnica.

A aplicação permite organizar clientes, técnicos, equipamentos e ordens de serviço, oferecendo recursos para registrar atendimentos, acompanhar seu andamento e consultar o histórico das operações.

## 2. Objetivo geral

Desenvolver uma aplicação web para gerenciar ordens de serviço de maneira organizada, permitindo cadastrar, consultar, editar e excluir registros, além de acompanhar o andamento dos atendimentos.

## 3. Tecnologias utilizadas

### Frontend
- HTML5: estrutura das páginas.
- CSS3: estilização e responsividade.
- JavaScript ES6 Modules: funcionalidades e interações.
- Toastify.js: notificações ao usuário.

### Backend
- Node.js: ambiente de execução JavaScript.
- Express: criação do servidor e gerenciamento das rotas.
- CORS: controle de acesso entre frontend e backend.
- API REST: comunicação entre a interface e o servidor.

### Banco de dados
- SQLite: armazenamento persistente dos registros.
- `node:sqlite`: integração do banco de dados com Node.js.

### Testes
- `node:test`: execução dos testes automatizados.
- `node:assert/strict`: verificação dos resultados esperados.

## 4. Arquitetura MVC

O projeto utiliza uma organização baseada no padrão MVC (Model-View-Controller).

### Model
Representa os dados e concentra as regras de negócio.

Principais arquivos:
- Usuario.js
- Cliente.js
- Tecnico.js
- Equipamento.js
- OrdemServico.js
- UsuarioFactory.js
- GerenciadorOS.js
- GerenciadorUsuarios.js
- GerenciadorEquipamentos.js

### Controller
Controla as operações realizadas no sistema e faz a comunicação entre as rotas e as regras de negócio.

Principais arquivos:
- OrdemServicoController.js
- UsuarioController.js
- EquipamentoController.js

### View
Apresenta as informações e permite a interação com o usuário.

Principais arquivos:
- dashboard.html
- StatusBadge.js
- UserCard.js

### Routes
Organiza os endpoints responsáveis pelas operações da API.

Arquivos:
- osRoutes.js
- usuarioRoutes.js
- equipamentoRoutes.js

### Database
Contém a configuração do SQLite e os recursos de inicialização e manutenção dos dados.

### Public
Contém os arquivos públicos do frontend:
- css/style.css
- js/app.js

## 5. Padrões de projeto

### Factory Method
O padrão Factory Method é aplicado na classe UsuarioFactory, que centraliza a criação de diferentes tipos de usuários, como clientes e técnicos.

### Singleton
O padrão Singleton é aplicado na classe GerenciadorOS, garantindo que o gerenciamento das ordens utilize uma única instância da classe.

## 6. Funcionalidades implementadas

- Cadastro e consulta de clientes.
- Cadastro e consulta de técnicos.
- Cadastro e consulta de equipamentos.
- Associação de equipamentos aos clientes.
- Cadastro de ordens de serviço.
- Associação de clientes, técnicos e equipamentos às ordens.
- Edição e exclusão de ordens.
- Atualização de status.
- Registro de diagnóstico.
- Registro de solução aplicada.
- Histórico de alterações.
- Pesquisa e filtros.
- Visualização de detalhes.
- Indicadores de acompanhamento.
- Notificações de ações realizadas.

## 7. Estrutura do banco de dados

O sistema utiliza SQLite para armazenar os dados de forma persistente.

**Arquivo do banco:** `data/techos.db`

### Tabelas principais

**clientes**
- id
- nome
- email
- telefone
- cpfCnpj
- endereco

**tecnicos**
- id
- nome
- email
- especialidade

**equipamentos**
- id
- clienteId
- tipo
- marca
- modelo
- numeroSerie
- dataCadastro

**ordens_servico**
- id
- clienteId
- tecnicoId
- equipamentoId
- descricao
- defeitoRelatado
- prioridade
- valor
- status
- diagnostico
- solucaoAplicada
- dataCriacao

**historico_os**
- id
- ordemId
- data
- descricao
- status

### Relacionamentos

- Um cliente pode possuir vários equipamentos.
- Um cliente pode estar associado a várias ordens de serviço.
- Um técnico pode atender várias ordens de serviço.
- Um equipamento pode estar associado a várias ordens de serviço ao longo do tempo.
- Uma ordem de serviço pode possuir vários registros de histórico.

As chaves estrangeiras são utilizadas para manter a integridade dos relacionamentos.

## 8. API REST

O backend utiliza Express para disponibilizar os recursos por meio de endpoints HTTP.

**Endereço local:** `http://localhost:3000`

### Ordens de serviço

| Método | Endpoint | Operação |
|---|---|---|
| GET | /api/os | Listar ordens |
| GET | /api/os/:id | Consultar ordem |
| POST | /api/os | Criar ordem |
| PUT | /api/os/:id | Editar ordem ou status |
| PATCH | /api/os/:id/diagnostico | Atualizar diagnóstico |
| PATCH | /api/os/:id/solucao | Atualizar solução |
| DELETE | /api/os/:id | Excluir ordem |

### Clientes e técnicos

| Método | Endpoint | Operação |
|---|---|---|
| GET | /api/usuarios/clientes | Listar clientes |
| POST | /api/usuarios/clientes | Criar cliente |
| PUT | /api/usuarios/clientes/:id | Atualizar cliente |
| GET | /api/usuarios/tecnicos | Listar técnicos |
| POST | /api/usuarios/tecnicos | Criar técnico |
| PUT | /api/usuarios/tecnicos/:id | Atualizar técnico |

### Equipamentos

| Método | Endpoint | Operação |
|---|---|---|
| GET | /api/equipamentos | Listar equipamentos |
| POST | /api/equipamentos | Cadastrar equipamento |

## 9. Regras de negócio

- Toda ordem deve possuir um cliente.
- Toda ordem deve possuir um técnico.
- Toda ordem deve possuir um equipamento.
- Toda ordem deve possuir uma descrição.
- Cada ordem recebe um identificador.
- Os status permitidos são ABERTA, EM ANDAMENTO e CONCLUÍDA.
- Não é permitido atualizar uma ordem com status inválido.
- Os equipamentos são associados aos respectivos clientes.
- O histórico registra as alterações realizadas nas ordens.

## 10. Acessibilidade e interface

A interface utiliza identidade visual preta e verde, com organização em painéis, formulários, tabelas e indicadores.

São utilizados recursos de acessibilidade, como:
- HTML semântico.
- Campos identificados por labels.
- Atributos ARIA.
- Mensagens com aria-live.
- Navegação por teclado.
- Destaque visual para elementos em foco.
- Interface responsiva.

## 11. Inicialização do sistema

### Pré-requisitos
- Node.js instalado.
- Visual Studio Code.
- Extensão Live Server.

### Instalação das dependências

Na pasta principal do projeto, execute:

```bash
npm install
```

### Inicialização do backend

```bash
npm start
```

No PowerShell do Windows, caso o comando seja bloqueado pela política de execução, utilize:

```powershell
npm.cmd start
```

O servidor será disponibilizado em:

`http://localhost:3000`

### Inicialização do frontend

Abra o arquivo `src/views/dashboard.html` utilizando a extensão Live Server do Visual Studio Code.

## 12. Testes automatizados

O projeto utiliza o módulo nativo `node:test`.

Para executar os testes:

```powershell
npm.cmd test
```

Os testes verificam:
- Criação de ordens de serviço.
- Validação de cliente e técnico.
- Atualização de status.
- Rejeição de status inválido.
- Funcionamento do padrão Singleton.

**Resultado da última execução:**
- 5 testes aprovados.
- 0 testes com falha.

## 13. Considerações finais

O desenvolvimento do TechOS permitiu aplicar conhecimentos de Programação Orientada a Objetos, arquitetura MVC, padrões de projeto, desenvolvimento frontend, criação de APIs REST e integração com banco de dados SQLite.

O resultado é uma aplicação web que facilita a organização e o acompanhamento de ordens de serviço.