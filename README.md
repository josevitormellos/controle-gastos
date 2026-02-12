
# 💰 Sistema de Controle de Gastos Residenciais

Projeto desenvolvido como teste técnico para vaga de Desenvolvedor Júnior.

O sistema permite o cadastro e gerenciamento de pessoas, categorias e transações financeiras, respeitando regras de negócio específicas definidas no enunciado.


## 🛠 Tecnologias Utilizadas

### 🔹 Back-end

* C#
* .NET Web API
* Entity Framework Core
* SQL Server

### 🔹 Front-end

* React
* TypeScript
* Vite

### 🔹 Persistência

* Banco de dados relacional (dados permanecem após reinício da aplicação)

## 📌 Arquitetura

O projeto foi estruturado com separação clara entre:

* **Web API (.NET)** → responsável pelas regras de negócio, validações e persistência.
* **Front-end (React + TypeScript)** → responsável pela interface, interação com o usuário e consumo da API.

A comunicação é realizada via HTTP utilizando endpoints REST.

# 📋 Funcionalidades Implementadas


## 👤 Cadastro de Pessoas

Permite:

* Criar pessoa
* Editar pessoa
* Excluir pessoa
* Listar pessoas
* Filtrar por nome
* Paginação

### Regras:

* O identificador é gerado automaticamente.
* Nome com tamanho máximo de 200 caracteres.
* Ao excluir uma pessoa, todas as transações associadas são removidas (cascade delete).

## 🏷 Cadastro de Categorias

Permite:

* Criar categoria
* Editar categoria
* Excluir categoria
* Listar categorias
* Filtrar por descrição
* Paginação

### Campos:

* Descrição (máximo 400 caracteres)
* Finalidade:

  * Despesa
  * Receita
  * Ambas


## 💳 Cadastro de Transações

Permite:

* Criar transação
* Excluir transação
* Listar transações
* Filtrar por pessoa
* Filtrar por categoria
* Paginação

### Campos:

* Descrição
* Valor (positivo)
* Tipo (Despesa / Receita)
* Categoria
* Pessoa

### Regras de Negócio Implementadas:

* Valor deve ser positivo.
* Menores de idade não podem cadastrar receitas.
* A categoria deve ser compatível com o tipo da transação.

  * Exemplo: não é permitido usar categoria "Receita" para uma "Despesa".
* As principais validações são feitas no back-end para garantir integridade dos dados.


## 📊 Consulta de Totais por Pessoa

O sistema calcula:

* Total de receitas
* Total de despesas
* Saldo (Receita - Despesa)

Também apresenta o total geral consolidado.


# 🧠 Decisões Técnicas

* Separação clara entre front-end e back-end.
* Reutilização do mesmo formulário para Create e Update.
* Paginação e filtros implementados no front-end.
* Regras críticas implementadas no back-end.
* Código organizado por responsabilidade (FormPanel e ListPanel).
* Uso de DTOs para comunicação com a API.


# 🚀 Como Rodar o Projeto

## 🔹 Back-end

1. Restaurar dependências:

dotnet restore


2. Atualizar banco de dados:

Update-Database


3. Executar a API:

dotnet run

A API será iniciada localmente (verificar porta configurada no projeto).


## 🔹 Front-end

1. Instalar dependências:

npm install


2. Executar aplicação:

npm run dev


A aplicação estará disponível em:

http://localhost:5173


# 📌 Considerações Finais

O projeto foi desenvolvido priorizando:

* Clareza e organização do código
* Separação de responsabilidades
* Implementação correta das regras de negócio
* Boas práticas com .NET e React

O objetivo foi entregar uma solução funcional, organizada e de fácil manutenção, demonstrando conhecimento em desenvolvimento full stack.


# 👨‍💻 Autor

Jose Vitor de Mello Silva


