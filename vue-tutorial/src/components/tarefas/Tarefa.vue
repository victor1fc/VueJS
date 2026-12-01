<template>
  <div>
    <v-list-item @click.stop="$emit('changeStatus', !tarefa.concluido)">
      <template>
        <v-list-item-action>
          <v-checkbox :input-value=tarefa.concluido   @click.stop="$emit('changeStatus', !tarefa.concluido)">

          </v-checkbox>
        </v-list-item-action>

        <v-list-item-content>
          <div :class="textClass">
            {{ tarefa.titulo }}
          </div>
        </v-list-item-content>

        <v-list-item-action>
          <span>
            <v-btn x-small color="red lighten-2" icon @click.stop="$emit('removeTask', $event)">
              <v-icon dark>
                mdi-trash-can
              </v-icon>
            </v-btn>
          </span>
        </v-list-item-action>
        <div class="space-between">
           <Menu  />
        </div>
       
      </template>
    </v-list-item>
  </div>
</template>

<script>
import MenuComponent from '../TarefaMenu.vue';

export default {
  components: {
    Menu: MenuComponent
  },
  props: {
    tarefa: {
      type: Object,
      required: true
    },
  },
  computed: {
    textClass() {
      return this.tarefa.concluido ? "text-decoration-line-through" : "text-decoration-none"
    }
  },
};
</script>

<style></style>
