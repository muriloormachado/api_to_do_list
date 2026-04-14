//esse é o arquivo modelos

const createTask = (id, title, completed) => {
    return {
        id,
        title,
        completed: completed ?? false

    };
};

module.exports = {createTask};