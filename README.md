# Audiobook Tracker

Aplicacao web para acompanhar audiobooks que voce esta ouvindo (com foco inicial em cadastro manual, sem integracao com a Audible).

## Objetivo do projeto

Este projeto nasceu para servir como um tracker simples e evolutivo:

- cadastrar audiobooks manualmente
- acompanhar status de leitura/escuta
- ter base para evoluir para experiencia mobile

## Stack atual

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Persistencia local com `localStorage`

## Funcionalidades ja implementadas

- cadastro manual de audiobook
- campos: titulo, autor, narrador (opcional), status inicial, nota (opcional)
- listagem dos audiobooks cadastrados
- alteracao de status direto na lista
- armazenamento local no navegador (`localStorage`)

## Estrutura relevante

- `app/page.tsx`: tela principal (formulario + lista)
- `hooks/use-audiobooks.ts`: estado da UI e acoes de dominio
- `lib/storage.ts`: funcoes de persistencia no `localStorage`
- `types/audiobook.ts`: tipos centrais do dominio

## Como rodar localmente

1. Instale as dependencias:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

3. Abra no navegador:

`http://localhost:3000`

## Scripts disponiveis

- `npm run dev`: ambiente de desenvolvimento
- `npm run build`: build de producao
- `npm run start`: executa build em modo producao
- `npm run lint`: verifica padroes de codigo com ESLint

## Estado atual do produto (MVP)

O MVP atual prioriza simplicidade e aprendizado. Ainda nao ha:

- autenticacao
- sincronizacao em nuvem
- importacao automatica da biblioteca Audible


