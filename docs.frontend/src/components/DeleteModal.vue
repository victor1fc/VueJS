<template>
  <div>
    <v-row justify="center">
      <v-dialog v-model="dialog" persistent max-width="290">
        <v-card>
          <v-card-title class="text-h5"> Excluir cadastro </v-card-title>
          <v-card-text>Deseja confirmar a exclusão de {{doctor.name}}?</v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="red darken-1" text @click="$emit('closeDeleteDialog')">
              Cancelar
            </v-btn>
            <v-btn color="grey darken-1" text @click="$emit('closeDeleteDialog');deleteDoctor()">
              Excluir
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </div>
</template>

<script>
import { DoctorService } from '@/services/doctors-service';

export default {

  data() {
    return {
      dialog: true,
      doctorService: new DoctorService(),
    };
  },
  props: {
    doctor: {
      type: Object,
    },
  },
  methods: {
    deleteDoctor() {
        this.doctorService.deleteDoctor(this.doctor.id);
    }
  },
};
</script>

<style>
</style>