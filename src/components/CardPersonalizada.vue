<template>
  <v-card class="card-personalizada">
    <v-img
      :src="image || defaultImage"
      height="180"
      class="imagen"
    ></v-img>

    <v-card-item>
      <v-card-title class="nombre">{{ name }}</v-card-title>
      <v-card-subtitle>
        Películas: {{ films.length || 'Sin películas' }}
      </v-card-subtitle>
    </v-card-item>

    <v-divider class="mx-4 mb-1"></v-divider>

    <v-card-actions>
      <v-btn
      color="#1100a7"
        class="boton"
        block
        dark
        @click="$emit('detalle')"
      >
        Saber más
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
export default {
  name: "CardPersonalizada",
  props: {
    name: { type: String, required: true },
    films: { type: Array, default: () => [] },
    image: { type: String, default: "" },
  },
  data() {
    return {
      defaultImage:
        "https://static.wikia.nocookie.net/disney/images/1/15/Arianna_Tangled.jpg",
    };
  },
};
</script>

<style scoped>
.card-personalizada {
  background-color: #ffffff24;
  color: hsl(0, 0%, 100%);
  border-radius: 12px;
  padding: 10px;
  overflow: hidden; /* clave para que el border-radius se aplique también a la imagen */
}

.card-personalizada:hover {
  transform: translateY(-8px);
}

/* Imagen rellena ancho de la card, altura fija y bordes redondeados */
.imagen {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 12px 12px 12px 12px; 
}

/* Nombre de personaje */
.nombre {
  font-family: 'WaltographUI', cursive; /* Waltograph + fallback */
  font-size: 20px;
}

.boton {
  width: 100%;
  text-transform: none;
  font-weight: bold;
  color: rgb(255, 255, 255);
}

@font-face {
  font-family: 'WaltographUI';
  src: url('@/assets/fonts/waltographUI.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
}
</style>