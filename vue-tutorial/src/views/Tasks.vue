<template>
  <div>
    <v-container>
      <v-row>
        <v-col cols="12" sm="6">
          <v-text-field v-model="description" label="Descrição da tarefa" hide-details="auto"></v-text-field>
        </v-col>
        <v-col cols="12" sm="3">
          <v-btn color="primary" @click="addTask()">

            Adicionar Tarefa
          </v-btn>
        </v-col>
      </v-row>
    </v-container>

    <v-list flat subheader>
      <v-list-item-group multiple active-class="">
        <div v-for="task, index in $store.state.tasks" :key="index">
          <v-row align="center">
            <Task :task="task" @changeStatus="updateTask(task, $event)" @removeTask="removeTask(task)" />           
          </v-row>
        </div>
      </v-list-item-group>
    </v-list>
  </div>
</template>

<script>
import TaskComponent from '@/components/tasks/Task.vue';

export default {
  name: "Home",

  components: {
    Task: TaskComponent,
  },
  data() {
    return {
      description: "",  
    }
  },
  created() {   
    this.$store.dispatch('updateTasks');
  },
  methods: {
    async addTask(){
      await this.$store.dispatch('addTask', this.description);
      this.description = "";
    },
    async updateTask(task){
      await this.$store.dispatch('updateTask', task);
    },
    async removeTask(task){
      await this.$store.dispatch('removeTask', task);
    },     
   
 
  }
};
</script>
