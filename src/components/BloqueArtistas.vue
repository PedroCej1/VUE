<template>
  <v-row justify="center">
    <v-col class="bloque" cols="10" md="9">

      <div>
        <h1 class="tituloa">Artistas</h1>
        <div class="botones-artistas">
          <button
            v-for="(artista, index) in store.artistas"
            :key="artista.id"
            :class="[index % 2 === 0 ? 'boton-blanco' : 'boton-gris', botonActivo ? 'activo' : 'inactivo']"
            :disabled="!botonActivo"
            @click="seleccionarArtista(artista)"
          >
            {{ artista.nombre }}
          </button>
        </div>
      </div>

      <!-- MODAL -->
      <div v-if="mostrarModal" class="modal-overlay" @click.self="cerrarModal">
        <div class="modal-content">
          <h3>Editar Artista</h3>
          <input v-model="nombreEditado" />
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
          <v-text-field
            v-model="nuevoArtista"
            dense
            outlined
            placeholder="Añadir artista aqui..."
            hide-details
            class="boton-blanco"
          />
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
  name: "BloqueArtistas",
  setup() {
    const store = useMusicStore()
    const nuevoArtista = ref('')
    const artistaSeleccionado = ref(null)
    const nombreEditado = ref('')
    const mostrarModal = ref(false)
    const botonActivo = ref(false)

    const agregar = () => {
      if (!nuevoArtista.value.trim()) return
      store.addArtista(nuevoArtista.value)
      nuevoArtista.value = ''
    }

    const seleccionarArtista = (artista) => {
      artistaSeleccionado.value = artista
      nombreEditado.value = artista.nombre
      mostrarModal.value = true
    }

    const guardarCambios = () => {
      if (!nombreEditado.value.trim() || !artistaSeleccionado.value) return
      store.editArtista(artistaSeleccionado.value.id, nombreEditado.value)
      cerrarModal()
    }

    const eliminar = () => {
      if (!artistaSeleccionado.value) return
      store.deleteArtista(artistaSeleccionado.value.id)
      cerrarModal()
    }

    const cerrarModal = () => {
      mostrarModal.value = false
      artistaSeleccionado.value = null
      nombreEditado.value = ''
    }

    const activarBotones = () => {
      botonActivo.value = true
    }

    return {
      store,
      nuevoArtista,
      artistaSeleccionado,
      nombreEditado,
      mostrarModal,
      botonActivo,
      agregar,
      seleccionarArtista,
      guardarCambios,
      eliminar,
      cerrarModal,
      activarBotones
    }
  }
}
</script>

<style scoped>
.fondo {
  background-color: #0c003c;
  min-height: 100vh;
  color: #fff;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
    color:#0c003c;
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  min-width: 300px;
  max-width: 90%;
  box-shadow: 0 2px 10px rgba(0,0,0,0.3);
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

.bloque {
  background-color: #270065;
  padding: 15px;
  border-radius: 10px;
  margin: 5px;
}

.tituloa {
  color: rgb(255,255,255);
  text-align: center;
}

.stack-horizontal {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>