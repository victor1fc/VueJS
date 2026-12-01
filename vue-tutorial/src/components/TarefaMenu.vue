<template>
  <div>
    <v-menu left>
      <template v-slot:activator="{ on, attrs }">
        <v-btn color="primary" dark v-bind="attrs" v-on="on" x-small icon>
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
  </div>
</template>

<script>
import EditModal from '@/components/Modals/EditModal.vue';

export default {
  components: {
    EditModal: EditModal,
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
  },
  methods: {
    closeEditModal() {
      this.items[0].show = false;
    },
  },
};
</script>

<style>
</style>