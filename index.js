const connection = require('./models/db');
const util = require('util');
const express = require('express');
const app = express();
const path = require('path');
const query = util.promisify(connection.query).bind(connection);
app.use(express.json());
app.use(express.static(path.join(__dirname, 'src')));
app.get('/', (req, res) => { 
    res.sendFile(path.join(__dirname, 'src', 'index.html'));
});
app.get('/produtos', async (req, res) => {
    try {
        const results = await query('SELECT * FROM produto');
        res.json(results);
    } catch (err){
        res.status(500).json({ error: err.message});
    }
});
app.post('/produtos', async (req, res) => {
    const { nome, preco } = req.body;
    try {
        const results = await query('insert into produtos (nome, preco) values (?, ?)', [nome, preco]);
        res.status(201).json({ id: results.insertId });
        } catch (err) {
            console.error('erro no MySQL:', err);
            res.status(500).json({ error: err.massage});
        
    }
});
app.put('/produtos/:id', async (req, res) => {
    const { id } = req.params;
    const { nome, preco } = req.body;
    try{
        const results = await query (' UPDATE produtos Set nome = ?, preco = ? WHERE id = ?')
       res.json({ message: 'Dados atualizados com sucesso'});
    } catch (err) {
        console.error('Erro no MySQL;', err);
        res.status(500).json({ error: err.message});
    }
});
app.listen(8080, () => {
    console.log(`Servidor rodando em http://localhost:${8080}`);
});