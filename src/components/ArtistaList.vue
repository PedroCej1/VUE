<template>
  <v-list>
    <v-list-item
      v-for="artista in artistas"
      :key="artista.id"
    >
      <v-list-item-content>
        {{ artista.nombre }}
      </v-list-item-content>

      <v-btn
        icon
        color="red"
        @click="$emit('borrar', artista.id)"
      >
        🗑
      </v-btn>
    </v-list-item>
  </v-list>
</template>

<script>
export default {
  props: {
    artistas: Array
  }
}
</script>