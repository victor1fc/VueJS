<template>
  <v-card>
    <v-card-title>
      Médicos
      <v-spacer></v-spacer>
      <v-text-field
        v-model="search"
        append-icon="mdi-magnify"
        label="Search"
        single-line
        hide-details
      ></v-text-field>
    </v-card-title>
    <v-data-table
      :headers="headers"
      :items="doctors"
      :search="search"
    ></v-data-table>
  </v-card>
</template>

<script >
import { DoctorService } from "@/services/doctors-service";

export default {
  data() {
    return {
      doctorService: new DoctorService(),
      doctors: [],
      search: "",
      headers: [
        {
          text: "Médico",
          align: "start",
          sortable: true,
          value: "name",
        },
      ],
    };
  },
  async created() {
     await this.doctorService.getAllDoctors().then( (list) => {
       this.doctors = list.data;
    });
  },
};
</script>

<style >
</style>