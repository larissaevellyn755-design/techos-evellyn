# DOCUMENTAÃ‡ÃƒO TÃ‰CNICA â€” TECHOS CORE

**Projeto:** TechOS â€” Sistema de GestÃ£o de Ordens de ServiÃ§o
**InstituiÃ§Ã£o:** SENAI
**Ãrea:** Desenvolvimento de Sistemas
**Desenvolvimento:** Projeto acadÃªmico individual

## 1. ApresentaÃ§Ã£o

O TechOS Ã© um sistema web desenvolvido para auxiliar no gerenciamento de serviÃ§os de assistÃªncia tÃ©cnica.

A aplicaÃ§Ã£o permite organizar clientes, tÃ©cnicos, equipamentos e ordens de serviÃ§o, oferecendo recursos para registrar atendimentos, acompanhar seu andamento e consultar o histÃ³rico das operaÃ§Ãµes.

## 2. Objetivo geral

Desenvolver uma aplicaÃ§Ã£o web para gerenciar ordens de serviÃ§o de maneira organizada, permitindo cadastrar, consultar, editar e excluir registros, alÃ©m de acompanhar o andamento dos atendimentos.

## 3. Tecnologias utilizadas

### Frontend
- HTML5: estrutura das pÃ¡ginas.
- CSS3: estilizaÃ§Ã£o e responsividade.
- JavaScript ES6 Modules: funcionalidades e interaÃ§Ãµes.
- Toastify.js: notificaÃ§Ãµes ao usuÃ¡rio.

### Backend
- Node.js: ambiente de execuÃ§Ã£o JavaScript.
- Express: criaÃ§Ã£o do servidor e gerenciamento das rotas.
- CORS: controle de acesso entre frontend e backend.
- API REST: comunicaÃ§Ã£o entre a interface e o servidor.

### Banco de dados
- SQLite: armazenamento persistente dos registros.
- `node:sqlite`: integraÃ§Ã£o do banco de dados com Node.js.

### Testes
- `node:test`: execuÃ§Ã£o dos testes automatizados.
- `node:assert/strict`: verificaÃ§Ã£o dos resultados esperados.

## 4. Arquitetura MVC

O projeto utiliza uma organizaÃ§Ã£o baseada no padrÃ£o MVC (Model-View-Controller).

### Model
Representa os dados e concentra as regras de negÃ³cio.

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
Controla as operaÃ§Ãµes realizadas no sistema e faz a comunicaÃ§Ã£o entre as rotas e as regras de negÃ³cio.

Principais arquivos:
- OrdemServicoController.js
- UsuarioController.js
- EquipamentoController.js

### View
Apresenta as informaÃ§Ãµes e permite a interaÃ§Ã£o com o usuÃ¡rio.

Principais arquivos:
- dashboard.html
- StatusBadge.js
- UserCard.js

### Routes
Organiza os endpoints responsÃ¡veis pelas operaÃ§Ãµes da API.

Arquivos:
- osRoutes.js
- usuarioRoutes.js
- equipamentoRoutes.js

### Database
ContÃ©m a configuraÃ§Ã£o do SQLite e os recursos de inicializaÃ§Ã£o e manutenÃ§Ã£o dos dados.

### Public
ContÃ©m os arquivos pÃºblicos do frontend:
- css/style.css
- js/app.js

## 5. PadrÃµes de projeto

### Factory Method
O padrÃ£o Factory Method Ã© aplicado na classe UsuarioFactory, que centraliza a criaÃ§Ã£o de diferentes tipos de usuÃ¡rios, como clientes e tÃ©cnicos.

### Singleton
O padrÃ£o Singleton Ã© aplicado na classe GerenciadorOS, garantindo que o gerenciamento das ordens utilize uma Ãºnica instÃ¢ncia da classe.

## 6. Funcionalidades implementadas

- Cadastro e consulta de clientes.
- Cadastro e consulta de tÃ©cnicos.
- Cadastro e consulta de equipamentos.
- AssociaÃ§Ã£o de equipamentos aos clientes.
- Cadastro de ordens de serviÃ§o.
- AssociaÃ§Ã£o de clientes, tÃ©cnicos e equipamentos Ã s ordens.
- EdiÃ§Ã£o e exclusÃ£o de ordens.
- AtualizaÃ§Ã£o de status.
- Registro de diagnÃ³stico.
- Registro de soluÃ§Ã£o aplicada.
- HistÃ³rico de alteraÃ§Ãµes.
- Pesquisa e filtros.
- VisualizaÃ§Ã£o de detalhes.
- Indicadores de acompanhamento.
- NotificaÃ§Ãµes de aÃ§Ãµes realizadas.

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

- Um cliente pode possuir vÃ¡rios equipamentos.
- Um cliente pode estar associado a vÃ¡rias ordens de serviÃ§o.
- Um tÃ©cnico pode atender vÃ¡rias ordens de serviÃ§o.
- Um equipamento pode estar associado a vÃ¡rias ordens de serviÃ§o ao longo do tempo.
- Uma ordem de serviÃ§o pode possuir vÃ¡rios registros de histÃ³rico.

