# Documento de Requisitos de Software

## 1. Visão Geral do Sistema
O sistema é uma aplicação focada no gerenciamento e cadastro de clientes. Seu objetivo principal é permitir que usuários se cadastrem na plataforma de forma rápida e mantenham seu próprio registro isolado de clientes. 

## 2. Requisitos Funcionais (RF)

### 2.1 Autenticação e Registro de Usuários
- **RF-01**: O sistema deve possuir uma tela de **Registro** e permitir o cadastro de novos usuários informando apenas o nome de usuário (username) e uma senha de acesso.
- **RF-02**: O sistema deve possuir uma tela de **Login** para que usuários cadastrados se autentiquem utilizando suas credenciais (usuário e senha).
- **RF-03**: O sistema deve permitir o logout (encerrar sessão do usuário autenticado).

### 2.2 Gerenciamento de Clientes
- **RF-04**: O sistema deve fornecer uma funcionalidade para **Adicionar Novos Clientes** à conta do usuário (Dados sugeridos: Nome, E-mail, Telefone).
- **RF-05**: O sistema deve possuir uma tela para **Listar** todos os clientes cadastrados.
- **RF-06**: O sistema deve possuir uma barra ou campo de **Busca** na listagem, permitindo localizar clientes específicos rapidamente.

## 3. Requisitos Não Funcionais (RNF)

### 3.1 Segurança e Separação de Dados
- **RNF-01 (Crítico)**: Isolamento de Dados. Todo o conteúdo gerado por um usuário deve pertencer exclusivamente a ele. Nenhum usuário pode ter a capacidade de ver, acessar, listar ou buscar os clientes cadastrados por outro usuário autenticado.
- **RNF-02**: A senha do usuário deve ser persistida utilizando algoritmos de hashing seguro, e nunca em texto limpo, visando as melhores práticas.

### 3.2 Infraestrutura e Banco de Dados
- **RNF-03**: O sistema deve utilizar **SQLite** como o banco de dados da aplicação para simplificar a configuração e manter os dados localmente associados à aplicação.

## 4. Modelagem de Dados Sugerida

Abaixo o modelo relacional simples que suportará as regras de negócio:

### Tabela `Usuarios`
| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | INTEGER PRIMARY KEY | Identificador único do usuário. |
| `username` | VARCHAR | Nome de usuário de acesso (Único). |
| `password_hash` | VARCHAR | Hash da senha de acesso. |

### Tabela `Clientes`
| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | INTEGER PRIMARY KEY | Identificador único do cliente. |
| `usuario_id` | INTEGER (Foreign Key) | Chave estrangeira que referencia `Usuarios(id)`. **Garante que o cliente seja atrelado somente ao seu criador.** |
| `nome` | VARCHAR | Nome completo do cliente. |
| `telefone` | VARCHAR | Telefone para contato do cliente. |
| `email` | VARCHAR | E-mail para contato do cliente. |
