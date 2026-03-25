import { defineStore } from "pinia";
import axios from "axios";

export const useDisneyStore = defineStore("DisneyStore", {
  state: () => ({
    characters: [],
    loading: false,
    error: null,
    nextPage: null,
    previousPage: null,
  }),
  actions: {
    async fetchCharacters(url = "https://api.disneyapi.dev/character") {
      this.loading = true;
      this.error = null;
      try {
        const res = await axios.get(url);

        // AÑADIMOS personajes al final (scroll infinito bajo demanda)
        if (url.includes("page=") && this.characters.length > 0) {
          this.characters.push(...res.data.data);
        } else {
          this.characters = res.data.data;
        }

        this.nextPage = res.data.info.nextPage;
        this.previousPage = res.data.info.previousPage;

      } catch (err) {
        this.error = "Error al cargar personajes";
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    async fetchCharacterById(id) {
      this.loading = true;
      this.error = null;

      try {
        const res = await axios.get(`https://api.disneyapi.dev/character/${id}`);
        if (res.data && res.data.data) {
          return res.data.data; // ✅ Devuelve el personaje
        } else {
          this.error = "Personaje no encontrado";
          return null;
        }
      } catch (err) {
        this.error = "Error al cargar personaje";
        console.error(err);
        return null;
      } finally {
        this.loading = false;
      }
    },
    

    async next() {
      if (this.nextPage) {
        await this.fetchCharacters(this.nextPage);
      }
    },
  },
});