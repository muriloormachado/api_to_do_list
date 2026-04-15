// esse é o arquivo de modelos

// função que cria uma tarefa
const createTask = (id, title, completed) => {
    return {
        id, // id da tarefa

        title, // título da tarefa

        // se 'completed' vier undefined ou null, assume false
        // ?? é o operador "nullish coalescing", que realiza o que descreve a linha de cima
        completed: completed ?? false
    };
};

// exporta p usar em outros arquivos
module.exports = { createTask };