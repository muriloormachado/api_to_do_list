// esse é o arquivo de rotas (define o que fazer para cada URL)

// importa o controller (onde a lógica está)
const taskController = require('../controllers/taskController');

// exporta uma função que recebe requisição (req) e resposta (res)
module.exports = (req, res) => {

    const url = req.url; // pega a URL da requisiçao
    const method = req.method; // pega o método HTTP

    // GET /tasks = listar todas as tarefas
    if (url === '/tasks' && method === 'GET') {
        return taskController.listTasks(req, res); // chama o controller
    }

    // POST /tasks = criar uma nova tarefa
    if (url === '/tasks' && method === 'POST') {
        return taskController.createTask(req, res); // chama o controller
    }

    // PUT /tasks/:id = atualizar uma tarefa específica
    if (url.startsWith('/tasks/') && method === 'PUT') {

        // pega o id da URL
        const id = url.split('/')[2];

        return taskController.updateTask(req, res, id); // chama o controller
    }

    // DELETE /tasks/:id = deletar uma tarefa específica
    if (url.startsWith('/tasks/') && method === 'DELETE') {

        // pega o id da URL
        const id = url.split('/')[2];

        return taskController.deleteTask(req, res, id); // chama o controller
    }

    // se nenhuma rota bater = erro 404
    res.statusCode = 404;
    res.end(JSON.stringify({ message: 'Rota não encontrada' })); // em JSON
};