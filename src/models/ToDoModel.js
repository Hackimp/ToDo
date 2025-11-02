import { task } from "../data/dados.js";

export default class ToDoModel {

    static listar(){
        return task;
    }

    static buscarPorId(id){
        return task.find(t => t.id === parseInt(id));
    }


    static criar({ title, description, status }) {
        const novaTask = {
        id: task.length + 1,
        title,
        description,
        status,
        createdAt: new Date().toISOString(),
        };

        task.push(novaTask);
        return novaTask;
  }

    static atualizar(id, dados){
        const index = task.findIndex(t => t.id === Number(id));
        if (index === -1) {
            return null;
        }
        task[index] = {...task[index], ...dados};
        return task[index];
    }


    static deletar(id){
        const index = task.findIndex(t => t.id === Number(id));
        if(index === -1){
            return false;
        }
        task.splice(index, 1);

        return true;
    }


}