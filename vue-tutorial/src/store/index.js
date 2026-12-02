import { TaskService } from "@/services/task-service";
import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

const taskService = new TaskService();

export const store = new Vuex.Store({
  state: {
    tasks: [],
    selectedTask: {},
  },
  mutations: {
    UPDATE_TASKS(state, tasks) {
      state.tasks = tasks;
    },
    UPDATE_SELECTED_TASK(state, task) {
      state.selectedTask = task;
    },
  },
  actions: {
    async updateTasks({ commit }) {
      try {
        const tasks = await taskService.getAllTasks();
        commit("UPDATE_TASKS", tasks);
      } catch (error) {
        console.log(error);
      }
    },

    async addTask({ dispatch }, description) {
      try {
        if (!description.trim()) return;
        await taskService.createTask(description);
        await dispatch("updateTasks");
      } catch (error) {
        console.log(error);
      }
    },

    async updateTask({ dispatch }, { task, status }) {
      try {
        await taskService.updateTask({
          ...task,
          concluido: status,
        });
        await dispatch("updateTasks");
      } catch (error) {
        console.log(error);
      }
    },
    async removeTask({ dispatch }, task) {
      try {
        await taskService.deleteTask(task.id);
        await dispatch("updateTasks");
      } catch (error) {
        console.log(error);
      }
    },
    updateSelectedTask({ commit },  task) {
      commit("UPDATE_SELECTED_TASK", task);
    },
  },
});
