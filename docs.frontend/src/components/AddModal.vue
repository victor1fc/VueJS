<template>
  <v-row>
    <v-dialog v-model="dialog"  max-width="600px">  
      <v-card>
        <v-card-title>
          <span class="text-h5">Usuário</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12" sm="8" md="6">
                <v-text-field :v-model="doctor.name" label="Nome*" required></v-text-field>
              </v-col>
              <v-col cols="12" sm="8" md="6">
                <v-text-field :v-model="doctor.image" label="Foto*" required></v-text-field>
              </v-col>
            </v-row>
          </v-container>
          <small>*campo obrigatório</small>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey darken-1" text @click="$emit('closeAddDialog')">
            Cancelar
          </v-btn>
          <v-btn color="blue darken-1" text @click="$emit('closeAddDialog')">
            Salvar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script>
import { Doctor } from '@/models/Doctor';
export default { 
  data: () => ({
    doctor: new Doctor(0,"",""),
    dialog: true,
  }),
};
</script>

<style >
</style>