# 🧩 Hexagonal Architecture Study (Ports & Adapters)

Este repositório é um estudo prático sobre a **Arquitetura Hexagonal (Ports and Adapters)**, passando desde os fundamentos teóricos até a implementação de um pequeno projeto aplicando esses conceitos na prática.  

A ideia é explorar como separar as responsabilidades da aplicação, mantendo a **regra de negócio independente de frameworks, bancos de dados e detalhes de infraestrutura**.

---

## 🚀 Tecnologias Utilizadas

- **Node.js** + **TypeScript**
- **PostgreSQL** (banco de dados relacional)
- **Arquitetura Hexagonal (Ports & Adapters)**  
- **npm** como gerenciador de pacotes

---

## 📂 Estrutura do Projeto

O projeto segue a organização inspirada em Arquitetura Hexagonal:

src
├── core/usuario/model # Entidades e regras de negócio (core da aplicação)
├── core/usuario/service # Casos de uso que orquestram as entidades
├── adapter # Implementações técnicas (ex: banco de dados, repositórios)


Essa separação facilita:
- Testabilidade do código sem dependência de infra.
- Substituição de tecnologias (ex: trocar PostgreSQL por MongoDB) sem afetar a regra de negócio.
- Maior organização e clareza.

---

## ⚙️ Instalação

Clone o repositório:

```bash
git clone https://github.com/gabrielmazzini/Arquitetura-Hexagonal---Front-end.git
cd seu-repo
```

## Instale as dependências:
```bash
npm i
```

## Configure o banco de dados PostgreSQL no arquivo .env (exemplo abaixo):
```bash
DATABASE_URL=postgres://usuario:senha@localhost:5432/hexagonal_db
```

## ▶️ Executando o Projeto

Para rodar o projeto em ambiente de desenvolvimento:
```bash
npm run dev
```

## 🎯 Objetivo

Entender os fundamentos da Arquitetura Hexagonal.

Aplicar na prática a separação entre domínio e infraestrutura.

Mostrar como o uso de ports (interfaces) e adapters (implementações) deixa o sistema mais flexível e de fácil manutenção.


## 📖 Referências

Leonandor Leitão - Curso: Domine a arquitetura limpa e hexagonal.

"Clean Architecture" - Robert C. Martin (Uncle Bob)


