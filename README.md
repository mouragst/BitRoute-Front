# BitRoute Frontend 🌐

> Interface de usuário para o BitRoute - Serviço de compartilhamento de textos inspirado no Pastebin.com

## 📋 Sobre o Projeto

**BitRoute Frontend** é a interface web moderna e responsiva para o [BitRoute Backend](../bitroute/README.md), um serviço de compartilhamento de textos desenvolvido como estudo de caso para praticar conceitos de **System Design** e **Arquitetura de Software**.

A aplicação oferece uma experiência intuitiva para criar, visualizar e compartilhar pastes (blocos de texto) através de links curtos, com suporte a internacionalização, syntax highlighting e interface responsiva.

## ✨ Funcionalidades Implementadas

### ✅ Concluídas

- **🏠 Página Inicial (Home)**
  - Editor de texto para criar novos pastes
  - Configuração de título, expiração e visibilidade
  - Listagem de pastes públicos recentes
  - Feed de novidades do site

- **📄 Visualização de Pastes**
  - Exibição formatada de conteúdo com syntax highlighting
  - Informações de metadata (criação, expiração, visibilidade)
  - Ações: copiar, compartilhar, download
  - Contador de visualizações

- **🌍 Internacionalização (i18n)**
  - Suporte para múltiplos idiomas (PT-BR, EN)
  - Detecção automática de idioma do navegador
  - Seletor de idioma no header com bandeiras
  - Tradução completa da interface

- **🎨 Design System**
  - Layout responsivo com Tailwind CSS
  - Componentes reutilizáveis (Header, Footer, Loading)
  - Paleta de cores consistente
  - Ícones com Lucide React

- **🧭 Sistema de Rotas**
  - Roteamento com React Router DOM
  - Lazy loading de páginas
  - Layout principal com Outlet
  - Página 404 personalizada

### 🚧 Em Desenvolvimento

- **API Integration**: Integração com endpoints do backend
- **FAQ**: Página de perguntas frequentes
- **API Docs**: Documentação de API para desenvolvedores
- **Login/Register**: Sistema de autenticação de usuários
- **Dashboard**: Área do usuário logado para gerenciar pastes
- **Analytics**: Gráficos de visualizações por período
- **Temas**: Modo claro/escuro

## 🛠️ Tecnologias Utilizadas

### Core
- **React 19.2.4**: Biblioteca principal para UI
- **TypeScript 5.9.3**: Tipagem estática e segurança
- **Vite 8.0.1**: Build tool moderna e rápida

### Styling
- **Tailwind CSS 4.2.2**: Framework CSS utility-first
- **Lucide React**: Biblioteca de ícones

### Routing & State
- **React Router DOM 7.13.2**: Gerenciamento de rotas
- **React Syntax Highlighter**: Highlight de código

### Internacionalização
- **i18next 25.10.5**: Framework de tradução
- **react-i18next 16.6.2**: Integração com React
- **i18next-browser-languagedetector**: Detecção automática de idioma
- **country-flag-icons**: Bandeiras de países

### Dev Tools
- **ESLint 9.39.4**: Linting e qualidade de código
- **TypeScript ESLint**: Regras específicas para TS

## 📁 Estrutura do Projeto

```
bitroute-front/
├── public/                        # Arquivos estáticos
├── src/
│   ├── api/                      # Serviços de API (em desenvolvimento)
│   ├── assets/                   # Imagens, fontes, etc
│   ├── components/               # Componentes reutilizáveis
│   │   ├── ContentPage/          # Componentes da página de conteúdo
│   │   │   ├── Content/          # Exibição do paste
│   │   │   └── Loading/          # Estado de carregamento
│   │   └── MainLayout/           # Layout principal
│   │       ├── Header/           # Cabeçalho com navegação
│   │       ├── Footer/           # Rodapé
│   │       └── index.tsx         # Container do layout
│   ├── configs/                  # Configurações
│   │   └── routes.ts             # Definição de rotas
│   ├── helpers/                  # Funções utilitárias
│   │   └── helpers.ts            # Helpers gerais
│   ├── i18n/                     # Internacionalização
│   │   ├── index.ts              # Configuração do i18next
│   │   └── locales/              # Arquivos de tradução
│   │       ├── pt-BR.json        # Português (Brasil)
│   │       └── en.json           # Inglês
│   ├── mocks/                    # Dados mockados
│   │   └── public_pastes.json    # Mock de pastes públicos
│   ├── pages/                    # Páginas da aplicação
│   │   ├── Home/                 # Página inicial (criação)
│   │   ├── Content/              # Visualização de paste
│   │   ├── FAQ/                  # Perguntas frequentes (WIP)
│   │   ├── API/                  # Documentação API (WIP)
│   │   ├── Login/                # Login (WIP)
│   │   ├── Register/             # Registro (WIP)
│   │   └── NotFound/             # Página 404
│   ├── styles/                   # Estilos globais
│   │   └── index.css             # CSS principal + Tailwind
│   ├── types/                    # Definições de tipos TS
│   │   ├── ContentProps.ts       # Props de componentes
│   │   ├── PasteData.ts          # Modelo de dados do paste
│   │   ├── Route.ts              # Tipo de rota
│   │   └── HomeTypes/            # Tipos da Home
│   │       ├── NewsItem.ts       # Item de notícia
│   │       ├── PublicPaste.ts    # Paste público
│   │       └── Visibility.ts     # Opções de visibilidade
│   ├── main.tsx                  # Ponto de entrada
│   └── Router.tsx                # Configuração de rotas
├── index.html                    # Template HTML
├── package.json                  # Dependências e scripts
├── tsconfig.json                 # Configuração TypeScript
├── vite.config.ts                # Configuração Vite
├── eslint.config.js              # Configuração ESLint
└── README.md                     # Este arquivo
```

