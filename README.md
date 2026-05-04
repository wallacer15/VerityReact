# Cadastro Multi-Etapas — Desafio Técnico Front-End

Projeto desenvolvido em React, TypeScript e Vite para resolver um fluxo de cadastro dividido em etapas, com foco em clareza, validação correta dos dados e uma experiência simples para o usuário.

A ideia foi entregar exatamente o que o desafio pede, sem inventar arquitetura desnecessária. A aplicação tem dados pessoais, endereço, dados profissionais, tela de resumo, busca automática de CEP, lista de profissões mockada, dark mode, exportação em PDF e testes unitários com cobertura acima de 80%.

## Stack utilizada

- **React 19** com TypeScript em modo strict
- **Vite 8** para desenvolvimento e build
- **React Hook Form** para controle dos formulários
- **Zod** para validação dos dados
- **Tailwind CSS v4** com suporte a dark mode por classe
- **MSW (Mock Service Worker)** para mockar a lista de profissões em ambiente de desenvolvimento
- **ViaCEP** para buscar endereço pelo CEP
- **jsPDF + jspdf-autotable** para gerar o PDF
- **Vitest + Testing Library + jsdom** para testes unitários
- **pnpm** como gerenciador de pacotes

## Pré-requisitos

Antes de rodar o projeto, garanta que você tem instalado:

- Node.js 20+
- pnpm 9+

## Instalação

```bash
pnpm install
```

## Rodando o projeto

```bash
pnpm dev
```

Depois é só acessar a URL exibida pelo Vite no terminal, normalmente:

```txt
http://localhost:5173
```

Em ambiente de desenvolvimento, o MSW é iniciado automaticamente e intercepta a chamada para:

```txt
/api/professions
```

Essa rota retorna a lista mockada de profissões usada no formulário.

## Testes

Para rodar os testes unitários:

```bash
pnpm test
```

Para gerar o relatório de cobertura:

```bash
pnpm test:coverage
```

O relatório HTML fica em:

```txt
coverage/index.html
```

A cobertura mínima configurada no projeto é de 80% para:

- statements
- branches
- functions
- lines

## Build de produção

```bash
pnpm build
```

## Estrutura do projeto

```txt
src/
├── app/
│   ├── App.tsx                     # Composição principal da aplicação
│   └── providers/                  # Providers globais do projeto
├── features/registration/
│   ├── RegistrationPage.tsx         # Página principal do fluxo de cadastro
│   ├── components/                  # Etapas do formulário e componentes do fluxo
│   ├── hooks/                       # Hooks de CEP, profissões e navegação
│   ├── schemas/                     # Schemas de validação com Zod
│   ├── types/                       # Tipos principais do cadastro
│   └── utils/                       # Funções auxiliares do fluxo
├── shared/
│   ├── components/                  # Componentes reutilizáveis
│   ├── services/                    # Serviços de CEP, profissões e PDF
│   └── utils/                       # Máscaras, validações e helpers gerais
├── mocks/                           # Configuração e handlers do MSW
├── test/                            # Setup dos testes
└── main.tsx                         # Bootstrap da aplicação
```

A separação foi feita para manter o projeto fácil de navegar. `features/registration` concentra o fluxo principal do desafio, `shared` guarda peças reutilizáveis, `mocks` isola a configuração do MSW e `app` fica responsável pela composição inicial da aplicação.

## Decisões técnicas

### Estado com React Hook Form

Usei um único formulário no fluxo principal do cadastro, compartilhado entre as etapas com `FormProvider`.

Não usei uma store global porque seria exagero para esse cenário. O fluxo é pequeno, previsível e o React Hook Form já resolve bem o controle dos dados preenchidos, validações e navegação entre etapas.

Cada etapa valida apenas os seus próprios campos antes de avançar, usando `trigger`. Isso evita sincronizar estado manualmente entre telas e mantém o fluxo mais simples de manter.

### Formulários com React Hook Form e Zod

