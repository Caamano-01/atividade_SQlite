// importa os módulos necessários
const express = require('express')
const sqlite3 = require('sqlite3').verbose()

// criação do servidor
const app = express()
const port = 3000

// middleware para ler JSON
app.use(express.json())

// conexão com o banco de dados
const db = new sqlite3.Database("./cadastro_produtos.db", (err) => {
    if (err) {
        console.log("Erro ao conectar com o banco de dados.")
    } else {
        console.log("Conectado com sucesso ao banco de dados.")
    }
})

// ROTA READ
app.get("/produtos", (request, response) => {
    db.all("SELECT * FROM produtos", [], (err, rows) => {
        if (err) {
            return response.status(500).json({ erro: err.message })
        }
        response.json(rows)
    })
})

// ROTA CREATE
app.post("/produtos", (request, response) => {
    const { nome, descricao, preco, estoque } = request.body

    const sql = "INSERT INTO produtos (nome, descricao, preco, estoque) VALUES (?, ?, ?, ?)"

    db.run(sql, [nome, descricao, preco, estoque], function (err) {
        if (err) {
            return response.status(500).json({ erro: err.message })
        }

        response.status(201).json({
            id: this.lastID,
            nome: nome,
            descricao: descricao,
            preco: preco,
            estoque: estoque
        })
    })
})

// ROTA UPDATE
app.put("/produtos/:id", (request, response) => {
    const id = request.params.id
    const { nome, descricao, preco, estoque} = request.body

    const sql = "UPDATE produtos SET nome=?, descricao=?, preco=?, estoque=? WHERE id=?"

    db.run(sql, [nome, descricao, preco, estoque, id], function (err) {
        if (err) {
            return response.status(500).json({ erro: err.message })
        }

        response.json({
            mensagem: "Dados de produto atualizados com sucesso."
        })
    })
})

// ROTA DELETE
app.delete("/produtos/:id", (request, response) => {
    const id = request.params.id

    db.run("DELETE FROM produtos WHERE id=?", [id], function (err) {
        if (err) {
            return response.status(500).json({ erro: err.message })
        }

        response.json({
            mensagem: "Produto removida com sucesso."
        })
    })
})


// SERVIDOR
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:3000`)
})