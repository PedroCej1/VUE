<template>
    <v-card class="mx-auto my-6" max-width="300">
        <v-img class="imagen" height="130" :src="image || defaultImage"></v-img>

        <v-card-item>
            <v-card-title>{{ name }}</v-card-title>

            <v-card-subtitle>
                <span class="me-1">{{ house || "Sin casa" }}</span>
            </v-card-subtitle>
        </v-card-item>

        <v-divider class="mx-4 mb-1"></v-divider>

        <!-- Otros nombres -->
        <div v-if="alternateNames && alternateNames.length">
            <v-card-subtitle>
                <span class="me-1">Otros nombres:</span>
            </v-card-subtitle>

            <v-card-text>
                <div>{{ alternateNames.join(", ") }}</div>
            </v-card-text>
        </div>

        <v-card-actions>
            <v-btn class="boton" block @click="$emit('detalle')">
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
    house: { type: String, default: "" },
    image: { type: String, default: "" },
    alternateNames: { type: Array, default: () => [] },
  },
  data() {
    return {
      defaultImage:
        "https://cdn.vuetifyjs.com/images/cards/cooking.png",
    };
  },
};
</script>

<style scoped>
.imagen {
    border-radius: 5px;
}

.boton {
    background-color: blueviolet;
    color: white;
}
</style>