// importa a função que cria uma tarefa (model)
const { createTask } = require('../models/taskModels');

// array que armazena todas as tarefas (banco de dados em memória)
let tasks = [];

// contador para gerar IDs únicos automaticamente
let idCounter = 1;

// Criar tarefa
const addTask = (title, completed) => {

    // cria uma nova tarefa com id automático
    const task = createTask(idCounter++, title, completed);

    // adiciona a tarefa no array
    tasks.push(task);

    // retorna a tarefa criada
    return task;
};

// Listar tarefas
const getTasks = () => tasks; // retorna todas as tarefas

// Atualizar tarefa
const updateTask = (id, title, completed) => {

    // procura a tarefa pelo id
    const task = tasks.find(t => t.id == id);

    // se não encontrar, retorna null
    if (!task) return null;

    // só atualiza o título se vier um valor
    if (title !== undefined) {
        task.title = title;
    }

    // só atualiza o completed se vier um valor
    if (completed !== undefined) {
        task.completed = completed;
    }

    // retorna a nova tarefa
    return task;
};

// Deletar tarefa
const deleteTask = (id) => {

    // encontra o id da tarefa no array
    const index = tasks.findIndex(t => t.id == id);

    // se não encontrar, retorna false
    if (index === -1) return false;

    // remove a tarefa do array
    tasks.splice(index, 1);

    // retorna true (sucesso)
    return true;
};

// exporta as funções p usar no controllers
module.exports = {
    addTask,     // criar tarefa
    getTasks,    // listar tarefas
    updateTask,  // atualizar tarefa
    deleteTask   // deletar tarefa
};