## 🚀 Como Executar

### Pré-requisitos

- **Node.js** 18+ ou superior
- **npm** ou **pnpm**

### Instalação

1. **Clone o repositório**
```bash
git clone <repository-url>
cd bitroute-front
```

2. **Instale as dependências**
```bash
npm install
```

### Scripts Disponíveis

```bash
# Inicia o servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build de produção
npm run preview

# Lint do código
npm run lint
```

### Acessando a Aplicação

Após executar `npm run dev`, acesse:
```
http://localhost:5173
```

## 🎨 Sistema de Rotas

| Rota            | Componente  | Descrição                              | Status      |
|-----------------|-------------|----------------------------------------|-------------|
| `/`             | Home        | Página inicial para criar pastes       | ✅ Completo |
| `/:shortlink`   | Content     | Visualizar paste via shortlink         | ✅ Completo |
| `/faq`          | FAQ         | Perguntas frequentes                   | 🚧 WIP      |
| `/api`          | API         | Documentação da API                    | 🚧 WIP      |
| `/login`        | Login       | Página de autenticação                 | 🚧 WIP      |
| `/register`     | Register    | Página de cadastro                     | 🚧 WIP      |
| `*`             | NotFound    | Página 404                             | ✅ Completo |

## 🌍 Internacionalização

O projeto utiliza **i18next** para suporte a múltiplos idiomas:

### Idiomas Suportados
- 🇧🇷 **Português (Brasil)**: `pt-BR` (padrão)
- 🇺🇸 **Inglês**: `en`

### Estrutura de Tradução

```json
{
  "header": {
    "title": "BitRoute",
    "nav": { "generate": "+ Novo Paste", "faq": "FAQ", "api": "API" },
    "auth": { "login": "Login", "register": "Registrar" }
  },
  "home": {
    "editor": { "title": "Novo Paste", "placeholder": "Cole ou digite..." },
    "form": { "title": "Título do Paste", "expiration": "Expiração" }
  }
}
```

### Detecção de Idioma
- Prioriza idioma salvo no `localStorage`
- Fallback para idioma do navegador
- Padrão: `pt-BR`

## ⚙️ Configuração

### Aliases de Path (vite.config.ts)

```typescript
{
  '@': './src',
  '@pages': './src/pages',
  '@components': './src/components',
  '@api': './src/api',
  '@styles': './src/styles',
  '@types': './src/types',
  // ... outros aliases
}
```

### Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# API Backend
VITE_API_BASE_URL=http://localhost:8080/api/v1

# Outras configurações
VITE_APP_NAME=BitRoute
```

## 🎯 Próximos Passos

### Alta Prioridade
- [ ] **Integração com Backend**: Implementar chamadas à API REST
  - Criar paste (`POST /api/v1/paste`)
  - Visualizar paste (`GET /api/v1/paste?shortlink={id}`)
  - Analytics (`GET /api/v1/analytics/{shortlink}`)
- [ ] **Tratamento de Erros**: Toast notifications, error boundaries
- [ ] **Loading States**: Skeletons e spinners em todas as operações assíncronas

### Média Prioridade
- [ ] **Autenticação**: Login, registro, sessão JWT
- [ ] **Dashboard de Usuário**: Gerenciar pastes criados
- [ ] **Analytics Visuais**: Gráficos de visualizações (Chart.js/Recharts)
- [ ] **FAQ & API Docs**: Conteúdo completo das páginas

### Baixa Prioridade
- [ ] **Modo Escuro**: Toggle de tema light/dark
- [ ] **PWA**: Service worker para offline-first
- [ ] **Compartilhamento Social**: Meta tags Open Graph, Twitter Cards
- [ ] **Atalhos de Teclado**: Vim-mode no editor
- [ ] **Testes**: Unit tests com Vitest, E2E com Playwright

## 📊 Integração com Backend

### Endpoints Disponíveis

**Criar Paste:**
```typescript
POST /api/v1/paste
Body: {
  paste_contents: string,
  expiration_length_in_minutes?: number
}
Response: { shortlink: string }
```

**Visualizar Paste:**
```typescript
GET /api/v1/paste?shortlink={id}
Response: {
  paste_contents: string,
  created_at: string,
  expiration_length_in_minutes?: number
}
```

**Analytics:**
```typescript
GET /api/v1/analytics/{shortlink}/total
GET /api/v1/analytics/{shortlink}/monthly
GET /api/v1/analytics/{shortlink}/month/{yearMonth}
```

## 🤝 Contribuindo

Este é um projeto educacional. Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📝 Licença

Projeto educacional desenvolvido para fins de estudo e prática de desenvolvimento web moderno com React e TypeScript.

## 👤 Autor

**Gustavo de Moura**

---

<div align="center">
  <sub>Built with ❤️ using React, TypeScript, Vite and Tailwind CSS</sub>
</div>
