<template>
  <div>
    <v-card>
      <v-card-title>
        Docs
        <v-spacer></v-spacer>
        <v-text-field
          v-model="search"
          append-icon="mdi-magnify"
          label="Search"
          single-line
          hide-details
        ></v-text-field>
      </v-card-title>
      <v-data-table :headers="headers" :items="doctors" :search="search">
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
    <EditModal v-if="showEditDialog" :doctor="this.selectedItem" @closeEditDialog= "closeEditDialog()" />
  </div>
</template>

<script >
import { DoctorService } from "@/services/doctors-service";
import EditModal from "./EditModal.vue";

export default {
  components: { EditModal },
  data() {
    return {
      showEditDialog: false,
      editedIndex: -1,
      selectedItem: {
        id: "",
        image: "",
        name: "",
      },
      doctorService: new DoctorService(),
      doctors: [],
      search: "",
      headers: [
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
    await this.doctorService.getAllDoctors().then((list) => {
      this.doctors = list.data;
    });
  },
  methods: {
    editItem(item) {
      this.editedIndex = this.doctors.indexOf(item);
      this.selectedItem = Object.assign({}, item);
      this.showEditDialog = true;
    },
    updateSelected(item) {
      this.selectedItem = item;
    },
    closeEditDialog(){
      this.showEditDialog = false;   
    }
  },
};
</script>

<style >
</style>