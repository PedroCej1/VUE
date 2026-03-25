<template>
  <v-container fluid class="fondo">
    <v-row justify="center" class="ma-3">
      <h1>Datos de música</h1>
    </v-row>

    <div class="stack-horizontal">
      <!-- Bloque de artistas  -->
      <BloqueArtistas />

      <BloqueDiscos />
    </div>
  </v-container>
</template>

<script>
import BloqueArtistas from '@/components/BloqueArtistas.vue'
import BloqueDiscos from '@/components/BloqueDiscos.vue'

export default {
  components: { BloqueArtistas, BloqueDiscos  }
}
</script>

<style scoped>
.fondo {
  background-color: #0c003c;
  min-height: 100vh;
  color: #fff;
}

.stack-horizontal {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>