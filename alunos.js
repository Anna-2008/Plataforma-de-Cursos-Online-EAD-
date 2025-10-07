const express = require('express');
const router = express.Router();

let alunos = [{ id: 1, nome: "João da Silva", email: "joao.silva@email.com" }];
let proximoId = 2;

// Rotas CRUD para Alunos...
router.post('/', (req, res) => {
    const { nome, email } = req.body;
    const novoAluno = { id: proximoId++, nome, email };
    alunos.push(novoAluno);
    res.status(201).json({ message: "Aluno criado!", aluno: novoAluno });
});
router.get('/', (req, res) => res.json(alunos));
router.get('/:id', (req, res) => {
    const aluno = alunos.find(a => a.id === parseInt(req.params.id));
    if (!aluno) return res.status(404).send('Aluno não encontrado.');
    res.json(aluno);
});
router.put('/:id', (req, res) => {
    const aluno = alunos.find(a => a.id === parseInt(req.params.id));
    if (!aluno) return res.status(404).send('Aluno não encontrado.');
    aluno.nome = req.body.nome || aluno.nome;
    aluno.email = req.body.email || aluno.email;
    res.json({ message: "Aluno atualizado!", aluno });
});
router.delete('/:id', (req, res) => {
    const index = alunos.findIndex(a => a.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send('Aluno não encontrado.');
    alunos.splice(index, 1);
    res.json({ message: "Aluno deletado!" });
});
module.exports = router;
