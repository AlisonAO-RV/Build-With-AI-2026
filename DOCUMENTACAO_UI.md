# Documentação das Alterações Visuais (UI/UX)

Este documento registra a refatoração visual completa da interface da aplicação "Workshop AI" conduzida em abril de 2026. O objetivo principal foi substituir o estilo rústico originário por uma estética *premium* baseada no paradigma Glassmorphism e princípios de Material Design.

## 1. Escopo das Modificações
As implementações atingiram a camada de apresentação sem qualquer agressão à estrutura funcional do Javascript e dos formulários.

### `public/style.css`
Foi completamente reescrito para abarcar variáveis globais de cor, flexibilidade no layout responsivo e classes focadas na emulação de vidro.
* **Componente Base:** Uso contínuo da classe `.glass-panel` que provê propriedades vitais (`backdrop-filter: blur()`, `.rgba` com altas transparências).
* **Campos Flutuantes:** A inserção dinâmica dos "Floating Labels", que se aproveitam do pseudo seletor `:focus` e da diretriz HTML `:placeholder-shown` para animar as caixas de texto com elegância sem demandar sobrecarga dos scripts em Javascript.
* **Fundo Gradiente (Blobs):** Fundo composto primariamente por orbes multi-coloridas aplicadas diretamente com CSS via múltiplos `radial-gradient` mesclados para imitar renderização avançada da referência `design/login.jpg`.

### `public/index.html`
* Reorganização estrutural de blocos para um sistema bi-partido (Login à esquerda e Registro à direita).
* Inclusão dos ícones Material (`material-icons`).
* Identificadores de controle mantidos impecáveis (id="loginForm", etc).

### `public/dashboard.html`
* Transformação no uso do painel em modo Grid Moderno invés do formato bloco isolado. O formulário de "Adicionar Novo Cliente" foi colado do lado esquerdo e a grande "Lista de Clientes" se transformou numa tabela fosca responsiva ao centro.
* Alteração da classe raiz no Body indicando a renderização central pelo topo.

## 2. Tecnologias Introduzidas
* **Tipografia:** Família da fonte "Inter" importada de `fonts.googleapis.com`.
* **Componentes de UX:** Google Material Icons para representatividade clara nas Actions e Labels.
* **CSS:** Flexbox, Grid Layout Moderno, CSS Transform/Transitions para dinamizar botões "pílula" (`btn-primary`).
