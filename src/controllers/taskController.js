// importa o serviço de tarefas (onde fica a lógica)
const taskService = require('../services/taskServices');

// função p ler o corpo (body) da requisição
const getRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = ''; // variável p guardar dados recebidos

        // evento que é chamado quando chega requisição
        req.on('data', chunk => {
            body += chunk.toString(); // junta em texto
        });

        // evento chamado quando termina de receber tudo
        req.on('end', () => {
            resolve(JSON.parse(body)); // transforma em JSON
        });
    });
};

// função p criar uma tarefa
const createTask = async (req, res) => {
    const body = await getRequestBody(req); // pega os dados enviados pelo cliente

    // cria a tarefa usando title e completed
    const task = taskService.addTask(body.title, body.completed);

    res.statusCode = 201; // criação com sucesso
    res.end(JSON.stringify(task)); // retorna a tarefa criada em JSON
};

// função para listar todas as tarefas
const listTasks = (req, res) => {
    const tasks = taskService.getTasks(); // pega todas as tarefas do services.js

    res.statusCode = 200; // quando dá certo
    res.end(JSON.stringify(tasks)); // retorna a lista de tarefas
};

// função p atualizar uma tarefa
const updateTask = async (req, res, id) => {
    const body = await getRequestBody(req); // pega os dados enviados

    // atualiza title e completed da tarefa pelo id
    const task = taskService.updateTask(id, body.title, body.completed);

    // se não encontrar a tarefa
    if (!task) {
        res.statusCode = 404; // o erro
        return res.end(JSON.stringify({ message: 'Não encontrada' }));
    }

    res.end(JSON.stringify(task)); // retorna a tarefa feita
};

// função para deletar uma tarefa
const deleteTask = (req, res, id) => {
    const success = taskService.deleteTask(id); // tenta deletar pelo id

    // se não encontrou
    if (!success) {
        res.statusCode = 404; // o famoso "erro"
        return res.end(JSON.stringify({ message: 'Não encontrada' }));
    }

    res.end(JSON.stringify({ message: 'Removida' })); // confirma a remoção
};

// exporta funções p usadas no routes.js
module.exports = {
    createTask,   // criar tarefa
    listTasks,    // listar tarefas
    updateTask,   // atualizar tarefa
    deleteTask    // deletar tarefa
};