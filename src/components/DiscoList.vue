<template>
  <v-list>
    <v-list-item
      v-for="disco in discos"
      :key="disco.id"
    >
      <v-list-item-content>
        <!-- Nombre del disco y su artista -->
        <div><strong>{{ disco.titulo }}</strong></div>
        <div style="font-size: 0.9em; color: gray;">Artista: {{ disco.artista.nombre }}</div>
      </v-list-item-content>

      <!-- Botón borrar -->
      <v-btn
        icon
        color="red"
        @click="$emit('borrar', disco.id)"
      >
        🗑
      </v-btn>
    </v-list-item>
  </v-list>
</template>

<script>
export default {
  props: {
    discos: {
      type: Array,
      required: true
    }
  }
}
</script>