As etapas usam React Hook Form porque o desafio exige validações mais controladas, máscaras e comportamento por campo.

As regras ficam centralizadas nos schemas do Zod, evitando validação espalhada dentro dos componentes. O formulário cobre campos obrigatórios, CPF com dígitos verificadores, data no formato brasileiro, telefone, CEP e salário em BRL.

### Máscaras sem biblioteca externa

Preferi não adicionar uma dependência só para resolver máscaras nesse desafio.

As máscaras foram feitas com funções puras em `shared/utils/masks.ts` e aplicadas diretamente nos campos que precisam de formatação:

```txt
cpf
cep
telefone
data
moeda
```

Isso deixa o código mais leve e mais fácil de testar.

### Busca de CEP com ViaCEP

A busca de endereço usa a API real do ViaCEP:

```txt
https://viacep.com.br/ws/{cep}/json/
```

O serviço trata CEP inválido, resposta com `erro: true`, estado de loading e falhas de requisição. Também faz o mapeamento dos campos retornados pela API, como `localidade` para cidade e `uf` para estado.

### Profissões mockadas com MSW

A lista de profissões vem de um serviço HTTP normal, chamando:

```txt
/api/professions
```

Em desenvolvimento, o MSW intercepta essa chamada e retorna os dados locais. Dessa forma, o componente não sabe se está consumindo mock ou API real, o que deixa a troca futura mais simples.

Nos testes unitários, o MSW também pode interceptar as chamadas HTTP para manter os cenários previsíveis e sem dependência de rede.

### Exportação em PDF

A exportação usa `jsPDF` com `jspdf-autotable`.

O PDF é gerado com título, data/hora e as seções do cadastro:

- dados pessoais
- endereço
- dados profissionais

Campos opcionais vazios não são exibidos, para evitar um PDF poluído.

### Dark mode

O dark mode foi implementado usando a estratégia `class` do Tailwind.

A aplicação aplica a classe `dark` no `document.documentElement`, persiste a escolha no `localStorage` e usa `prefers-color-scheme` como valor inicial quando o usuário ainda não escolheu um tema.

### Performance e simplicidade

Alguns cuidados foram aplicados sem complicar o projeto:

- componentes separados por responsabilidade
- formulário único para evitar duplicidade de estado
- validação centralizada com Zod
- hooks dedicados para CEP e profissões
- services isolados para CEP, profissões e PDF
- mocks isolados no MSW, sem dados mockados dentro dos componentes
- build com Vite, mantendo desenvolvimento e produção rápidos

A intenção foi manter o código performático, mas ainda fácil de ler.

### Acessibilidade

Também cuidei do básico bem feito:

- labels associados aos inputs
- `aria-invalid` nos campos com erro
- `aria-describedby` apontando para mensagens de erro
- mensagens de erro com texto, sem depender apenas de cor
- foco visível nos campos e botões
- navegação por etapas sem bloquear o uso por teclado

## Pontos que eu evoluiria depois

Como o objetivo era cumprir o desafio de forma direta, deixei algumas melhorias como próximos passos naturais:

- adicionar testes E2E com Playwright para cobrir o fluxo completo do usuário
- fazer code-splitting do serviço de PDF para reduzir o bundle inicial
- extrair textos para i18n caso o projeto precise suportar outros idiomas
- adicionar animações leves entre as etapas
- permitir salvar progresso parcial, mas somente com consentimento do usuário
- melhorar ainda mais a acessibilidade com anúncios de etapa via `aria-live`
- trocar o mock do MSW por uma API real sem alterar os componentes

## Observação final

O projeto foi pensado para ser simples de entender, fácil de rodar e fiel aos requisitos do desafio.

A arquitetura não tenta parecer maior do que o problema. A separação de responsabilidades existe para deixar o código organizado, testável e pronto para evoluir, mas sem transformar um formulário multi-etapas em uma aplicação desnecessariamente complexa.
