<template>
    <v-row justify="center">
        <v-col class="bloque" cols="10" md="9">

            <div>
                <h1 class="tituloa">Discos</h1>
                <div class="botones-artistas">
                    <button v-for="(disco, index) in store.discos" :key="disco.id"
                        :class="[index % 2 === 0 ? 'boton-blanco' : 'boton-gris', botonActivo ? 'activo' : 'inactivo']"
                        :disabled="!botonActivo" @click="seleccionarDisco(disco)">
                        {{ disco.nombre }} - {{ nombreArtista(disco.artistaId) }}
                    </button>
                </div>
            </div>

            <!-- MODAL -->
            <div v-if="mostrarModal" class="modal-overlay" @click.self="cerrarModal">
                <div class="modal-content">
                    <h3>Editar Disco</h3>
                    <v-text-field v-model="nombreEditado" label="Título del disco" />

                    <v-select v-model="nuevoArtistaId" :items="store.artistas" item-text="nombre" item-value="id"
                        label="Selecciona artista" />

                    <div style="margin-top:10px">
                        <v-row justify="space-between">
                            <v-col cols="12" sm="4">
                                <v-btn color="success" @click="guardarCambios" block>Guardar</v-btn>
                            </v-col>
                            <v-col cols="12" sm="4">
                                <v-btn color="red" @click="eliminar" block>Borrar</v-btn>
                            </v-col>
                            <v-col cols="12" sm="4">
                                <v-btn color="secondary" @click="cerrarModal" block>Cancelar</v-btn>
                            </v-col>
                        </v-row>
                    </div>
                </div>
            </div>

            <!-- BOTONES -->
            <v-row class="mt-6">
                <v-col>
                    <v-text-field v-model="nuevoDisco" dense outlined placeholder="Nombre del disco" hide-details
                        class="boton-blanco" />

                    <v-select v-model="nuevoArtistaId" :items="store.artistas" item-text="nombre" item-value="id"
                        class="desplegable" label="Selecciona artista" />

                    <v-btn color="primary" @click="agregar" block class="mt-0">
                        Añadir
                    </v-btn>
                </v-col>
            </v-row>

            <v-btn color="secondary" @click="activarBotones" block class="mt-2">
                Editar lista
            </v-btn>

        </v-col>
    </v-row>
</template>

<script>
import { ref } from 'vue'
import { useMusicStore } from '@/stores/musicStore'

export default {
    name: "BloqueDiscos",
    setup() {
        const store = useMusicStore()

        const nuevoDisco = ref('')
        const nuevoArtistaId = ref(null)
        const discoSeleccionado = ref(null)
        const nombreEditado = ref('')
        const mostrarModal = ref(false)
        const botonActivo = ref(false)

        const agregar = () => {
            if (!nuevoDisco.value.trim() || !nuevoArtistaId.value) return
            store.addDisco(nuevoDisco.value, nuevoArtistaId.value)
            nuevoDisco.value = ''
            nuevoArtistaId.value = null
        }

        const seleccionarDisco = (disco) => {
            discoSeleccionado.value = disco
            nombreEditado.value = disco.nombre
            nuevoArtistaId.value = disco.artistaId
            mostrarModal.value = true
        }

        const guardarCambios = () => {
            if (!nombreEditado.value.trim() || !nuevoArtistaId.value || !discoSeleccionado.value) return
            store.editDisco(discoSeleccionado.value.id, nombreEditado.value, nuevoArtistaId.value)
            cerrarModal()
        }

        const eliminar = () => {
            if (!discoSeleccionado.value) return
            store.deleteDisco(discoSeleccionado.value.id)
            cerrarModal()
        }

        const cerrarModal = () => {
            mostrarModal.value = false
            discoSeleccionado.value = null
            nombreEditado.value = ''
            nuevoArtistaId.value = null
        }

        const activarBotones = () => {
            botonActivo.value = true
        }

        const nombreArtista = (id) => {
            const a = store.artistas.find(a => a.id === id)
            return a ? a.nombre : 'Desconocido'
        }

        return {
            store,
            nuevoDisco,
            nuevoArtistaId,
            discoSeleccionado,
            nombreEditado,
            mostrarModal,
            botonActivo,
            agregar,
            seleccionarDisco,
            guardarCambios,
            eliminar,
            cerrarModal,
            activarBotones,
            nombreArtista
        }
    }
}
</script>

<style scoped>
.bloque {
    background-color: #270065;
    padding: 15px;
    border-radius: 10px;
    margin: 5px;
}

.desplegable{
    background-color: #ffffff32;
    border-radius: 10px;
    padding: 0px;
    margin-top: 5px;
    margin-bottom: 5px;
    padding-left: 5px;
}

.tituloa {
    color: rgb(255, 255, 255);
    text-align: center;
}

.botones-artistas {
    display: flex;
    flex-direction: column;
    gap: 0px;
}

.botones-artistas button {
    padding: 5px 5px;
    border: none;
    border-radius: 2px;
    cursor: pointer;
    opacity: 85%;
    transition: transform 0.1s;
}

.botones-artistas button:disabled {
    cursor: not-allowed;
}

.boton-blanco {
    background-color: white;
    color: black;
}

.boton-gris {
    background-color: #ccc;
    color: black;
}

.botones-artistas button:hover:not(:disabled) {
    transform: scale(1.02);
}

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

.modal-content {
    color: #0c003c;
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    min-width: 300px;
    max-width: 90%;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    display: flex;
    flex-direction: column;
    align-items: center;
}
</style>