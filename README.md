# Build-With-AI-2026
Antigravity - Build With AI - 2026

## Sistema de Gestão CRM (Workshop)

Este repositório contém a versão intencionalmente simplificada de um painel de gestão de clientes (CRUD). Seu intuito é servir de projeto base em workshops, permitindo que os alunos utilizem Inteligência Artificial para gerar um layout moderno (CSS), refatorar estruturas (HTML/JS) e adicionar novas features sem precisar de complexidade extrema.

### Pré-requisitos e Dependências

Para rodar este backend localmente você precisará de:
- **Node.js**: (recomendado versão nativa, via `mise` ou `nvm`).
- **NPM** ou **Yarn**: Instaladores de pacotes.

As dependências atreladas ao funcionamento do App e nativas no nosso ambiente são:
- **`express`**: Utilizado para criar toda a infraestrutura do roteamento web e API.
- **`express-session`**: Para manter o controle de áreas restritas (autenticação persistida em cookies de memória).
- **`sqlite3`**: Banco de dados relacional acoplado local. Dispensa servidor dedicado de banco.
- **`bcrypt`**: Proteção da integridade de senhas implementando hashes nativamente.

### Como Iniciar o Projeto Localmente

1. Clone o repositório em sua máquina:
   ```bash
   git clone git@github.com:AlisonAO-RV/Build-With-AI-2026.git
   cd Build-With-AI-2026
   ```

2. Realize a instalação das dependências declaradas no arquivo de manifesto:
   ```bash
   npm install
   ```

3. Dê a ordem de partida (Start) no aplicativo:
   ```bash
   npm start
   ```

4. Finalmente, abra o seu navegador e acesse:
   [http://localhost:3000](http://localhost:3000)

*Observação: Assim que rodar o comando pela primeira vez, o arquivo de banco de dados `database.sqlite` será fabricado automaticamente com todas as tabelas prontas.*
