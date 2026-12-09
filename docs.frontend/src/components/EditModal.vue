<template>
  <div>
    <v-dialog v-model="dialog" max-width="500px">    
      <v-card>
        <v-card-title>
          <span class="text-h5">Editar cadastro</span>
        </v-card-title>

        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12" sm="6" md="4">
                <v-text-field
                  v-model="editedItem.name"
                  label="Nome"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6" md="4">
                <v-text-field
                  v-model="editedItem.image"
                  label="Foto"
                ></v-text-field>
              </v-col>         
            </v-row>
          </v-container>
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="$emit('closeEditDialog')"> Cancel </v-btn>
          <v-btn color="blue darken-1" text > Save </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script >
export default {
  data() {
    return {
      dialog: true,
      editedItem: {}
    };
  },

  created () {
    this.editedItem = this.doctor;
  },
 
  props: {
    doctor: [],
  },
};
</script>

<style >
</style>