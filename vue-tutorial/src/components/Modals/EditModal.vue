<template>
  <v-row justify="center">
    <v-dialog v-model="dialog" max-width="600px">
      <v-card>
        <v-card-title>
          <span class="text-h5">Editar Tarefa</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12" sm="6" md="4">
                <v-text-field v-model="task.titulo" label="Descrição*" required></v-text-field>
              </v-col>            
            </v-row>
          </v-container>
          <small>*indicates required field</small>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="$emit('closeEditModal')">
            Cancelar
          </v-btn>
          <v-btn color="grey darken-1" text @click="$emit('closeEditModal'); saveTask()">
            Editar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script>
export default {
  data() {
    return {
      task: {},
    }
  },
  created () {
    this.task = {...this.$store.state.selectedTask};  
    console.log(this.task);
    
  },
  data() {
    return {
      dialog: true,
    };
  },

  methods: {
    saveTask() {
      this.$store.dispatch('updateTask', this.task, this.task.concluido);
      
    }
  },
};
</script>

<style>
</style>