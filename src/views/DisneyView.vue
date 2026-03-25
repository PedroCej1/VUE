<template>
  <v-container fluid class="app-fondo">
    <h1 class="titulo">Personajes Disney</h1>

    <!-- Input de búsqueda -->
    <div class="busqueda">
      <v-text-field
        v-model="query"
        label="Buscar personaje"
        outlined
        dense
        @keyup.enter="buscar"
      ></v-text-field>
      <v-btn color="#110077" dark @click="buscar">Buscar</v-btn>
    </div>

    <v-progress-circular
      v-if="store.loading"
      indeterminate
      color="primary"
    ></v-progress-circular>

    <div v-if="store.error" class="red--text">{{ store.error }}</div>

    <!-- contenedor flexible de cards -->
    <div class="cards-container">
      <CardPersonalizada
        v-for="char in store.characters"
        :key="char._id"
        :name="char.name"
        :films="char.films"
        :image="char.imageUrl"
        @detalle="verDetalle(char._id)"
      />
    </div>

    <!-- Botón Ver más -->
    <div class="ver-mas" v-if="store.nextPage">
      <v-btn
        color="#110077"
        dark
        :loading="store.loading"
        @click="store.next"
      >
        Ver más
      </v-btn>
    </div>
  </v-container>
</template>

<script>
import CardPersonalizada from "@/components/CardPersonalizada.vue";
import { useDisneyStore } from "@/stores/DisneyStore";

export default {
  name: "DisneyView",
  components: { CardPersonalizada },
  data() {
    return {
      store: useDisneyStore(),
      query: "",
    };
  },
  created() {
    this.store.fetchCharacters(); // carga la primera página
  },
  methods: {
    verDetalle(id) {
      this.$router.push(`/disney/detalle/${id}`);
    },

    // buscar personajes por nombre
    buscar() {
      const url = this.query
        ? `https://api.disneyapi.dev/character?name=${encodeURIComponent(this.query)}`
        : undefined;
      this.store.fetchCharacters(url);
    },

    // limpiar búsqueda y volver a la primera página
    limpiar() {
      this.query = "";
      this.store.fetchCharacters();
    },
  },
};
</script>

<style scoped>
.app-fondo {
  background-color: #0c003c;
  min-height: 100vh;
  padding: 20px;
}

.titulo {
  color: white;
  text-align: center;
  margin-bottom: 20px;
}

/* Buscador */
.busqueda {
 display: flex;
  justify-content: center;  /* centra horizontalmente */
  align-items: stretch;     /* fuerza misma altura */
  gap: 10px;
  margin-bottom: 20px;
  color: aliceblue;
  background-color:#ffffff5a;;
  border-radius: 10px;
}





/* contenedor flexible de cards */
.cards-container {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
}

.cards-container > * {
  flex: 0 0 300px;
}

.ver-mas {
  display: flex;
  justify-content: center;
  margin: 20px 0;
}


@font-face {
  font-family: 'WaltographUI';
  src: url('@/assets/fonts/waltographUI.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
}



</style>