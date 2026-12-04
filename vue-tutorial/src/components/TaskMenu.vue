<template>
  <div>
    <v-menu left>
      <template v-slot:activator="{ on, attrs }">
        <v-btn @click="updateSelectedTask()" color="primary" dark v-bind="attrs" v-on="on" x-small icon>
          <v-icon dark> mdi-dots-vertical </v-icon>
        </v-btn>
      </template>
      <v-list>
        <v-list-item @click="item.show = true" v-for="(item, index) in items" :key="index">
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
    <EditModal v-if="items[0].show" @closeEditModal="closeEditModal()" />
    <DeleteModal v-if="items[1].show" @closeDeleteModal="closeDeleteModal()"/>
  </div>
</template>

<script>
import EditModal from '@/components/Modals/EditModal.vue';
import DeleteModal from './Modals/DeleteModal.vue';

export default {
  components: {
    EditModal: EditModal,
    DeleteModal: DeleteModal,
  },
  data() {
    return {
      items: [
        { title: "Editar", icon: "mid-pencil-outline", show: false },
        { title: "Excluir", icon: "mid-trash-can-outline", show: false },
      ],
    };
  },
 props: {
  task: {
    type: Object,
    required: true
  },
 },
  methods: {
    closeEditModal() {
      this.items[0].show = false;
    },  
    closeDeleteModal(){
      this.items[1].show = false;
    },
    updateSelectedTask(){
      this.$store.dispatch('updateSelectedTask', this.task);  
    }
  },

};
</script>

<style>
</style>