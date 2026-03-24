import { defineStore } from "pinia";
import axios from "axios";

export const useHarryStore = defineStore("harry", {
  state: () => ({
    characters: [],
    loading: false,
    error: null,
  }),

  actions: {
    async fetchCharacters() {
      this.loading = true;
      this.error = null;

      try {
        const res = await axios.get(
          "https://hp-api.onrender.com/api/characters"
        );

        this.characters = res.data;
      } catch (err) {
        this.error = "Error al cargar personajes";
        console.error(err);
      } finally {
        this.loading = false;
      }
    },
  },
});