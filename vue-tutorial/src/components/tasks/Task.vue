<template>
  <div>
    <v-list-item
      @click.stop="updateStatus()"
    >
      <template>
        <v-list-item-action>
          <v-checkbox
            :input-value="task.concluido"
            @click.stop="updateStatus()"
          >
          </v-checkbox>
        </v-list-item-action>

        <v-list-item-content>
          <div :class="textClass">
            {{ task.titulo }}
          </div>
        </v-list-item-content>

        <v-list-item-action>
          <!-- <span>
            <v-btn
              x-small
              color="red lighten-2"
              icon
              @click.stop="$emit('removeTask', $event)"
            >
              <v-icon dark> mdi-trash-can </v-icon>
            </v-btn>
          </span> -->
        </v-list-item-action>
        <div class="space-between">
          <TaskMenu :task="task" />
        </div>
      </template>
    </v-list-item>
  </div>
</template>

<script>
import TaskMenuComponent from "../TaskMenu.vue";

export default {
  components: {
    TaskMenu: TaskMenuComponent,
  },
  props: {
    task: {
      type: Object,
      required: true,
    },
  },
  computed: {
    textClass() {
      return this.task.concluido
        ? "text-decoration-line-through"
        : "text-decoration-none";
    },
  },
  methods: {
    updateStatus() {
      this.task.concluido = !this.task.concluido;
      this.$emit('changeStatus');      
    }
  },

};
</script>

<style></style>
