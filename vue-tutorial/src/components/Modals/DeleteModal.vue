<template>
    <div>
        <v-row justify="center">
            <v-dialog v-model="dialog" max-width="290">
                <v-card>
                    <v-card-title class="text-h5">
                        Excluir tarefa
                    </v-card-title>
                    <v-card-text>Tem certeza de que deseja excluir esta tarefa? Essa ação não poderá ser
                        desfeita.</v-card-text>
                    <v-card-actions>
                        <v-spacer></v-spacer>
                        <v-btn color="blue darken-1" text @click="$emit('closeDeleteModal')">
                            Cancelar
                        </v-btn>
                        <v-btn color="grey darken-1" text @click="$emit('closeDeleteModal'); deleteTask()">
                            Excluir
                        </v-btn>
                    </v-card-actions>
                </v-card>
            </v-dialog>
        </v-row>

    </div>
</template>

<script>
export default {
    data() {
        return {
            dialog: true
        }
    },
    methods: {
        deleteTask() {
            this.$store.dispatch('removeTask')
        },

    }
}
</script>

<style></style>