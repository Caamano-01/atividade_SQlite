# API de Cadastro de Produtos (CRUD)

Este projeto é uma API RESTful completa desenvolvida para a atividade de gerenciamento de produtos. A aplicação utiliza **Node.js** com o framework **Express** e persiste os dados em um banco de dados local **SQLite**.

---

## Tecnologias e Dependências

As principais ferramentas utilizadas no desenvolvimento foram:

* **Node.js**: Ambiente de execução.
* **Express (^5.2.1)**: Framework para gerenciamento de rotas e requisições HTTP.
* **SQLite3 (^5.1.7)**: Driver para interação com o banco de dados relacional local.
* **Postman**: Utilizado para testes de integração e validação das rotas.

---

## Como Instalar e Rodar

1.  **Clone o repositório** ou baixe os arquivos.
2.  **Instale as dependências** executando o comando no terminal:
    ```bash
    npm install
    ```
3.  **Inicie o servidor**:
    ```bash
    npm start
    ```
    O servidor estará ativo em: `http://localhost:3000`.

---

## Documentação das Rotas (Endpoints)

A API opera sobre a tabela `produtos` no banco `cadastro_produtos.db`. Cada produto possui: `nome`, `descricao`, `preco` e `estoque`.

### 1. Listar Todos os Produtos
* **Rota:** `GET /produtos`
* **Descrição:** Retorna um array com todos os produtos cadastrados.

### 2. Criar Novo Produto
* **Rota:** `POST /produtos`
* **Corpo (JSON):**
    ```json
    {
      "nome": "Sabonete Dove",
      "descricao": "Sabonete em barra da Dove de 80g",
      "preco": 3.50,
      "estoque": 80
    }
    ```

### 3. Atualizar um Produto
* **Rota:** `PUT /produtos/:id`
* **Descrição:** Atualiza as informações de um produto específico com base no ID passado na URL.

### 4. Deletar um Produto
* **Rota:** `DELETE /produtos/:id`
* **Descrição:** Remove o registro do produto do banco de dados