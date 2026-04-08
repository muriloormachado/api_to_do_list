//esse é o arquivo modelos

const createTask = (id, title) => {
    return {
        id,
        title,
        completed: false

    };
};

module.exports = {createTask};