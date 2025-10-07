const express = require('express');
const router = express.Router();

let matriculas = [];
let proximoId = 1;

router.post('/', (req, res) => {
    const { aluno_id, curso_id } = req.body;
    if (!aluno_id || !curso_id) {
        return res.status(400).json({ message: "O ID do aluno e do curso são obrigatórios." });
    }
    const novaMatricula = {
        id: proximoId++,
        aluno_id,
        curso_id,
        data_matricula: new Date()
    };
    matriculas.push(novaMatricula);
    res.status(201).json({ message: "Matrícula realizada com sucesso!", matricula: novaMatricula });
});

router.get('/', (req, res) => {
  res.json(matriculas);
});

module.exports = router;