<template>
  <v-container>
    <h1>Personajes de Harry Potter</h1>

    <!-- Loader -->
    <v-progress-circular
      v-if="store.loading"
      indeterminate
      color="primary"
    ></v-progress-circular>

    <!-- Error -->
    <div v-if="store.error" class="red--text">{{ store.error }}</div>

    <!-- Cards -->
    <v-row>
      <v-col
        v-for="char in store.characters"
        :key="char.id"
        cols="12"
        md="4"
      >
        <CardPersonalizada
          :name="char.name"
          :house="char.house"
          :image="char.image"
          :alternateNames="char.alternate_names"
          @detalle="verDetalle(char.id)"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import CardPersonalizada from "@/components/CardPersonalizada.vue";
import { useHarryStore } from "@/stores/HarryStore";

export default {
  name: "HarryView",
  components: { CardPersonalizada },
  data() {
    return {
      store: useHarryStore(),
    };
  },
  created() {
    this.store.fetchCharacters();
  },
  methods: {
    verDetalle(id) {
      this.$router.push(`/harry-potter/detalle/${id}`);
    },
  },
};
</script>

<style scoped>
/* Puedes poner estilos aquí si quieres */
</style>