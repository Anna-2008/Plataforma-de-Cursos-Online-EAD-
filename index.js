const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para o Express entender JSON
app.use(express.json());

// Importando os arquivos de rotas
const cursosRouter = require('./cursos');
const alunosRouter = require('./alunos');
const matriculasRouter = require('./matriculas');

// Usando as rotas com prefixos para organização
app.use('/api/cursos', cursosRouter);
app.use('/api/alunos', alunosRouter);
app.use('/api/matriculas', matriculasRouter);

// Iniciando o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});