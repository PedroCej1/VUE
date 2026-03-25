<template>
  <v-container fluid class="detalle-fondo">

    <v-btn class="mb-4" color="white" @click="$router.back()">
      ← Volver
    </v-btn>

    <v-card v-if="character" class="detalle-card">

      <!-- Imagen izquierda -->
      <div class="detalle-imagen">
        <v-img :src="character.imageUrl" height="100%" cover></v-img>
      </div>

      <!-- Info derecha -->
      <div class="detalle-info">
        <h1 class="nombre">{{ character.name }}</h1>

        <p>
          <strong>Películas:</strong>
          {{ character.films?.length ? character.films.join(", ") : "no hay registros" }}
        </p>

        <p>
          <strong>Cortos:</strong>
          {{ character.shortFilms?.length ? character.shortFilms.join(", ") : "no hay registros" }}
        </p>

        <p>
          <strong>Series:</strong>
          {{ character.tvShows?.length ? character.tvShows.join(", ") : "no hay registros" }}
        </p>

        <p>
          <strong>Videojuegos:</strong>
          {{ character.videoGames?.length ? character.videoGames.join(", ") : "no hay registros" }}
        </p>

        <p>
          <strong>Atracciones:</strong>
          {{ character.parkAttractions?.length ? character.parkAttractions.join(", ") : "no hay registros" }}
        </p>

        <p>
          <strong>Aliados:</strong>
          {{ character.allies?.length ? character.allies.join(", ") : "no hay registros" }}
        </p>

        <p>
          <strong>Enemigos:</strong>
          {{ character.enemies?.length ? character.enemies.join(", ") : "no hay registros" }}
        </p>

      </div>

    </v-card>


  </v-container>
</template>

<script>
import { useDisneyStore } from "@/stores/DisneyStore";

export default {
  name: "DisneyDetail",

  data() {
    return {
      character: null,
      store: useDisneyStore()
    };
  },

  async mounted() {
    const id = this.$route.params.id;
    try {
      this.character = await this.store.fetchCharacterById(id);
      if (!this.character) {
        console.warn("Personaje vacío");
      } else {
        console.log("Personaje cargado:", this.character.name);
      }
    } catch (err) {
      console.error(err);
    }
  }

};
</script>

<style scoped>
.detalle-fondo {
  background-color: #0c003c;
  min-height: 100vh;
  padding: 20px;
}

.detalle-card {
  display: flex;
  min-height: 500px;
  background-color: #dbdbdb54;
  color: white;
  border-radius: 12px;
  overflow: hidden;
}

.detalle-imagen {
  width: 35%;
}

.detalle-info {
  width: 65%;
  padding: 25px;
}

.nombre {
  font-family: 'WaltographUI', cursive;
  font-size: 32px;
}
</style>