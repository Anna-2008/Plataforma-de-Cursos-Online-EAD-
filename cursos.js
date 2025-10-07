const express = require('express');
const router = express.Router();

let cursos = [{ id: 1, titulo: "Curso de JavaScript Moderno", descricao: "Aprenda do básico ao avançado.", instrutor: "Carlos Silva" }];
let proximoId = 2;

// Rotas CRUD para Cursos...
router.post('/', (req, res) => {
    const { titulo, descricao, instrutor } = req.body;
    const novoCurso = { id: proximoId++, titulo, descricao, instrutor };
    cursos.push(novoCurso);
    res.status(21).json({ message: "Curso criado!", curso: novoCurso });
});
router.get('/', (req, res) => res.json(cursos));
router.get('/:id', (req, res) => {
    const curso = cursos.find(c => c.id === parseInt(req.params.id));
    if (!curso) return res.status(404).send('Curso não encontrado.');
    res.json(curso);
});
router.put('/:id', (req, res) => {
    const curso = cursos.find(c => c.id === parseInt(req.params.id));
    if (!curso) return res.status(404).send('Curso não encontrado.');
    curso.titulo = req.body.titulo || curso.titulo;
    curso.descricao = req.body.descricao || curso.descricao;
    res.json({ message: "Curso atualizado!", curso });
});
router.delete('/:id', (req, res) => {
    const index = cursos.findIndex(c => c.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send('Curso não encontrado.');
    cursos.splice(index, 1);
    res.json({ message: "Curso deletado!" });
});
module.exports = router;