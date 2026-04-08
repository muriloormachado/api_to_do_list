//esse é o arquivo controle
const taskService = require('../services/taskService');

// Função auxiliar para ler body
const getRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = '';

        req. on ('data', chunk => {
            body += chunk.tostring();
        });

        req.on ('end', () => {
            resolve(JSON.parse(body)) ;
        });
    }); 
};

// Criar tarefa
const createTask = async (req, res) => {
    const body = await getRequestBody(req);

    const task = taskService.addTask(body.title);

    res.statusCode = 201;
    res.end(JSON.stringify(task));
};

// Listar tarefas
const listTasks = (req, res) => {
    const tasks = taskService.getTasks();
    res.statusCode = 200;
    res.end(JSON. stringify(tasks));
};

// Atualizar tarefa
const updateTask = async (req, res, id) => {
    const body = await getRequestBody(req);
    const task = taskService.updateTask(id, body.title);

    if (!task) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ message: 'Não encontrada' }));
    }

    res.end(JSON.stringify(task));
};

// Deletar tarefa
const deleteTask = (req, res, id) => {
    const success = taskService.deleteTask(id);

    if (!success) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ message: 'Não encontrada' }));
    }

    res.end(JSON.stringify({ message: 'Removida' }));
};

module.exports = {
    createTask,
    ListTasks,
    updateTask,
    deleteTask
};