As chaves estrangeiras sÃ£o utilizadas para manter a integridade dos relacionamentos.

## 8. API REST

O backend utiliza Express para disponibilizar os recursos por meio de endpoints HTTP.

**EndereÃ§o local:** `http://localhost:3000`

### Ordens de serviÃ§o

| MÃ©todo | Endpoint | OperaÃ§Ã£o |
|---|---|---|
| GET | /api/os | Listar ordens |
| GET | /api/os/:id | Consultar ordem |
| POST | /api/os | Criar ordem |
| PUT | /api/os/:id | Editar ordem ou status |
| PATCH | /api/os/:id/diagnostico | Atualizar diagnÃ³stico |
| PATCH | /api/os/:id/solucao | Atualizar soluÃ§Ã£o |
| DELETE | /api/os/:id | Excluir ordem |

### Clientes e tÃ©cnicos

| MÃ©todo | Endpoint | OperaÃ§Ã£o |
|---|---|---|
| GET | /api/usuarios/clientes | Listar clientes |
| POST | /api/usuarios/clientes | Criar cliente |
| PUT | /api/usuarios/clientes/:id | Atualizar cliente |
| GET | /api/usuarios/tecnicos | Listar tÃ©cnicos |
| POST | /api/usuarios/tecnicos | Criar tÃ©cnico |
| PUT | /api/usuarios/tecnicos/:id | Atualizar tÃ©cnico |

### Equipamentos

| MÃ©todo | Endpoint | OperaÃ§Ã£o |
|---|---|---|
| GET | /api/equipamentos | Listar equipamentos |
| POST | /api/equipamentos | Cadastrar equipamento |

## 9. Regras de negÃ³cio

- Toda ordem deve possuir um cliente.
- Toda ordem deve possuir um tÃ©cnico.
- Toda ordem deve possuir um equipamento.
- Toda ordem deve possuir uma descriÃ§Ã£o.
- Cada ordem recebe um identificador.
- Os status permitidos sÃ£o ABERTA, EM ANDAMENTO e CONCLUÃDA.
- NÃ£o Ã© permitido atualizar uma ordem com status invÃ¡lido.
- Os equipamentos sÃ£o associados aos respectivos clientes.
- O histÃ³rico registra as alteraÃ§Ãµes realizadas nas ordens.

## 10. Acessibilidade e interface

A interface utiliza identidade visual preta e verde, com organizaÃ§Ã£o em painÃ©is, formulÃ¡rios, tabelas e indicadores.

SÃ£o utilizados recursos de acessibilidade, como:
- HTML semÃ¢ntico.
- Campos identificados por labels.
- Atributos ARIA.
- Mensagens com aria-live.
- NavegaÃ§Ã£o por teclado.
- Destaque visual para elementos em foco.
- Interface responsiva.

## 11. InicializaÃ§Ã£o do sistema

### PrÃ©-requisitos
- Node.js instalado.
- Visual Studio Code.
- ExtensÃ£o Live Server.

### InstalaÃ§Ã£o das dependÃªncias

Na pasta principal do projeto, execute:

```bash
npm install
```

### InicializaÃ§Ã£o do backend

```bash
npm start
```

No PowerShell do Windows, caso o comando seja bloqueado pela polÃ­tica de execuÃ§Ã£o, utilize:

```powershell
npm.cmd start
```

O servidor serÃ¡ disponibilizado em:

`http://localhost:3000`

### InicializaÃ§Ã£o do frontend

Abra o arquivo `src/views/dashboard.html` utilizando a extensÃ£o Live Server do Visual Studio Code.

## 12. Testes automatizados

O projeto utiliza o mÃ³dulo nativo `node:test`.

Para executar os testes:

```powershell
npm.cmd test
```

Os testes verificam:
- CriaÃ§Ã£o de ordens de serviÃ§o.
- ValidaÃ§Ã£o de cliente e tÃ©cnico.
- AtualizaÃ§Ã£o de status.
- RejeiÃ§Ã£o de status invÃ¡lido.
- Funcionamento do padrÃ£o Singleton.

**Resultado da Ãºltima execuÃ§Ã£o:**
- 5 testes aprovados.
- 0 testes com falha.

## 13. ConsideraÃ§Ãµes finais

O desenvolvimento do TechOS permitiu aplicar conhecimentos de ProgramaÃ§Ã£o Orientada a Objetos, arquitetura MVC, padrÃµes de projeto, desenvolvimento frontend, criaÃ§Ã£o de APIs REST e integraÃ§Ã£o com banco de dados SQLite.

O resultado Ã© uma aplicaÃ§Ã£o web que facilita a organizaÃ§Ã£o e o acompanhamento de ordens de serviÃ§o.