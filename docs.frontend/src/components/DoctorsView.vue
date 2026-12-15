<template>
  <div>
    <v-card>
      <v-card-title>
        Docs
        <v-spacer></v-spacer>
      </v-card-title>

      <v-row class="mx-2">
        <v-btn small class="mx-2 mt-3" color="primary" dark @click="showAddDialog = true">
          + Adicionar
        </v-btn>
        <v-spacer></v-spacer>
        <v-text-field
          v-model="search"
          append-icon="mdi-magnify"
          label="Buscar"
          single-line
          hide-details
        ></v-text-field>
      </v-row>
      <v-data-table :headers="headers" :items="doctors" :search="search">
        <template v-slot:item.image="{ item }">
          <v-img :src="item.image" max-height="50" max-width="50"></v-img>
        </template>

        <template v-slot:item.actions="{ item }">
          <div @click="updateSelected(item)">
            <v-icon small class="mr-2" @click="editItem(item)">
              mdi-pencil
            </v-icon>
            <v-icon small @click="deleteItem(item)"> mdi-delete </v-icon>
          </div>
        </template>
      </v-data-table>
    </v-card>
    <EditModal
      v-if="showEditDialog"
      :doctor="this.selectedItem"
      @closeEditDialog="closeEditDialog()"
    />
    <DeleteModal
      v-if="showDeleteDialog"
      :doctor="this.selectedItem"
      @closeDeleteDialog="closeDeleteDialog()"
    />
    <AddModal
      v-if="showAddDialog"
      @click="showAddDialog = true"
      @closeAddDialog="closeAddDialog()"
    />
  </div>
</template>

<script >
import { DoctorService } from "@/services/doctors-service";
import EditModal from "./EditModal.vue";
import DeleteModal from "./DeleteModal.vue";
import AddModal from "./AddModal.vue";

export default {
  components: { EditModal, DeleteModal, AddModal },
  data() {
    return {
      showEditDialog: false,
      showDeleteDialog: false,
      showAddDialog: false,
      selectedItem: {
        id: "",
        image: "",
        name: "",
      },
      doctorService: new DoctorService(),
      doctors: [],
      search: "",
      headers: [
        { text: "Foto", value: "image", sortable: false },
        {
          text: "Usuário",
          align: "start",
          sortable: true,
          value: "name",
        },

        { text: "Actions", value: "actions", sortable: false },
      ],
    };
  },
  async created() {
    await this.getAllDoctors();
  },
  methods: {
    async getAllDoctors() {
      const response = await this.doctorService.getAllDoctors();
      this.doctors = response.data;
    },
    editItem(item) {
      this.selectedItem = Object.assign({}, item);
      this.showEditDialog = true;
    },
    deleteItem(item) {
      this.selectedItem = Object.assign({}, item);
      this.showDeleteDialog = true;
    },
    updateSelected(item) {
      this.selectedItem = item;
    },
    async closeEditDialog() {
      this.showEditDialog = false;
      await this.getAllDoctors();
    },
    async closeDeleteDialog() {
      this.showDeleteDialog = false;
      await this.getAllDoctors();
    },
    async closeAddDialog() {
      this.showAddDialog = false;
    },
  },
};
</script>

<style >
</style>